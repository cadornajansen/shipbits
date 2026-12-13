import { measurementEnabled } from "@/lib/measurement"
import { usageCatalog } from "@/lib/usage-catalog"
import { maxUsageBatchSize, parseUsageEvent } from "@/lib/usage-events"
import { storeUsage } from "@/lib/usage-store"

const maxBytes = 1024 * maxUsageBatchSize
export const runtime = "nodejs"

async function readEvent(request: Request): Promise<unknown> {
  const reader = request.body?.getReader()
  if (!reader) return null
  const bytes = new Uint8Array(maxBytes)
  let length = 0
  try {
    while (true) {
      const chunk = await reader.read()
      if (chunk.done) break
      if (length + chunk.value.length > maxBytes) {
        await reader.cancel()
        return null
      }
      bytes.set(chunk.value, length)
      length += chunk.value.length
    }
    return JSON.parse(new TextDecoder().decode(bytes.subarray(0, length)))
  } catch {
    return null
  } finally {
    reader.releaseLock()
  }
}

export async function POST(request: Request): Promise<Response> {
  if (
    !measurementEnabled(process.env.VERCEL_ENV) ||
    !process.env.SHIPBITS_USAGE_WRITE_URL
  )
    return new Response(null, { status: 404 })
  const url = new URL(request.url)
  const origin = `${url.protocol}//${request.headers.get("host") ?? url.host}`
  if (request.headers.get("origin") !== origin)
    return new Response(null, { status: 403 })
  if (
    request.headers.get("content-type")?.split(";")[0].trim() !==
    "application/json"
  )
    return new Response(null, { status: 415 })
  const body = await readEvent(request)
  const rows = Array.isArray(body) ? body : [body]
  if (!rows.length || rows.length > maxUsageBatchSize)
    return new Response(null, { status: 400 })
  const events = []
  for (const row of rows) {
    const event = parseUsageEvent(row, usageCatalog)
    if (!event) return new Response(null, { status: 400 })
    events.push(event)
  }
  try {
    for (const event of events) await storeUsage(event)
    return new Response(null, { status: 204 })
  } catch {
    // Server logs should never include the event, database URL, or referrer.
    console.error("Shipbits usage storage unavailable")
    return new Response(null, { status: 503 })
  }
}

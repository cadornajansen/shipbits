import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { randomUUID } from "node:crypto"
import test from "node:test"
import { setImmediate as nextTask } from "node:timers/promises"
import type { UsageEvent } from "./usage-events"
import ts from "typescript"
import { createRequire } from "node:module"

const events: typeof import("./usage-events") = await import(
  new URL("./usage-events.ts", import.meta.url).href
)

test("hiding the tab starts an ordered keepalive request for the pending copy", async (t) => {
  const client: typeof import("./usage-client") = await import(
    new URL("./usage-client.ts?delivery-test", import.meta.url).href
  )
  const tab = new EventTarget()
  for (const [key, value] of Object.entries({
    window: tab,
    location: { pathname: "/glass", origin: "https://shipbits.dev" },
    document: { visibilityState: "hidden", referrer: "" },
  })) {
    const original = Object.getOwnPropertyDescriptor(globalThis, key)
    Object.defineProperty(globalThis, key, { configurable: true, value })
    t.after(() => {
      if (original) Object.defineProperty(globalThis, key, original)
      else Reflect.deleteProperty(globalThis, key)
    })
  }
  let acknowledge!: (response: Response) => void
  const first = new Promise<Response>((resolve) => {
    acknowledge = resolve
  })
  const requests: RequestInit[] = []
  t.mock.method(globalThis, "fetch", (_url: string, options: RequestInit) => {
    requests.push(options)
    return requests.length === 1
      ? first
      : Promise.resolve(new Response(null, { status: 204 }))
  })
  const stop = client.startUsage(["/glass"])
  client.recordPageView("/glass")
  client.recordUsage("item_view", "mono-icon-home")
  client.recordUsage("copy_code", "mono-icon-home")
  assert.equal(requests.length, 1)
  tab.dispatchEvent(new Event("visibilitychange"))
  tab.dispatchEvent(new Event("pagehide"))
  assert.equal(requests.length, 2)
  const fallback: UsageEvent[] = JSON.parse(String(requests[1].body))
  assert.deepEqual(
    fallback.map((event) => event.action),
    ["page_view", "item_view", "copy_code"]
  )
  assert.deepEqual(fallback[0], JSON.parse(String(requests[0].body)))
  assert.equal(requests[1].keepalive, true)
  assert.equal(requests[1].credentials, "omit")
  assert.equal(requests[1].referrerPolicy, "origin")

  // A slow network cannot make exit requests grow without bound. Keep the
  // latest conversion and avoid resending the same snapshot on both events.
  for (let index = 0; index < 75; index++)
    client.recordUsage("copy_prompt", "glass")
  client.recordUsage("copy_command", "glass")
  tab.dispatchEvent(new Event("pagehide"))
  const burst: UsageEvent[] = JSON.parse(String(requests[2].body))
  assert.equal(burst.length, events.maxUsageBatchSize)
  assert.deepEqual(burst[0], fallback[0])
  assert.equal(burst[burst.length - 1].action, "copy_command")
  stop()
  tab.dispatchEvent(new Event("pagehide"))
  assert.equal(requests.length, 3)
  acknowledge(new Response(null, { status: 204 }))
  await nextTask()
})

test("the collector validates a whole bounded batch before storing events in order", async () => {
  // Exercise the actual Next route with a disposable writer and catalog.
  const original = await readFile(
    new URL("../app/api/usage/route.ts", import.meta.url),
    "utf8"
  )
  const { outputText } = ts.transpileModule(original, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
  })
  const stored: string[] = []
  let writing = false
  const modules: Record<string, unknown> = {
    "@/lib/measurement": { measurementEnabled: () => true },
    "@/lib/usage-events": events,
    "@/lib/usage-catalog": {
      usageCatalog: {
        pages: new Map([["/glass", "glass"]]),
        items: new Set(["glass"]),
      },
    },
    "@/lib/usage-store": {
      storeUsage: async (row: UsageEvent) => {
        assert.equal(writing, false)
        writing = true
        await nextTask()
        stored.push(row.eventId)
        writing = false
      },
    },
  }
  const route = {} as { POST: (request: Request) => Promise<Response> }
  const require = createRequire(import.meta.url)
  new Function("exports", "require", "process", outputText)(
    route,
    (id: string) => modules[id] ?? require(id),
    { env: { SHIPBITS_USAGE_WRITE_URL: "fixture" } }
  )
  async function post(
    body: unknown,
    origin = "http://127.0.0.1:3179"
  ): Promise<number> {
    const response = await route.POST(
      new Request("http://localhost:3179/api/usage", {
        method: "POST",
        headers: {
          origin,
          host: "127.0.0.1:3179",
          "content-type": "application/json",
        },
        body: JSON.stringify(body),
      })
    )
    return response.status
  }
  const view = {
    eventId: randomUUID(),
    visitId: randomUUID(),
    source: "direct",
    action: "page_view",
    page: "/glass",
  }
  const copy = {
    eventId: randomUUID(),
    visitId: view.visitId,
    source: "direct",
    action: "copy_code",
    item: "glass",
  }
  assert.equal(await post([view, { ...copy, item: "unknown" }]), 400)
  assert.equal(await post([]), 400)
  assert.equal(await post(Array(events.maxUsageBatchSize + 1).fill(view)), 400)
  assert.equal(await post([view, copy], "https://other.example"), 403)
  assert.deepEqual(stored, [])
  assert.equal(await post([view, copy]), 204)
  assert.deepEqual(stored, [view.eventId, copy.eventId])
})

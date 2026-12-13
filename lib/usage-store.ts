import postgres from "postgres"
import type { UsageEvent } from "./usage-events"

let writer: ReturnType<typeof postgres> | undefined

export async function storeUsage(event: UsageEvent): Promise<void> {
  if (!writer) {
    const url = process.env.SHIPBITS_USAGE_WRITE_URL
    if (!url) throw new Error("Missing SHIPBITS_USAGE_WRITE_URL")
    const connection = new URL(url)
    const local = ["127.0.0.1", "localhost", "[::1]"].includes(
      connection.hostname
    )
    const tlsMode =
      connection.searchParams.get("sslmode") === "require" ? "require" : "verify-full"
    writer = postgres(url, {
      max: 1,
      prepare: false,
      connect_timeout: 5,
      idle_timeout: 20,
      ssl: local ? undefined : tlsMode,
    })
  }

  await writer`
    select shipbits_analytics.record_usage(
      ${event.eventId}::uuid, ${event.visitId}::uuid, ${event.source}, ${event.action},
      ${event.item ?? null}, ${event.page ?? null}
    )
  `
}

import assert from "node:assert/strict"
import { randomUUID } from "node:crypto"
import { setImmediate as nextTask } from "node:timers/promises"
import test from "node:test"
import type { UsageEvent } from "./usage-events"

const { parseUsageEvent }: typeof import("./usage-events") = await import(
  new URL("./usage-events.ts", import.meta.url).href
)
const { referralSource }: typeof import("./usage-client") = await import(
  new URL("./usage-client.ts", import.meta.url).href
)
const catalog = {
  pages: new Map<string, string | null>([
    ["/", null],
    ["/effects/titanium", "titanium"],
  ]),
  items: new Set(["titanium", "graphite-dependency-map", "mono-icon-home"]),
}
const ids = { eventId: randomUUID(), visitId: randomUUID(), source: "x" }

test("the client preserves first source, retries the same ID, and expires idle visits", async (t) => {
  const client: typeof import("./usage-client") = await import(
    new URL("./usage-client.ts?visit-test", import.meta.url).href
  )
  const values = new Map<string, string>()
  const globals = {
    window: new EventTarget(),
    location: { origin: "https://shipbits.dev", pathname: "/glass" },
    document: { referrer: "https://t.co/promo?secret=private" },
    sessionStorage: {
      getItem: (key: string) => values.get(key) ?? null,
      setItem: (key: string, value: string) => values.set(key, value),
    },
  }
  for (const [key, value] of Object.entries(globals)) {
    const original = Object.getOwnPropertyDescriptor(globalThis, key)
    Object.defineProperty(globalThis, key, { configurable: true, value })
    t.after(() => {
      if (original) Object.defineProperty(globalThis, key, original)
      else Reflect.deleteProperty(globalThis, key)
    })
  }
  let time = Date.now()
  t.mock.method(Date, "now", () => time)
  const calls: UsageEvent[] = []
  t.mock.method(
    globalThis,
    "fetch",
    async (_url: string, options: RequestInit) => {
      calls.push(JSON.parse(String(options.body)))
      return new Response(null, { status: calls.length === 1 ? 503 : 204 })
    }
  )
  client.recordUsage("copy_code", "glass")
  const stop = client.startUsage(["/glass"])
  client.recordPageView("/glass")
  client.recordUsage("copy_code", "glass")
  await nextTask()
  assert.deepEqual(
    calls.map((row) => row.action),
    ["page_view", "page_view", "copy_code"]
  )
  assert.deepEqual(calls[0], calls[1])
  assert.equal(calls[2].visitId, calls[0].visitId)
  assert.equal(calls[2].source, "x")
  assert.doesNotMatch(JSON.stringify(calls), /t\.co|private/)
  time += 31 * 60 * 1000
  client.recordUsage("copy_code", "glass")
  await nextTask()
  assert.notEqual(calls[3].visitId, calls[0].visitId)
  assert.equal(calls[3].source, "direct")
  stop()
  client.recordUsage("copy_code", "glass")
  await nextTask()
  assert.equal(calls.length, 4)
})

test("page views only accept known routes and derive the item on the server", () => {
  const row = { ...ids, action: "page_view", page: "/effects/titanium" }
  assert.deepEqual(parseUsageEvent(row, catalog), { ...row, item: "titanium" })
  assert.deepEqual(parseUsageEvent({ ...row, page: "/" }, catalog), {
    ...row,
    page: "/",
  })
  for (const input of [
    { ...row, page: "/effects/titanium?email=private" },
    { ...row, item: "mono-icon-home" },
    { ...row, referrer: "private" },
    { ...row, eventId: "bad" },
    { ...row, source: "https://example.com" },
    { ...row, action: "install" },
    null,
  ])
    assert.equal(parseUsageEvent(input, catalog), null)
})

test("copies, dialog views and SVG starts are bound to the asset type", () => {
  for (const action of [
    "item_view",
    "copy_code",
    "copy_prompt",
    "copy_usage",
    "copy_command",
    "download_svg",
  ]) {
    const row = { ...ids, action, item: "mono-icon-home" }
    assert.deepEqual(parseUsageEvent(row, catalog), row)
  }
  for (const input of [
    { action: "download_svg", item: "graphite-dependency-map" },
    { action: "item_view", item: "titanium" },
    { action: "copy_code", item: "private" },
  ])
    assert.equal(parseUsageEvent({ ...ids, ...input }, catalog), null)
})

test("attribution only returns source categories and checks hostname boundaries", () => {
  const origin = "https://shipbits.dev"
  for (const [url, category] of [
    ["", "direct"],
    [origin + "/glass?q=secret", "direct"],
    ["invalid", "direct"],
    ["https://t.co/p", "x"],
    ["https://mobile.twitter.com/post", "x"],
    ["https://www.google.com.ph/search?x=private", "search"],
    ["https://bing.com/search", "search"],
    ["https://x.com.example.com/", "other"],
    ["https://google.com.example.org/", "other"],
    ["https://example.com/", "other"],
  ])
    assert.equal(referralSource(url, origin), category)
})

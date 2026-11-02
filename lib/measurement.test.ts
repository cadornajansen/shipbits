import assert from "node:assert/strict"
import test from "node:test"
const {
  measurementEnabled,
  redactMeasurementUrl,
}: typeof import("./measurement") = await import(
  new URL("./measurement.ts", import.meta.url).href
)

test("measurement is enabled only in Vercel production", () => {
  for (const value of [undefined, "", "development", "preview", "test"]) {
    assert.equal(measurementEnabled(value), false)
  }
  assert.equal(measurementEnabled("production"), true)
})

test("both measurement integrations redact queries and fragments without mutating events", () => {
  for (const type of ["pageview", "vital"] as const) {
    const event = {
      type,
      url: "https://shipbits.dev/studio/thinking-orbs?state=working&private=value#preview",
      route: "/studio/[id]",
    }
    const redacted = redactMeasurementUrl(event)
    assert.equal(redacted.url, "https://shipbits.dev/studio/thinking-orbs")
    assert.equal(redacted.type, type)
    assert.equal(redacted.route, event.route)
    assert.notEqual(redacted, event)
    assert.match(event.url, /private=value/)
  }
})

test("redaction handles relative URLs, fragments containing queries, and clean paths", () => {
  for (const url of [
    "/glass?token=secret",
    "/glass#preview?token=secret",
    "/glass",
  ]) {
    assert.equal(redactMeasurementUrl({ url }).url, "/glass")
  }
})

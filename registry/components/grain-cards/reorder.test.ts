import assert from "node:assert/strict"
import test from "node:test"
import { defaultMetrics } from "./metrics.ts"
import { moveCard, orderedMetrics } from "./reorder.ts"

test("moving either end preserves the order of the other cards", () => {
  const ids = ["agents", "success", "latency"]
  const moved = moveCard(ids, "agents", 2)
  assert.deepEqual(moved, ["success", "latency", "agents"])
  assert.deepEqual(moveCard(moved, "agents", 0), ids)
  assert.deepEqual(moveCard(ids, "success", -1), ids)
  assert.deepEqual(moveCard(ids, "missing", 0), ids)
  assert.deepEqual(ids, ["agents", "success", "latency"])
})

test("editing and replacing metrics preserves the order of surviving IDs", () => {
  const [agents, success, latency] = defaultMetrics
  const edited = { ...success, value: "99.5" }
  const incoming = { ...latency, id: "throughput" }
  assert.deepEqual(
    orderedMetrics(
      [agents, edited, incoming],
      ["latency", "success", "agents"]
    ),
    [edited, agents, incoming]
  )
  assert.deepEqual(orderedMetrics([], ["agents"]), [])
})

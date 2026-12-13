import assert from "node:assert/strict"
import test from "node:test"
import { createStrands, nearestRim } from "./strands.ts"

test("reach starts at the edge, including the rounded ends", () => {
  assert.equal(nearestRim({ x: 120, y: 100 }).distance, 28)
  assert.equal(nearestRim({ x: -28, y: 36 }).distance, 28)
  assert.equal(nearestRim({ x: 268, y: 36 }).distance, 28)
  assert.equal(nearestRim({ x: 228, y: 4 }).distance, 4)
})

test("strands only animate in proximity and leave a clean edge after recoil", () => {
  const draw = createStrands(18)
  const clean = { body: "", fibers: "" }
  const dt = 1 / 60
  const near = { x: 184, y: 126 }
  const far = { x: 184, y: 220 }
  assert.deepEqual(draw(0, dt, null, 120), clean)
  assert.deepEqual(draw(1, dt, far, 120), clean)
  for (let i = 0; i < 20; i++) draw(2 + i * dt, dt, near, 120)
  const held = draw(2.4, dt, near, 120)
  assert.ok(held.body && held.fibers)
  assert.notDeepEqual(draw(2.6, dt, near, 120), held)
  assert.ok(draw(2.7, dt, null, 120).body)
  for (let i = 0; i < 12; i++) draw(2.8 + i * dt, dt, null, 120)
  assert.deepEqual(draw(3, dt, null, 120), clean)
  assert.deepEqual(draw(4, dt, far, 120), clean)
})

test("connected threads stretch farther than their initial capture distance", () => {
  const draw = createStrands(12)
  const outer = { x: 120, y: 160 }
  assert.equal(draw(0, 0.03, outer, 100).body, "")
  draw(0.03, 0.03, { x: 120, y: 101 }, 100)
  const pulled = draw(0.06, 0.03, outer, 100)
  assert.ok(pulled.body)
  assert.doesNotMatch(pulled.body + pulled.fibers, /NaN|Infinity/)
})

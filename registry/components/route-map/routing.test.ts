import assert from "node:assert/strict"
import test from "node:test"
import { buildRoadMap } from "./routing.ts"

const map = buildRoadMap([
  [0, 0, 0, 1, 12, 0],
  [0, 0, 4, 0, 8, 0],
  [12, 0, 8, 0],
  [8, 0, 11, 4],
  [30, 0, 30, 1],
])

test("the shortest route can use more segments than the first route found", () => {
  const points = [
    [0, 0],
    [4, 0],
    [8, 0],
    [12, 0],
  ]
  assert.deepEqual(map.shortestPath([0, 0], [12, 0]), { points, km: 12 })
  assert.deepEqual(map.shortestPath([12, 0], [0, 0]), {
    points: points.toReversed(),
    km: 12,
  })
})

test("pins snap to road vertices and use only the distance along the roads", () => {
  assert.deepEqual(map.nearest([3.5, 1]), [4, 0])
  assert.deepEqual(map.shortestPath([3.5, 1], [10, 5]), {
    points: [
      [4, 0],
      [8, 0],
      [11, 4],
    ],
    km: 9,
  })
})

test("two pins at the same intersection have zero distance", () => {
  assert.deepEqual(map.shortestPath([7.8, 0], [8.1, 0]), {
    points: [[8, 0]],
    km: 0,
  })
})

test("disconnected roads do not create a straight-line shortcut", () => {
  assert.equal(map.shortestPath([0, 0], [30, 1]), null)
})

export type Point = readonly [number, number]
type Route = { points: Point[]; km: number }
type Step = { id: number; km: number }

// A min-heap keeps the nearest unsettled intersection at the front.
function enqueue(queue: Step[], step: Step): void {
  let i = queue.length
  while (i > 0) {
    const parent = Math.floor((i - 1) / 2)
    if (queue[parent].km <= step.km) break
    queue[i] = queue[parent]
    i = parent
  }
  queue[i] = step
}

function takeNearest(queue: Step[]): Step {
  const nearest = queue[0]
  const tail = queue.pop()
  if (!tail || !queue.length) return nearest

  let i = 0
  while (2 * i + 1 < queue.length) {
    let child = 2 * i + 1
    if (queue[child + 1]?.km < queue[child].km) child++
    if (tail.km <= queue[child].km) break
    queue[i] = queue[child]
    i = child
  }
  queue[i] = tail
  return nearest
}

/** Roads use alternating x,y coordinates in a local kilometre projection. */
export function buildRoadMap(roads: readonly (readonly number[])[]): {
  nearest(point: Point): Point
  shortestPath(start: Point, end: Point): Route | null
} {
  const ids = new Map<string, number>()
  const points: Point[] = []
  const neighbors: Step[][] = []

  for (const road of roads) {
    let previous = -1
    for (let i = 0; i + 1 < road.length; i += 2) {
      const x = road[i]
      const y = road[i + 1]
      const key = `${x},${y}`
      let id = ids.get(key)
      if (id === undefined) {
        id = points.length
        ids.set(key, id)
        points.push([x, y])
        neighbors.push([])
      }
      if (previous !== -1 && previous !== id) {
        const [px, py] = points[previous]
        const km = Math.hypot(x - px, y - py)
        neighbors[previous].push({ id, km })
        neighbors[id].push({ id: previous, km })
      }
      previous = id
    }
  }
  if (!points.length)
    throw new RangeError("The road map needs at least one point")

  function nearestId([x, y]: Point): number {
    const exact = ids.get(`${x},${y}`)
    if (exact !== undefined) return exact
    let best = Infinity
    let closest = 0
    for (let i = 0; i < points.length; i++) {
      const dx = points[i][0] - x
      const dy = points[i][1] - y
      const squared = dx * dx + dy * dy
      if (squared < best) {
        best = squared
        closest = i
      }
    }
    return closest
  }

  function shortestPath(start: Point, end: Point): Route | null {
    const origin = nearestId(start)
    const destination = nearestId(end)
    const distances = new Float64Array(points.length).fill(Infinity)
    const previous = new Int32Array(points.length).fill(-1)
    const queue: Step[] = [{ id: origin, km: 0 }]
    distances[origin] = 0

    // Dijkstra can stop as soon as the destination is the cheapest remaining step.
    while (queue.length) {
      const { id, km } = takeNearest(queue)
      if (km > distances[id]) continue
      if (id === destination) {
        const path: Point[] = []
        for (let i = id; i !== -1; i = previous[i]) path.push(points[i])
        return { points: path.reverse(), km }
      }
      for (const edge of neighbors[id]) {
        const distance = km + edge.km
        if (distance >= distances[edge.id]) continue
        distances[edge.id] = distance
        previous[edge.id] = id
        enqueue(queue, { id: edge.id, km: distance })
      }
    }
    return null
  }

  return { nearest: (point) => points[nearestId(point)], shortestPath }
}

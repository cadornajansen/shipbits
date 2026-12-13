import type { GrainMetric } from "./metrics"

// Store only IDs during a gesture so edited text never goes stale.
export function orderedMetrics(
  cards: readonly GrainMetric[],
  order: readonly string[]
): GrainMetric[] {
  const remaining = new Map(cards.map((card) => [card.id, card]))
  const result: GrainMetric[] = []
  for (const id of order) {
    const card = remaining.get(id)
    if (card) result.push(card)
    remaining.delete(id)
  }
  return result.concat([...remaining.values()])
}

export function moveCard(
  ids: readonly string[],
  id: string,
  destination: number
): string[] {
  const start = ids.indexOf(id)
  const order = [...ids]
  if (start < 0 || destination < 0 || destination >= ids.length) return order
  order.splice(start, 1)
  order.splice(destination, 0, id)
  return order
}

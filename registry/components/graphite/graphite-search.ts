import { cardCategories, type CardCategory } from "@/registry/components/graphite/graphite-catalog"

export function normalizeSearch(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()
}

export type CardSearchEntry = { category: CardCategory; searchText: string }

function singular(word: string): string {
  if (word.length > 4 && word.endsWith("ies")) return word.slice(0, -3) + "y"
  if (word.length > 3 && word.endsWith("s") && !/(ss|us|is)$/.test(word))
    return word.slice(0, -1)
  return word
}

export function searchCards<T extends CardSearchEntry>(
  cards: readonly T[],
  query: string
): readonly T[] {
  const words = normalizeSearch(query)
    .split(" ")
    .map(singular)
    .filter((word) => word && word !== "card")
  if (!words.length) return cards

  const phrase = words.join(" ")
  const category = cardCategories.find(
    ({ id }) =>
      singular(id) === phrase || (id === "cta" && phrase === "call to action")
  )
  if (category) return cards.filter((card) => card.category === category.id)
  return cards.filter((card) =>
    words.every((word) => card.searchText.includes(word))
  )
}

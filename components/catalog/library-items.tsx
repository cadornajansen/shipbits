import { componentEntries, type CatalogId } from "@/registry/catalog/catalog"
import { graphiteEntry } from "@/registry/catalog/graphite"
import { GraphiteArtwork } from "@/registry/components/graphite/artwork"
import { graphiteCards } from "@/registry/components/graphite/graphite-cards"
import type { GraphiteGalleryCard } from "@/registry/components/graphite/graphite-catalog"
import { normalizeSearch } from "@/registry/components/graphite/graphite-search"
import { getGraphitePropertyCards } from "@/registry/components/graphite/property/cards"

export type LibraryItem = {
  id: string
  slug: CatalogId | `graphite-${string}`
  href: string
  title: string
  description: string
  requirements: string
  card?: GraphiteGalleryCard
}

const cards: GraphiteGalleryCard[] = graphiteEntry.archived
  ? []
  : [
      ...graphiteCards.map(({ tags, ...card }): GraphiteGalleryCard => ({
        ...card,
        family: "illustration",
        searchText: normalizeSearch(
          [
            card.name,
            card.description,
            card.category,
            ...card.topics,
            ...tags,
          ].join(" ")
        ),
        artwork: <GraphiteArtwork motif={card.id} label={card.name} />,
      })),
      ...getGraphitePropertyCards(),
    ]

const entries: LibraryItem[] = componentEntries.map((entry) => ({
  id: entry.id,
  slug: entry.id,
  title: entry.title,
  description: entry.description,
  href: entry.href,
  requirements: entry.installation.requirements,
}))

const individualCards = cards.map((card): LibraryItem => ({
  id: card.id,
  slug: `graphite-${card.id}`,
  title: card.name,
  description: card.description,
  href: `/library/${card.id}`,
  requirements:
    "React 19, Tailwind CSS 4, Motion, and cn. The registry includes the artwork and installs the dependencies.",
  card,
}))

// Lead with a mix of shapes, topics and the two collection installs.
const featured = [
  "dependency-map",
  "thinking-orbs",
  "viewing-activity",
  "build-artifact",
  "runtime-signal",
  "listing-studio",
  "graphite",
  "access-check",
  "branch-history",
]
function rank(item: LibraryItem): number {
  const index = featured.indexOf(item.id)
  return index < 0 ? featured.length : index
}

export const libraryItems = [...entries, ...individualCards].sort(
  (a, b) => rank(a) - rank(b)
)

export function findLibraryItem(id: string): LibraryItem | undefined {
  return libraryItems.find((item) => item.id === id)
}

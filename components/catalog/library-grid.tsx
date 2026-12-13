"use client"

import { AnimatePresence, useInView } from "motion/react"
import {
  ArrowUpRight,
  Bookmark,
  Check,
  ListFilter,
  Search,
  X,
} from "lucide-react"
import { usePathname } from "next/navigation"
import { memo, useRef, useState, type ReactElement } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"
import { essentials } from "@/registry/catalog/catalog"
import { topics } from "@/registry/components/graphite/graphite-catalog"
import { useGraphiteFavorites } from "@/registry/components/graphite/graphite-favorites"
import {
  normalizeSearch,
  searchCards,
} from "@/registry/components/graphite/graphite-search"
import { libraryItems, type LibraryItem } from "./library-items"
import { LibraryOverlay } from "./library-overlay"
import { LibraryPreview } from "./library-preview"
import { previewRowSpan } from "./preview-grid"

const hasGraphiteCards = libraryItems.some((item) => item.card)
const filters = [
  { slug: "all", name: "All" },
  { slug: "components", name: "Components" },
  { slug: "essentials", name: "Essentials" },
  ...(hasGraphiteCards ? [{ slug: "graphite", name: "Graphite" }] : []),
  ...(libraryItems.some((item) => item.id === "thinking-orbs")
    ? [{ slug: "orbs", name: "AI" }]
    : []),
  ...(hasGraphiteCards ? topics : []),
  { slug: "saved", name: "Saved" },
]
const sorts = ["Curated", "Name A–Z", "Name Z–A"] as const

function matches(
  item: LibraryItem,
  filter: string,
  saved: ReadonlySet<string>,
  query: string
): boolean {
  const selected =
    filter === "all" ||
    (filter === "components" &&
      !item.card &&
      !Object.hasOwn(essentials, item.id)) ||
    (filter === "essentials" && Object.hasOwn(essentials, item.id)) ||
    (filter === "saved" && saved.has(item.id)) ||
    (filter === "graphite" && !!item.card) ||
    (filter === "orbs" && item.id === "thinking-orbs") ||
    filter === item.card?.topics[0]
  if (!selected || !query) return selected
  if (item.card) return searchCards([item.card], query).length > 0
  return normalizeSearch(item.title + " " + item.description).includes(
    normalizeSearch(query)
  )
}

const Tile = memo(function Tile({
  item,
  index,
  saved,
}: {
  item: LibraryItem
  index: number
  saved: boolean
}): ReactElement {
  const ref = useRef<HTMLAnchorElement>(null)
  // Reserve the tile even when the SVG is far outside the viewport.
  const nearby = useInView(ref, { margin: "400px 0px", initial: index < 6 })
  return (
    <a
      id={`card-${item.id}`}
      ref={ref}
      href={item.href}
      aria-label={item.title}
      aria-haspopup="dialog"
      onClick={(event) => {
        if (
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          event.button !== 0
        )
          return
        event.preventDefault()
        window.history.pushState(null, "", item.href)
      }}
      style={{ gridRow: previewRowSpan(item.id) }}
      className="group/tile relative mb-3 flex min-h-0 min-w-0 items-center justify-center overflow-hidden rounded-[26px] bg-[#181818] p-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      <div
        data-library-art
        className="flex max-w-full scale-90 items-center justify-center motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-(--site-ease) motion-safe:group-hover/tile:scale-[.932]"
      >
        {nearby && <LibraryPreview item={item} thumbnail />}
      </div>
      {saved && (
        <Bookmark
          aria-hidden
          size={16}
          className="absolute top-5 left-5 fill-current"
        />
      )}
      <span
        aria-hidden
        className="absolute top-3 right-3 grid size-9 scale-90 place-items-center rounded-full bg-white/[.07] text-neutral-300 opacity-0 group-hover/tile:scale-100 group-hover/tile:opacity-100 group-focus-visible/tile:opacity-100 motion-safe:transition-all"
      >
        <ArrowUpRight size={17} />
      </span>
      {!item.card && (
        <span
          aria-hidden
          className="absolute bottom-5 text-[13px] font-medium text-[#aaa]"
        >
          {item.title}
        </span>
      )}
    </a>
  )
})

export function LibraryGrid({
  initialFilter,
}: {
  initialFilter?: string
}): ReactElement {
  const pathname = usePathname()
  const active = libraryItems.find((item) => item.href === pathname)
  const [filter, setFilter] = useState(
    filters.find((option) => option.slug === initialFilter)?.slug ?? "all"
  )
  const [query, setQuery] = useState("")
  const [searching, setSearching] = useState(false)
  const [sort, setSort] = useState<(typeof sorts)[number]>("Curated")
  const { favorites } = useGraphiteFavorites()
  const visible = libraryItems.filter((item) =>
    matches(item, filter, favorites, query)
  )
  if (sort !== "Curated") {
    visible.sort(
      (a, b) =>
        (sort === "Name A–Z" ? 1 : -1) * a.title.localeCompare(b.title, "en")
    )
  }

  return (
    <>
      <div className="mb-6 flex min-w-0 items-center gap-[9px] max-[480px]:gap-1.5">
        <div
          role="group"
          aria-label="Filter library"
          className={cn(
            "-my-1 -ml-1 flex min-w-0 flex-1 [scrollbar-width:none] gap-[9px] overflow-x-auto py-1 pl-1 max-[480px]:gap-1.5",
            searching && "max-md:hidden"
          )}
        >
          {filters.map(({ slug, name }) => (
            <Button
              key={slug}
              className={
                slug === "saved"
                  ? "max-[480px]:size-9 max-[480px]:p-0"
                  : "max-[480px]:px-2 max-[480px]:text-xs"
              }
              aria-pressed={filter === slug}
              onClick={() => setFilter(slug)}
            >
              {slug === "saved" && (
                <Bookmark aria-hidden data-icon="inline-start" />
              )}
              <span
                className={slug === "saved" ? "max-[480px]:sr-only" : undefined}
              >
                {name}
              </span>
            </Button>
          ))}
        </div>
        {searching ? (
          <div className="flex h-9 flex-1 items-center gap-2 rounded-full bg-[#1b1b1b] px-3 text-[#aaa] shadow-(--site-ring) focus-within:ring-1 focus-within:ring-white/40 md:max-w-52">
            <Search size={15} aria-hidden />
            <Input
              autoFocus
              aria-label="Search library"
              placeholder="Search library"
              className="min-w-0 flex-1 border-0 px-0 text-sm text-white focus-visible:ring-0 dark:bg-transparent"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  setQuery("")
                  setSearching(false)
                }
              }}
            />
            <Button
              variant="ghost"
              size="icon-xs"
              aria-label="Close search"
              onClick={() => {
                setQuery("")
                setSearching(false)
              }}
            >
              <X size={16} />
            </Button>
          </div>
        ) : (
          <Button
            size="icon"
            aria-label="Search library"
            onClick={() => setSearching(true)}
          >
            <Search size={16} />
          </Button>
        )}
        <DropdownMenu>
          <DropdownMenuTrigger
            render={<Button size="icon" />}
            aria-label="Sort library"
          >
            <ListFilter size={17} />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {sorts.map((option) => (
              <DropdownMenuItem key={option} onClick={() => setSort(option)}>
                {option} {option === sort && <Check className="ml-auto" />}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      {visible.length ? (
        <div
          className={cn(
            "grid min-w-0 auto-rows-[clamp(16px,4.55vw,19px)] grid-cols-1 gap-x-3 sm:auto-rows-[clamp(17px,2.1vw,22px)] sm:grid-cols-2 lg:auto-rows-[clamp(17px,1.36vw,27px)]",
            libraryItems.length >= 3 && "lg:grid-cols-3",
            libraryItems.length === 1 && "sm:grid-cols-1"
          )}
        >
          {visible.map((item, index) => (
            <Tile
              item={item}
              key={item.id}
              index={index}
              saved={favorites.has(item.id)}
            />
          ))}
        </div>
      ) : (
        <div className="grid min-h-72 place-content-center justify-items-center gap-4 text-sm text-neutral-400">
          <p role="status">
            {filter === "saved" && !query
              ? "Bookmark a component to save it here."
              : "No components match your search."}
          </p>
          <Button
            onClick={() => {
              setQuery("")
              setFilter("all")
            }}
          >
            Show all
          </Button>
        </div>
      )}
      <AnimatePresence>
        {active && <LibraryOverlay key={active.id} item={active} />}
      </AnimatePresence>
    </>
  )
}

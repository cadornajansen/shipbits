"use client"

import { ArrowDownUp, Check, Search, Star } from "lucide-react"
import { useId, useState, type ReactElement } from "react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { graphiteCards } from "@/registry/components/graphite/graphite-cards"
import {
  topics,
  type GraphiteGalleryCard,
  type TopicSlug,
} from "@/registry/components/graphite/graphite-catalog"
import { useGraphiteFavorites } from "@/registry/components/graphite/graphite-favorites"
import { normalizeSearch, searchCards } from "@/registry/components/graphite/graphite-search"
import { cn } from "@/lib/utils"
import { GraphiteArtwork } from "./artwork"
import {
  fitBentoSpans,
  GraphiteCardContent,
  graphiteSurface,
} from "./card-layout"
import { Switch } from "./details-switch"
import { getGraphitePropertyCards } from "./property/cards"

const illustratedCards = graphiteCards.map<GraphiteGalleryCard>((card) => ({
  ...card,
  family: "illustration",
  searchText: normalizeSearch(
    [
      card.name,
      card.description,
      card.category,
      card.category === "cta" ? "call to action" : "",
      ...card.topics,
      ...card.tags,
    ].join(" ")
  ),
  artwork: <GraphiteArtwork motif={card.id} label={card.name} />,
}))
const propertyCards = getGraphitePropertyCards()
const allCards = [...illustratedCards, ...propertyCards]
const topicCards = [...propertyCards, ...illustratedCards]

const sorts = [
  { id: "curated", label: "Curated order" },
  { id: "az", label: "Name A–Z" },
  { id: "za", label: "Name Z–A" },
] as const

type Sort = (typeof sorts)[number]["id"]

export function GraphiteCollection({
  onUseCardAction,
}: {
  onUseCardAction?: (card: GraphiteGalleryCard, trigger: HTMLButtonElement) => void
} = {}): ReactElement {
  const [topic, setTopic] = useState<TopicSlug | "all">("all")
  const [query, setQuery] = useState("")
  const [sort, setSort] = useState<Sort>("curated")
  const [showDetails, setShowDetails] = useState(false)
  const galleryId = useId()
  const detailsId = useId()
  const { favorites, toggleFavorite } = useGraphiteFavorites()
  const cards =
    topic === "all"
      ? allCards
      : topicCards.filter((card) => card.topics[0] === topic)
  const visible = [...searchCards(cards, query)].sort((left, right) => {
    const pinned =
      Number(favorites.has(right.id)) - Number(favorites.has(left.id))
    if (pinned || sort === "curated") return pinned
    return (sort === "az" ? 1 : -1) * left.name.localeCompare(right.name, "en")
  })
  const spans = fitBentoSpans(visible)

  return (
    <Tabs
      value={topic}
      onValueChange={(value) => {
        const next =
          value === "all"
            ? value
            : topics.find(({ slug }) => slug === value)?.slug
        if (next) {
          setTopic(next)
          setQuery("")
        }
      }}
      data-details={showDetails}
      className="group/collection min-w-0 gap-0"
    >
      <div className="min-w-0 [scrollbar-width:none] overflow-x-auto border-b border-border/65">
        <TabsList
          aria-label="Graphite topic"
          activateOnFocus={false}
          variant="line"
          className="gap-1 px-0 pb-1 group-data-horizontal/tabs:h-11"
        >
          {[{ slug: "all", name: "All cards" }, ...topics].map(
            ({ slug, name }) => (
              <TabsTrigger
                key={slug}
                value={slug}
                className="cursor-pointer px-2.5 text-[13px] motion-reduce:transition-none data-active:text-foreground"
              >
                {name}
              </TabsTrigger>
            )
          )}
        </TabsList>
      </div>
      <div className="my-3 flex min-w-0 flex-wrap items-center gap-x-4 gap-y-2">
        <div className="relative w-full sm:w-52">
          <Search
            aria-hidden
            className="pointer-events-none absolute top-2.5 left-2.5 size-3.5 text-muted-foreground"
          />
          <Input
            aria-label="Search Graphite cards"
            aria-controls={galleryId}
            type="search"
            placeholder="Search cards"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="pl-8 motion-reduce:transition-none"
          />
        </div>
        <span
          role="status"
          className="mr-auto text-xs text-muted-foreground tabular-nums"
        >
          {visible.length} {visible.length === 1 ? "card" : "cards"}
        </span>
        <DropdownMenu modal={false}>
          <DropdownMenuTrigger
            render={<Button variant="ghost" size="sm" />}
            aria-label={`Sort cards, ${sorts.find(({ id }) => id === sort)?.label}`}
            className="cursor-pointer rounded-full px-2.5 text-muted-foreground"
          >
            <ArrowDownUp aria-hidden className="size-3.5" />
            Sort
          </DropdownMenuTrigger>
          <DropdownMenuContent aria-label="Sort cards">
            {sorts.map(({ id, label }) => (
              <DropdownMenuItem key={id} onClick={() => setSort(id)}>
                {label}
                {id === sort && (
                  <Check aria-label="Selected" className="ml-auto size-3.5" />
                )}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        <div className="flex items-center gap-2.5">
          <label
            htmlFor={detailsId}
            className="flex min-h-9 cursor-pointer items-center text-sm text-muted-foreground"
          >
            Show details
          </label>
          <Switch
            id={detailsId}
            aria-controls={galleryId}
            checked={showDetails}
            onCheckedChange={setShowDetails}
          />
        </div>
      </div>
      <TabsContent
        value={topic}
        id={galleryId}
        className="@container/graphite min-w-0"
      >
        {visible.length ? (
          <ul
            aria-label="Graphite card gallery"
            className="grid grid-cols-1 gap-3 @lg/graphite:grid-cols-2 @4xl/graphite:grid-cols-4"
          >
            {visible.map((card, index) => {
              const favorite = favorites.has(card.id)
              const wide = spans[index] === 2
              return (
                <li
                  key={card.id}
                  id={`card-${card.id}`}
                  className={cn(
                    graphiteSurface,
                    "group/tile @container/tile relative isolate flex flex-col hover:border-white/11 motion-safe:transition-colors motion-safe:duration-150",
                    visible.length % 2 === 1 &&
                      "@lg/graphite:@max-4xl/graphite:first:col-span-2",
                    wide &&
                      "bg-[radial-gradient(ellipse_at_70%_80%,#303030,#242424_52%,#202020)] @4xl/graphite:col-span-2",
                    card.family === "property" &&
                      "[&_svg[role=img]]:max-h-[clamp(5.5rem,13svh,8rem)] [&>div:first-child]:min-h-0 [&>div:first-child]:p-3"
                  )}
                >
                  {card.family === "property" ? (
                    card.artwork
                  ) : (
                    <GraphiteCardContent
                      card={card}
                      composition={wide ? "panorama" : "object"}
                    />
                  )}
                  {onUseCardAction && (
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      aria-label={`Use card: ${card.name}`}
                      aria-haspopup="dialog"
                      onClick={(event) => onUseCardAction(card, event.currentTarget)}
                      className="absolute top-2 right-11 z-10 h-8 cursor-pointer rounded-full border-white/10 bg-[#252525] px-3 text-xs text-foreground group-focus-within/tile:opacity-100 group-hover/tile:opacity-100 focus-visible:opacity-100 motion-safe:transition-opacity pointer-coarse:right-14 pointer-coarse:min-h-11 pointer-fine:opacity-0"
                    >
                      Use card
                    </Button>
                  )}
                  <Button
                    type="button"
                    variant="secondary"
                    size="icon-sm"
                    aria-label={`Favorite ${card.name}`}
                    aria-pressed={favorite}
                    onClick={() => toggleFavorite(card.id)}
                    className={cn(
                      "absolute top-2 right-2 z-10 size-8 cursor-pointer rounded-full border-white/10 bg-[#252525] text-muted-foreground focus-visible:opacity-100 aria-pressed:text-foreground motion-safe:transition-opacity motion-safe:duration-150 pointer-coarse:size-11",
                      !favorite &&
                        "group-focus-within/tile:opacity-100 group-hover/tile:opacity-100 pointer-fine:opacity-0"
                    )}
                  >
                    <Star
                      aria-hidden
                      className={cn("size-3.5", favorite && "fill-current")}
                    />
                  </Button>
                </li>
              )
            })}
          </ul>
        ) : (
          <p className="rounded-2xl border border-border p-8 text-center text-sm text-muted-foreground">
            No cards match this search.
          </p>
        )}
      </TabsContent>
    </Tabs>
  )
}

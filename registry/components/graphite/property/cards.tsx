import { useId, type ReactElement } from "react"
import { GraphitePlayback } from "../playback"
import { normalizeSearch } from "@/registry/components/graphite/graphite-search"
import type {
  CardCategory,
  GraphiteGalleryCard,
  TopicSlug,
} from "@/registry/components/graphite/graphite-catalog"
import { cn } from "@/lib/utils"
import { PropertyMaterials, propertyInk, type PropertyInk } from "./materials"
import { ListingStudio, SolarOrbit, AccessHub } from "./studio"
import { ViewingSlots, BuyerMatch, OfferAccepted } from "./workflow"
import { ViewingActivity } from "./instruments"

type Scene = {
  id: string
  name: string
  description: string
  category: CardCategory
  topics: readonly [TopicSlug]
  keywords: string
  layout: "lead" | "side" | "feature" | "step"
  step?: string
  viewBox: string
  Drawing: (props: { ink: PropertyInk }) => ReactElement
}

const scenes: readonly Scene[] = [
  {
    id: "listing-studio",
    topics: ["real-estate"],
    name: "Comprehensive Property Listings",
    description:
      "Browse residential and commercial properties with photos, floor plans, and virtual tours.",
    category: "feature",
    keywords: "house listings real estate slides portfolio architecture",
    layout: "lead",
    viewBox: "0 0 440 208",
    Drawing: ListingStudio,
  },
  {
    id: "viewing-activity",
    topics: ["analytics"],
    name: "Advanced Analytics",
    description:
      "See which properties attract buyers and where interest turns into viewings.",
    category: "info",
    keywords: "insights activity bars growth data chart statistics",
    layout: "side",
    viewBox: "16 -2 190 164",
    Drawing: ViewingActivity,
  },
  {
    id: "solar-orbit",
    topics: ["real-estate"],
    name: "Marketplace Synergy",
    description:
      "Manage a property, list it for sale, and follow buyer interest in one place.",
    category: "feature",
    keywords: "marketplace house globe orbit property management platform",
    layout: "side",
    viewBox: "12 7 176 158",
    Drawing: SolarOrbit,
  },
  {
    id: "access-hub",
    topics: ["real-estate"],
    name: "Integrated Management Tools",
    description:
      "Keep tenant screenings, maintenance requests, and property records together.",
    category: "feature",
    keywords: "management home tenant access hub screening tools",
    layout: "feature",
    viewBox: "13 7 314 150",
    Drawing: AccessHub,
  },
  {
    id: "viewing-slots",
    topics: ["real-estate"],
    name: "List Your Property",
    description:
      "Create a listing with photographs, a description, and an asking price.",
    category: "demo",
    keywords: "setup listing house selection add workflow",
    layout: "step",
    step: "01",
    viewBox: "0 0 260 180",
    Drawing: ViewingSlots,
  },
  {
    id: "buyer-match",
    topics: ["real-estate"],
    name: "Connect with Buyers",
    description:
      "Match buyers with sellers and keep their conversation close to the listing.",
    category: "demo",
    keywords: "CRM contacts leads match negotiation relationship workflow",
    layout: "step",
    step: "02",
    viewBox: "0 0 260 180",
    Drawing: BuyerMatch,
  },
  {
    id: "offer-accepted",
    topics: ["real-estate"],
    name: "Close the Deal",
    description:
      "Confirm the offer, complete the paperwork, and bring the sale to a close.",
    category: "demo",
    keywords: "sale transaction payment closing offer workflow",
    layout: "step",
    step: "03",
    viewBox: "0 0 260 180",
    Drawing: OfferAccepted,
  },
]

function ScenePreview({ scene }: { scene: Scene }): ReactElement {
  const ink = propertyInk(useId())
  const { Drawing, layout } = scene
  return (
    <div
      className={cn(
        "flex h-full min-w-0 flex-col px-5 py-5 @sm/tile:px-6 @sm/tile:py-6",
        layout === "lead" && "min-h-[15rem] pb-1 @sm/tile:pb-1",
        layout === "side" &&
          "min-h-[10rem] flex-row items-center gap-3 px-3 @sm/tile:gap-5 @sm/tile:px-5",
        layout === "feature" && "min-h-[15rem]",
        layout === "step" && "min-h-[18rem]"
      )}
    >
      {scene.step && (
        <h2 className="flex items-center gap-2.5 text-xs/4 font-medium tracking-[-0.025em] text-[#f0efec] group-data-[details=false]/collection:sr-only @sm/tile:text-sm/[18px]">
          <span
            aria-hidden="true"
            className="inline-grid size-6 shrink-0 place-items-center rounded-md border border-white/25 bg-[#303030] font-mono text-[11px] font-semibold tracking-normal text-[#e4e4e4]"
          >
            {scene.step}
          </span>
          {scene.name}
        </h2>
      )}
      <div
        className={cn(
          "min-w-0 group-data-[details=false]/collection:hidden",
          layout === "side" && "order-2 flex-1",
          layout === "feature" && "order-3",
          layout === "step" && "order-3"
        )}
      >
        {!scene.step && (
          <h2 className="mb-1.5 text-xs/4 font-[450] tracking-[-0.03em] text-[#f0efec] @sm/tile:text-sm/[18px]">
            {scene.name}
          </h2>
        )}
        <p className="max-w-[59ch] text-[11px]/4 text-[#aaa9a6]">
          {scene.description}
        </p>
      </div>
      <div
        className={cn(
          "grid min-h-0 min-w-0 flex-1 place-items-center",
          layout === "lead" && "-mx-3 mt-1",
          layout === "side" &&
            "h-full max-h-40 w-[40%] flex-none group-data-[details=false]/collection:w-full",
          layout === "feature" && "order-1 mb-3",
          layout === "step" && "order-2 my-3"
        )}
      >
        <svg
          viewBox={scene.viewBox}
          role="img"
          aria-label={scene.name}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          focusable="false"
          className="block size-full max-h-64 min-h-0 select-none"
        >
          <PropertyMaterials ink={ink} />
          <GraphitePlayback>
            <Drawing ink={ink} />
          </GraphitePlayback>
        </svg>
      </div>
    </div>
  )
}

export function getGraphitePropertyCards(): GraphiteGalleryCard[] {
  return scenes.map<GraphiteGalleryCard>((scene) => ({
    id: scene.id,
    family: "property",
    topics: scene.topics,
    name: scene.name,
    description: scene.description,
    category: scene.category,
    span: scene.layout === "step" ? 1 : 2,
    searchText: normalizeSearch(
      [
        scene.name,
        scene.description,
        scene.category,
        scene.keywords,
        ...scene.topics,
      ].join(" ")
    ),
    artwork: <ScenePreview scene={scene} />,
  }))
}

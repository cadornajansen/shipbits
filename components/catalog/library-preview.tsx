"use client"

import { useRef, type ReactElement } from "react"
import dynamic from "next/dynamic"
import { useVisibleMediaMotion } from "@/lib/collection-media"
import { cn } from "@/lib/utils"
import {
  animatedCards,
  animatedCardUsage,
  grainCardsUsage,
  isAnimatedCard,
  liquidVenomUsage,
  walletUsage,
} from "@/registry/catalog/catalog"
import {
  defaultMetrics,
  type GrainMetric,
} from "@/registry/components/grain-cards/metrics"
import type { LeatherColor } from "@/registry/components/wallet/leather"
import { graphiteEntry } from "@/registry/catalog/graphite"
import {
  GraphiteCardContent,
  graphiteSurface,
} from "@/registry/components/graphite/card-layout"
import { GraphiteArtwork } from "@/registry/components/graphite/artwork"
import { featuredGraphiteCards } from "@/registry/components/graphite/graphite-cards"
import { AiOrb, AI_ORB_LOOKS } from "@/registry/components/thinking-orbs/ai-orb"
import type { LibraryItem } from "./library-items"
import { AnimatedCard } from "./animated-card"

const Wallet = dynamic(() =>
  import("@/registry/components/wallet/wallet").then((module) => module.Wallet)
)
const WalletThumbnail = dynamic(() =>
  import("@/registry/components/wallet/wallet").then(
    (module) => module.WalletThumbnail
  )
)
const LiquidVenomButton = dynamic(() =>
  import("@/registry/components/liquid-venom-button/liquid-venom-button").then(
    (module) => module.LiquidVenomButton
  )
)
const LiquidVenomThumbnail = dynamic(() =>
  import("@/registry/components/liquid-venom-button/liquid-venom-button").then(
    (module) => module.LiquidVenomThumbnail
  )
)
const GrainCards = dynamic(() =>
  import("@/registry/components/grain-cards/grain-cards").then(
    (module) => module.GrainCards
  )
)
const GrainCardsThumbnail = dynamic(() =>
  import("@/registry/components/grain-cards/grain-cards").then(
    (module) => module.GrainCardsThumbnail
  )
)

const defaults = {
  leather: "brown" as LeatherColor,
  label: "let’s collaborate",
  strandCount: 12,
  reach: 120,
  cards: defaultMetrics,
  grain: 0.07,
  details: true,
  width: 300,
  corner: 20,
  look: 2,
  options: {} as Record<string, string | number>,
  speed: 1,
  density: 1,
  tilt: 12,
}

export type Settings = typeof defaults
const bundleDefaults = { ...defaults, width: 360, corner: 12 }

export function previewSettings(item: LibraryItem): Settings {
  if (isAnimatedCard(item.id)) {
    return { ...defaults, width: animatedCards[item.id].width }
  }
  if (item.id === "wallet") return { ...defaults, width: 320 }
  if (item.id === "liquid-venom-button") return { ...defaults, width: 240 }
  if (item.id === "grain-cards") return { ...defaults, width: 220, corner: 22 }
  return item.id === "graphite" ? bundleDefaults : defaults
}

export function usageFor(item: LibraryItem, settings: Settings): string {
  if (isAnimatedCard(item.id)) {
    return animatedCardUsage(
      item.id,
      settings.width,
      settings.speed,
      settings.options
    )
  }
  if (item.id === "wallet") return walletUsage(settings.width, settings.leather)
  if (item.id === "liquid-venom-button") {
    return liquidVenomUsage(
      settings.width,
      settings.label.trim() || defaults.label,
      settings.strandCount,
      settings.reach
    )
  }
  if (item.id === "grain-cards") {
    return grainCardsUsage(
      settings.width,
      settings.corner,
      settings.grain,
      settings.speed,
      settings.cards
    )
  }
  if (item.card) {
    const name =
      "Graphite" +
      item.id
        .split("-")
        .map((word) => word[0].toUpperCase() + word.slice(1))
        .join("")
    return `import { ${name} } from "@/components/graphite/cards/${item.id}"

export function Example() {
  return (
    <${name}
      showDetails={${settings.details}}
      className="w-[${settings.width}px] max-w-full rounded-[${settings.corner}px]"
    />
  )
}`
  }
  if (item.id === "graphite") {
    return `import { GraphiteArtwork } from "@/components/graphite/artwork"
import { graphiteSurface } from "@/components/graphite/card-layout"
import { featuredGraphiteCards } from "@/lib/graphite-cards"
${graphiteEntry.installation.usage}

export function GraphitePreview() {
  return (
    <div className="grid w-[${settings.width}px] max-w-full grid-cols-4 gap-1.5">
      {featuredGraphiteCards.slice(0, 6).map(({ id, name, span }) => (
        <div
          key={id}
          className={graphiteSurface + (span === 2 ? " col-span-2 aspect-[2/1]" : " aspect-square")}
          style={{ borderRadius: ${settings.corner} }}
        >
          <GraphiteArtwork motif={id} label={name} />
        </div>
      ))}
    </div>
  )
}`
  }
  const { state, variant } = AI_ORB_LOOKS[settings.look]
  return `import { AiOrb } from "@/components/ui/ai-orb"

export function Example() {
  return (
    <AiOrb
      state="${state}"
      variant="${variant}"
      speed={${settings.speed}}
      density={${settings.density}}
      tilt={${settings.tilt}}
      className="scale-[2.4]"
    />
  )
}`
}

function Orb({ settings }: { settings: Settings }): ReactElement {
  const target = useRef<HTMLDivElement>(null)
  const playing = useVisibleMediaMotion(target)
  const look = AI_ORB_LOOKS[settings.look]
  return (
    <div ref={target} className="grid size-40 place-items-center">
      <AiOrb
        {...look}
        paused={!playing}
        speed={settings.speed}
        density={settings.density}
        tilt={settings.tilt}
        className="scale-[2.4]"
      />
    </div>
  )
}

export function LibraryPreview({
  item,
  settings = previewSettings(item),
  thumbnail = false,
  onReorder,
}: {
  item: LibraryItem
  settings?: Settings
  thumbnail?: boolean
  onReorder?: (cards: GrainMetric[]) => void
}): ReactElement {
  if (isAnimatedCard(item.id)) {
    return (
      <AnimatedCard
        id={item.id}
        width={settings.width}
        speed={settings.speed}
        options={settings.options}
        thumbnail={thumbnail ? "library" : undefined}
      />
    )
  }
  if (item.id === "wallet") {
    return thumbnail ? (
      <WalletThumbnail loop />
    ) : (
      <Wallet width={settings.width} leather={settings.leather} />
    )
  }
  if (item.id === "liquid-venom-button") {
    return thumbnail ? (
      <LiquidVenomThumbnail loop />
    ) : (
      <LiquidVenomButton
        width={settings.width}
        strandCount={settings.strandCount}
        reach={settings.reach}
      >
        {settings.label.trim() || defaults.label}
      </LiquidVenomButton>
    )
  }
  if (item.id === "grain-cards") {
    return thumbnail ? (
      <GrainCardsThumbnail width={470} loop />
    ) : (
      <GrainCards
        cards={settings.cards}
        width={settings.width}
        corner={settings.corner}
        grain={settings.grain}
        speed={settings.speed}
        onReorder={onReorder}
      />
    )
  }
  const card = item.card
  if (!card) {
    if (item.id === "thinking-orbs") return <Orb settings={settings} />
    return (
      <div
        className="grid max-w-full grid-cols-4 gap-1.5"
        style={{ width: settings.width }}
      >
        {featuredGraphiteCards.slice(0, 6).map(({ id, name, span }) => (
          <div
            key={id}
            className={cn(
              graphiteSurface,
              "aspect-square",
              span === 2 && "col-span-2 aspect-[2/1]"
            )}
            style={{ borderRadius: settings.corner }}
          >
            <GraphiteArtwork motif={id} label={name} />
          </div>
        ))}
      </div>
    )
  }

  return (
    <article
      data-details={settings.details}
      aria-label={card.name}
      className={cn(
        graphiteSurface,
        "group/collection @container/tile relative isolate flex max-w-full flex-col bg-[radial-gradient(ellipse_at_70%_80%,#303030,#242424_52%,#202020)]",
        card.family === "property" &&
          "[&_svg[role=img]]:max-h-[clamp(5.5rem,13svh,8rem)] [&>div:first-child]:min-h-0 [&>div:first-child]:p-3"
      )}
      style={{ width: settings.width, borderRadius: settings.corner }}
    >
      {card.family === "property" ? (
        card.artwork
      ) : (
        <GraphiteCardContent
          card={card}
          composition={card.span === 2 ? "panorama" : "object"}
        />
      )}
    </article>
  )
}

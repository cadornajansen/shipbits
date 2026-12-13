"use client"

import dynamic from "next/dynamic"
import type { ReactElement } from "react"
import { GlassPreview } from "@/components/catalog/glass-preview"
import { GlassSurface } from "@/registry/effects/glass/glass-link"
import { Distressed } from "@/registry/effects/distressed/distressed"
import { isAnimatedCard, type CatalogId } from "@/registry/catalog/catalog"
import { AnimatedCard } from "./animated-card"

const GraphiteArtwork = dynamic(() =>
  import("@/registry/components/graphite/artwork").then((module) => module.GraphiteArtwork)
)
const MaterialSurface = dynamic(() =>
  import("@/registry/effects/shared/material-surface").then(
    (module) => module.MaterialSurface
  )
)
const AnimatedMonoIcon = dynamic(() =>
  import("@/registry/icons/mono/animated-mono-icon").then(
    (module) => module.AnimatedMonoIcon
  )
)
const AiOrb = dynamic(() =>
  import("@/registry/components/thinking-orbs/ai-orb").then((module) => module.AiOrb)
)
const WalletThumbnail = dynamic(() =>
  import("@/registry/components/wallet/wallet").then((module) => module.WalletThumbnail)
)
const LiquidVenomThumbnail = dynamic(() =>
  import("@/registry/components/liquid-venom-button/liquid-venom-button").then(
    (module) => module.LiquidVenomThumbnail
  )
)
const GrainCardsThumbnail = dynamic(() =>
  import("@/registry/components/grain-cards/grain-cards").then(
    (module) => module.GrainCardsThumbnail
  )
)

export function ComponentArtwork({
  id,
  compact = false,
}: {
  id: CatalogId
  compact?: boolean
}): ReactElement {
  const size = compact ? "size-[52px]" : "size-[160px] sm:size-[180px]"
  if (isAnimatedCard(id)) {
    return <AnimatedCard id={id} thumbnail={compact ? "compact" : "artwork"} />
  }
  switch (id) {
    case "wallet":
      return <WalletThumbnail width={compact ? 52 : 180} />
    case "liquid-venom-button":
      return <LiquidVenomThumbnail width={compact ? 52 : 180} />
    case "grain-cards":
      return <GrainCardsThumbnail width={compact ? 52 : 180} />
    case "glass":
      return compact ? (
        <GlassSurface
          refractionMode="off"
          settings={{
            radius: 7,
            depth: 20,
            frost: 4,
            fillOpacity: 14,
          }}
          className={size}
        />
      ) : (
        <GlassPreview className="h-24 w-48 sm:h-28 sm:w-56" />
      )
    case "distressed":
      return (
        <Distressed
          shape={compact ? "square" : "text"}
          text="SHIPBITS"
          className={compact ? "w-[58px]" : "w-[75%] max-w-72"}
        />
      )
    case "titanium":
      return (
        <MaterialSurface material={id} thumbnail={compact} className={size} />
      )
    case "thinking-orbs":
      return <AiOrb state="thinking" decorative />
    case "graphite":
      return (
        <div className="h-40 w-[88%] max-w-72">
          <GraphiteArtwork
            motif="dependency-map"
            label="Graphite"
            animated={false}
          />
        </div>
      )
    case "mono-icons":
      return (
        <div
          className="grid grid-cols-3 gap-4 p-5 sm:gap-5 sm:p-6"
          aria-hidden="true"
        >
          {(
            ["home", "pen", "folder", "settings", "coffee", "book"] as const
          ).map((name, index) => (
            <span key={name} data-mono-icon-preview className="flex">
              <AnimatedMonoIcon
                name={name}
                width={40}
                height={40}
                stagger={index * 80}
              />
            </span>
          ))}
        </div>
      )
  }
}

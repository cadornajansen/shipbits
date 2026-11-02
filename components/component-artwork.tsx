"use client"

import dynamic from "next/dynamic"
import type { ReactElement } from "react"
import { GlassSurface } from "@/components/ui/glass-link"
import { Distressed } from "@/components/ui/distressed"
import { AIChatThumbnail } from "@/components/ai-chat-thumbnail"
import { GlassFolderThumbnail } from "@/components/glass-folder-thumbnail"
import type { CatalogId } from "@/lib/catalog"
import { isCollectionId } from "@/lib/collection-additions"
const CollectionArtwork = dynamic(() =>
  import("@/components/collection-artwork").then(
    (module) => module.CollectionArtwork
  )
)
const LiquidMetal = dynamic(() =>
  import("@/components/ui/liquid-metal").then((module) => module.LiquidMetal)
)
const MaterialSurface = dynamic(() =>
  import("@/components/ui/material-surface").then(
    (module) => module.MaterialSurface
  )
)
const AnimatedMonoIcon = dynamic(() =>
  import("@/components/ui/animated-mono-icon").then(
    (module) => module.AnimatedMonoIcon
  )
)
const AiOrb = dynamic(() =>
  import("@/components/ui/ai-orb").then((module) => module.AiOrb)
)

export function ComponentArtwork({
  id,
  compact = false,
}: {
  id: CatalogId
  compact?: boolean
}): ReactElement {
  if (isCollectionId(id)) return <CollectionArtwork id={id} />
  const size = compact ? "size-[52px]" : "size-[160px] sm:size-[180px]"
  switch (id) {
    case "glass":
      return (
        <GlassSurface
          refractionMode="off"
          settings={{
            radius: compact ? 7 : 24,
            depth: 20,
            frost: 4,
            fillOpacity: 14,
          }}
          className={size}
        />
      )
    case "metal":
      return (
        <LiquidMetal
          shape={compact ? "circle" : "triangle"}
          decorative
          className={size}
        />
      )
    case "distressed":
      return (
        <Distressed
          shape={compact ? "square" : "text"}
          text="SHIPBITS"
          className={compact ? "w-[58px]" : "w-[75%] max-w-72"}
        />
      )
    case "foil":
    case "titanium":
      return (
        <MaterialSurface material={id} thumbnail={compact} className={size} />
      )
    case "ai-chat":
      return <AIChatThumbnail className="w-[75%] max-w-80" />
    case "thinking-orbs":
      return <AiOrb state="thinking" decorative />
    case "glass-folder":
      return <GlassFolderThumbnail className="h-auto w-[65%] max-w-56" />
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

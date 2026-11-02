"use client"

import dynamic from "next/dynamic"
import { Suspense, type ReactElement } from "react"
import type { CatalogId } from "@/lib/catalog"

const GlassLab = dynamic(() =>
  import("./glass-lab").then((module) => module.GlassLab)
)
const MetalLab = dynamic(() =>
  import("./metal-lab").then((module) => module.MetalLab)
)
const DistressedLab = dynamic(() =>
  import("./distressed-lab").then((module) => module.DistressedLab)
)
const MaterialLab = dynamic(() =>
  import("./material-lab").then((module) => module.MaterialLab)
)
const ThinkingOrbsStudio = dynamic(() =>
  import("./thinking-orbs-studio").then((module) => module.ThinkingOrbsStudio)
)

export function StudioEditor({ id }: { id: CatalogId }): ReactElement | null {
  return (
    <div className="min-h-[460px]">
      <Suspense fallback={null}>
        {id === "glass" ? (
          <GlassLab />
        ) : id === "metal" ? (
          <MetalLab />
        ) : id === "distressed" ? (
          <DistressedLab />
        ) : id === "foil" || id === "titanium" ? (
          <MaterialLab material={id} />
        ) : id === "thinking-orbs" ? (
          <ThinkingOrbsStudio />
        ) : null}
      </Suspense>
    </div>
  )
}

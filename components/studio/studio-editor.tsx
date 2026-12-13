"use client"

import dynamic from "next/dynamic"
import { Suspense, type ReactElement, type ReactNode } from "react"
import type { CatalogId } from "@/registry/catalog/catalog"

const GlassLab = dynamic(() =>
  import("./glass-lab").then((module) => module.GlassLab)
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

export function StudioEditor({
  id,
  installation,
}: {
  id: CatalogId
  installation?: ReactNode
}): ReactElement | null {
  return (
    <div className="min-h-[460px]">
      <Suspense fallback={null}>
        {id === "glass" ? (
          <GlassLab installation={installation} />
        ) : id === "distressed" ? (
          <DistressedLab installation={installation} />
        ) : id === "titanium" ? (
          <MaterialLab material={id} installation={installation} />
        ) : id === "thinking-orbs" ? (
          <ThinkingOrbsStudio />
        ) : null}
      </Suspense>
    </div>
  )
}

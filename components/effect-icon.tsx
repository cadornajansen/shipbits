import Image from "next/image"
import type { ReactElement } from "react"
import type { MaterialKind } from "@/lib/materials/types"
import { cn } from "@/lib/utils"

export type EffectKind = "glass" | "metal" | "distressed" | MaterialKind

/** Navigation uses captured resting frames; live materials belong in previews. */
export function EffectIcon({
  effect,
  className,
}: {
  effect: EffectKind
  className?: string
}): ReactElement {
  return (
    <Image
      src={`/previews/${effect}-icon.webp`}
      alt=""
      aria-hidden="true"
      data-effect={effect}
      width={128}
      height={128}
      unoptimized
      className={cn("size-7 shrink-0 rounded-lg", className)}
    />
  )
}

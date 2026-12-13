import Image from "next/image"
import type { ReactElement } from "react"
import type { MaterialId } from "@/registry/catalog/catalog"
import { cn } from "@/lib/utils"

/** Navigation uses captured resting frames; live materials belong in previews. */
export function EffectIcon({
  effect,
  className,
}: {
  effect: MaterialId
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

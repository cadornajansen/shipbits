import type { ReactElement } from "react"
import { cn } from "@/lib/utils"
import { GlassSurface } from "@/registry/effects/glass/glass-link"

export function GlassPreview({
  className,
}: {
  className?: string
}): ReactElement {
  return (
    <div
      className={cn(
        "isolate h-20 w-40 overflow-hidden rounded-[18px] bg-[linear-gradient(135deg,#30353b,#22272c_41%,#14171a_59%,#24292e)]",
        className
      )}
    >
      <GlassSurface
        refractionMode="off"
        settings={{ radius: 18, lightIntensity: 100, frost: 5, fillOpacity: 8 }}
        className="size-full"
      />
    </div>
  )
}

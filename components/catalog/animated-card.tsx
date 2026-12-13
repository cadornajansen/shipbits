"use client"

import dynamic from "next/dynamic"
import type { ReactElement } from "react"
import { cn } from "@/lib/utils"
import { animatedCards, type AnimatedCardId } from "@/registry/catalog/catalog"

const components = {
  "github-star": dynamic(() =>
    import("@/registry/components/github-star/github-star").then(
      (module) => module.GitHubStar
    )
  ),
  "search-modal": dynamic(() =>
    import("@/registry/components/search-modal/search-modal").then(
      (module) => module.SearchModal
    )
  ),
  "confetti-burst": dynamic(() =>
    import("@/registry/components/confetti-burst/confetti-burst").then(
      (module) => module.ConfettiBurst
    )
  ),
  "file-upload": dynamic(() =>
    import("@/registry/components/file-upload/file-upload").then(
      (module) => module.FileUpload
    )
  ),
  "goo-tabs": dynamic(() =>
    import("@/registry/components/goo-tabs/goo-tabs").then(
      (module) => module.GooTabs
    )
  ),
  "motion-form": dynamic(() =>
    import("@/registry/components/motion-form/motion-form").then(
      (module) => module.MotionForm
    )
  ),
  "smooth-accordion": dynamic(() =>
    import("@/registry/components/smooth-accordion/smooth-accordion").then(
      (module) => module.SmoothAccordion
    )
  ),
  "color-picker": dynamic(() =>
    import("@/registry/components/color-picker/color-picker").then(
      (module) => module.ColorPicker
    )
  ),
  "word-roll": dynamic(() =>
    import("@/registry/components/word-roll/word-roll").then(
      (module) => module.WordRoll
    )
  ),
  "goo-morph": dynamic(() =>
    import("@/registry/components/goo-morph/goo-morph").then(
      (module) => module.GooMorph
    )
  ),
  "shimmer-cards": dynamic(() =>
    import("@/registry/components/shimmer-cards/shimmer-cards").then(
      (module) => module.ShimmerCards
    )
  ),
  "rolling-ruler": dynamic(() =>
    import("@/registry/components/rolling-ruler/rolling-ruler").then(
      (module) => module.RollingRuler
    )
  ),
  "signature-card": dynamic(() =>
    import("@/registry/components/signature-card/signature-card").then(
      (module) => module.SignatureCard
    )
  ),
  "flight-tracker": dynamic(() =>
    import("@/registry/components/flight-tracker/flight-tracker").then(
      (module) => module.FlightTracker
    )
  ),
  "photo-calendar": dynamic(() =>
    import("@/registry/components/photo-calendar/photo-calendar").then(
      (module) => module.PhotoCalendar
    )
  ),
  "metal-clock": dynamic(() =>
    import("@/registry/components/metal-clock/metal-clock").then(
      (module) => module.MetalClock
    )
  ),
  "route-map": dynamic(() =>
    import("@/registry/components/route-map/route-map").then(
      (module) => module.RouteMap
    )
  ),
  "boarding-pass": dynamic(() =>
    import("@/registry/components/boarding-pass/boarding-pass").then(
      (module) => module.BoardingPass
    )
  ),
  "mono-dock": dynamic(() =>
    import("@/registry/components/mono-dock/mono-dock").then(
      (module) => module.MonoDock
    )
  ),
  "glass-weather": dynamic(() =>
    import("@/registry/components/glass-weather/glass-weather").then(
      (module) => module.GlassWeather
    )
  ),
  "storage-meter": dynamic(() =>
    import("@/registry/components/storage-meter/storage-meter").then(
      (module) => module.StorageMeter
    )
  ),
  "pricing-card": dynamic(() =>
    import("@/registry/components/pricing-card/pricing-card").then(
      (module) => module.PricingCard
    )
  ),
  "staggered-notifications": dynamic(() =>
    import("@/registry/components/staggered-notifications/staggered-notifications").then(
      (module) => module.StaggeredNotifications
    )
  ),
  "cookie-crunch": dynamic(() =>
    import("@/registry/components/cookie-crunch/cookie-crunch").then(
      (module) => module.CookieCrunch
    )
  ),
}

export function AnimatedCard({
  id,
  width,
  speed,
  options,
  thumbnail,
}: {
  id: AnimatedCardId
  width?: number
  speed?: number
  options?: Record<string, string | number>
  thumbnail?: "library" | "featured" | "artwork" | "compact"
}): ReactElement {
  const Card = components[id]
  if (!thumbnail) {
    return <Card width={width} speed={speed} {...options} />
  }

  // Keep the link's footprint fixed while the preview inside it expands.
  const tall = [
    "color-picker",
    "file-upload",
    "motion-form",
    "smooth-accordion",
    "storage-meter",
    "pricing-card",
    "route-map",
    "photo-calendar",
    "metal-clock",
    "shimmer-cards",
  ].includes(id)
  const wide = [
    "search-modal",
    "mono-dock",
    "glass-weather",
    "flight-tracker",
    "signature-card",
  ].includes(id)
  return (
    <div
      inert
      aria-hidden
      className={cn(
        "pointer-events-none flex max-w-full items-center justify-center select-none",
        thumbnail === "library" &&
          "h-[210px] sm:h-[246px] xl:h-[275px] 2xl:h-[320px]",
        thumbnail === "library" && tall && "-translate-y-4",
        thumbnail === "featured" && "h-[200px]",
        thumbnail === "artwork" && "size-[180px]",
        thumbnail === "compact" && "size-[52px]"
      )}
    >
      <div
        style={{ width: id === "mono-dock" ? 420 : animatedCards[id].width }}
        className={cn(
          "flex shrink-0 items-center justify-center",
          thumbnail === "library" &&
            wide &&
            "scale-[.65] xl:scale-[.88] 2xl:scale-100",
          thumbnail === "library" &&
            !wide &&
            (tall
              ? "scale-[.64] sm:scale-[.74] xl:scale-[.84] 2xl:scale-100"
              : "scale-[.74] sm:scale-[.8] xl:scale-[.92] 2xl:scale-100"),
          thumbnail === "featured" &&
            (tall ? "scale-[.58]" : wide ? "scale-[.68]" : "scale-[.74]"),
          thumbnail === "artwork" && "scale-50",
          thumbnail === "compact" && "scale-[.15]"
        )}
      >
        <Card demo />
      </div>
    </div>
  )
}

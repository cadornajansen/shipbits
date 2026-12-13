"use client"

import Image from "next/image"
import { lazy, Suspense, useRef, type ReactElement } from "react"
import { useVisibleMediaMotion } from "@/lib/collection-media"
import { isAnimatedCard, type CatalogId } from "@/registry/catalog/catalog"
import { AnimatedCard } from "./animated-card"

const AiOrb = lazy(() => import("@/registry/components/thinking-orbs/ai-orb"))
const WalletThumbnail = lazy(async () => ({
  default: (await import("@/registry/components/wallet/wallet"))
    .WalletThumbnail,
}))
const LiquidVenomThumbnail = lazy(async () => ({
  default: (
    await import("@/registry/components/liquid-venom-button/liquid-venom-button")
  ).LiquidVenomThumbnail,
}))
const GrainCardsThumbnail = lazy(async () => ({
  default: (await import("@/registry/components/grain-cards/grain-cards"))
    .GrainCardsThumbnail,
}))

function OrbPreview(): ReactElement {
  const container = useRef<HTMLDivElement>(null)
  const playing = useVisibleMediaMotion(container)
  const still = (
    <Image
      src="/previews/thinking-orbs-icon.svg"
      alt=""
      width={64}
      height={64}
      loading="eager"
    />
  )
  return (
    <div ref={container} className="flex items-center gap-4">
      {playing ? (
        <Suspense fallback={still}>
          <AiOrb state="working" variant="gyro" decorative />
          <AiOrb state="thinking" decorative />
          <AiOrb state="reasoning" variant="twins" decorative />
        </Suspense>
      ) : (
        still
      )}
    </div>
  )
}

export function PreviewSkeleton(): ReactElement {
  return (
    <span
      aria-hidden
      className="block h-20 w-36 rounded-2xl bg-white/[.035] motion-safe:animate-pulse"
    />
  )
}

export function DeferredFeaturedPreview({
  id,
}: {
  id: CatalogId
}): ReactElement {
  return (
    <div className="flex size-full scale-90 items-center justify-center px-6">
      <Suspense fallback={<PreviewSkeleton />}>
        {isAnimatedCard(id) ? (
          <AnimatedCard id={id} thumbnail="featured" />
        ) : id === "wallet" ? (
          <WalletThumbnail width={220} loop />
        ) : id === "liquid-venom-button" ? (
          <LiquidVenomThumbnail width={220} loop />
        ) : id === "grain-cards" ? (
          <GrainCardsThumbnail width={400} loop />
        ) : id === "thinking-orbs" ? (
          <OrbPreview />
        ) : (
          <Image
            src={`/previews/${id}.webp`}
            alt=""
            width={736}
            height={352}
            loading="eager"
            unoptimized
            className="h-auto w-[86%] max-w-[368px]"
          />
        )}
      </Suspense>
    </div>
  )
}

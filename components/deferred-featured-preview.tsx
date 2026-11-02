"use client"

import Image from "next/image"
import {
  lazy,
  Suspense,
  useEffect,
  useRef,
  useState,
  type ReactElement,
} from "react"
import type { CatalogId } from "@/lib/catalog"

const ComponentArtwork = lazy(() =>
  import("./component-artwork").then((module) => ({
    default: module.ComponentArtwork,
  }))
)
const FeaturedInteractionPreview = lazy(() =>
  import("./featured-interaction-preview").then((module) => ({
    default: module.FeaturedInteractionPreview,
  }))
)

/** Keep the server-rendered resting frame until this card is near the viewport. */
export function DeferredFeaturedPreview({
  id,
}: {
  id: CatalogId
}): ReactElement {
  const container = useRef<HTMLDivElement>(null)
  const [nearby, setNearby] = useState(false)

  useEffect(() => {
    const element = container.current
    if (!element) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setNearby(true)
        observer.disconnect()
      },
      { rootMargin: "200px" }
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={container}
      className="relative flex size-full items-center justify-center"
    >
      <Image
        src={`/previews/${id}.webp`}
        alt=""
        fill
        unoptimized
        sizes="(max-width: 740px) 100vw, 50vw"
        className="object-contain"
      />
      {nearby && (
        <Suspense fallback={null}>
          <div className="absolute inset-0 flex items-center justify-center bg-[#131313]">
            {id === "thinking-orbs" ||
            id === "agent-companions" ||
            id === "precision-dial" ||
            id === "command-palette" ? (
              <FeaturedInteractionPreview id={id} />
            ) : (
              <ComponentArtwork id={id} />
            )}
          </div>
        </Suspense>
      )}
    </div>
  )
}

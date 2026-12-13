"use client"

import Link from "next/link"
import { useInView } from "motion/react"
import { useRef, type CSSProperties, type ReactElement } from "react"
import { useVisibleMediaMotion } from "@/lib/collection-media"
import { componentEntries, type CatalogId } from "@/registry/catalog/catalog"
import {
  DeferredFeaturedPreview,
  PreviewSkeleton,
} from "./deferred-featured-preview"

const rows = [0, 1, 2].map((row) =>
  componentEntries.filter((_, index) => index % 3 === row)
)

function MarqueePreview({ id }: { id: CatalogId }): ReactElement {
  // Start the import one tile before it reaches the clipped edge of the row.
  const approach = useRef<HTMLSpanElement>(null)
  const near = useInView(approach, { once: true, margin: "160px 0px" })
  return (
    <>
      <span
        ref={approach}
        aria-hidden
        className="pointer-events-none absolute -inset-x-full inset-y-0 group-has-focus-visible/row:inset-x-0 motion-reduce:inset-x-0"
      />
      <div
        inert
        aria-hidden
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden rounded-[inherit]"
      >
        {near ? <DeferredFeaturedPreview id={id} /> : <PreviewSkeleton />}
      </div>
    </>
  )
}

function MarqueeRow({ row }: { row: number }): ReactElement {
  const rail = useRef<HTMLDivElement>(null)
  const playing = useVisibleMediaMotion(rail)
  const entries = rows[row]
  const reverse = row === 1

  return (
    <div
      ref={rail}
      data-playing={playing}
      className="group/row relative flex h-[228px] [scrollbar-width:none] overflow-x-auto has-focus-visible:overflow-x-auto motion-safe:overflow-clip sm:h-[256px] xl:h-[280px]"
    >
      {entries.map((entry, index) => {
        // One trip per tile, staggered by one tile width. No cloned links or demos.
        const slot = index + 1 - [0.18, 0.64, 0.38][row]
        const phase = reverse ? slot : entries.length - slot
        return (
          <div
            key={entry.id}
            style={
              {
                "--travel": (entries.length - 1) * 100 + "%",
                animationDuration: entries.length * 12 + "s",
                animationDelay: -phase * 12 + "s",
                animationDirection: reverse ? "normal" : "reverse",
              } as CSSProperties
            }
            className="relative h-full w-[max(15vw,clamp(298px,27vw,416px))] shrink-0 group-has-focus-visible/row:relative group-has-focus-visible/row:animate-none motion-safe:absolute motion-safe:left-0 motion-safe:animate-[featured-slide_linear_infinite_paused] motion-safe:group-hover/row:[animation-play-state:paused]! motion-safe:group-data-[playing=true]/row:[animation-play-state:running]"
          >
            <Link
              href={entry.href}
              prefetch={false}
              aria-label={entry.title}
              className="absolute inset-y-0 right-3 left-0 rounded-[26px] bg-[#181818] outline-white focus-visible:outline-2 focus-visible:-outline-offset-2"
            >
              <MarqueePreview id={entry.preview} />
            </Link>
          </div>
        )
      })}
    </div>
  )
}

export function ComponentGrid(): ReactElement {
  return (
    <div className="grid gap-3">
      {rows.map((_, row) => (
        <MarqueeRow key={row} row={row} />
      ))}
    </div>
  )
}

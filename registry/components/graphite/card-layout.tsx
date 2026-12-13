import type { ReactElement } from "react"

import { cn } from "@/lib/utils"
import type { GraphiteGalleryCard } from "@/registry/components/graphite/graphite-catalog"

const fullRows = [
  [2, 1, 1],
  [1, 2, 1],
  [1, 1, 2],
  [2, 2],
  [1, 1, 1, 1],
] as const

export function fitBentoSpans(
  cards: readonly Pick<GraphiteGalleryCard, "span">[]
): number[] {
  if (cards.length < 2) return cards.map((card) => card.span)

  // Work back from the last card so a row can never strand a lone tile.
  const cost = Array<number>(cards.length + 1).fill(Infinity)
  const bestRow: (readonly number[])[] = []
  cost[cards.length] = 0
  for (let start = cards.length - 2; start >= 0; start--) {
    for (const row of fullRows) {
      const end = start + row.length
      if (end > cards.length) continue
      let score = cost[end]
      row.forEach((span, offset) => {
        const preferred = cards[start + offset].span
        // A compact drawing has room to spare in a wide tile.
        if (preferred !== span) score += preferred === 2 ? 4 : 1
      })
      if (score < cost[start]) {
        cost[start] = score
        bestRow[start] = row
      }
    }
  }

  const spans: number[] = []
  while (spans.length < cards.length) spans.push(...bestRow[spans.length])
  return spans
}

export const graphiteSurface =
  "min-w-0 overflow-hidden rounded-[1.6rem] border border-white/[0.055] bg-[#202020] bg-[radial-gradient(ellipse_at_43%_-18%,#282828_0%,#242424_38%,#202020_86%)] shadow-[inset_0_1px_2px_#ffffff08,inset_0_-2px_6px_#00000014,0_4px_12px_-9px_#0007]"

export function GraphiteCardContent({
  card,
  composition,
}: {
  card: GraphiteGalleryCard
  composition: "object" | "panorama"
}): ReactElement {
  return (
    <>
      <div
        className={cn(
          "flex flex-1 items-center justify-center",
          "px-3 py-2",
          composition === "panorama" && "@md/tile:order-2"
        )}
      >
        <div
          className={cn(
            "h-28 w-full",
            composition === "panorama" && "@md/tile:h-36"
          )}
        >
          {card.artwork}
        </div>
      </div>
      <div
        className={cn(
          "hidden px-5 pb-5 group-data-[details=true]/collection:block",
          composition === "panorama" &&
            "@md/tile:order-1 @md/tile:px-6 @md/tile:pt-5 @md/tile:pb-0"
        )}
      >
        <h2
          className={cn(
            "text-xs/4 font-medium tracking-tight text-neutral-50",
            composition === "panorama" && "@md/tile:text-sm/[18px]"
          )}
        >
          {card.name}
        </h2>
        <p className="mt-1 max-w-[44ch] text-[11px]/4 text-neutral-400">
          {card.description}
        </p>
      </div>
    </>
  )
}

"use client"

// Star variation of Like Burst by DesignBookmark (https://designbookmark.com/motion/like-burst).
import { useEffect, useRef, useState, type ReactElement } from "react"
import { Star } from "lucide-react"
import { motion } from "motion/react"
import { Button } from "../../../components/ui/button"
import { useVisibleMediaMotion } from "../../../lib/collection-media"

const sparks = [
  "#ffd23f",
  "#ff9f0a",
  "#ff586f",
  "#ff73d9",
  "#bd91ff",
  "#3ec9ff",
  "#43d98c",
  "#ffcf55",
]

function StarBurst({ rate }: { rate: number }): ReactElement {
  return (
    <span className="pointer-events-none absolute top-1/2 left-1/2">
      {sparks.map((color, index) => {
        const angle = (index * Math.PI) / 4 + 0.2
        const x = Math.cos(angle)
        const y = Math.sin(angle)
        const radius = index % 2 ? 38 : 32
        return (
          <motion.span
            key={color}
            className="absolute -top-[3px] -left-[3px] size-1.5 rounded-full"
            style={{ backgroundColor: color }}
            initial={{ x: x * 10, y: y * 10, opacity: 1, scale: 1 }}
            animate={{ x: x * radius, y: y * radius, opacity: 0, scale: 0.3 }}
            transition={{
              duration: 0.55 / rate,
              ease: [0.33, 1, 0.68, 1],
              opacity: { duration: 0.55 / rate, ease: "easeIn" },
              scale: { duration: 0.55 / rate, ease: "linear" },
            }}
          />
        )
      })}
    </span>
  )
}

export function GitHubStar({
  width = 240,
  speed = 1,
  demo = false,
  count = 1284,
  onStarChange,
}: {
  width?: number
  speed?: number
  demo?: boolean
  count?: number
  onStarChange?: (starred: boolean) => void
}): ReactElement {
  const ref = useRef<HTMLDivElement>(null)
  const playing = useVisibleMediaMotion(ref)
  const [starred, setStarred] = useState(false)
  const rate = Math.max(0.5, Math.min(2, speed))
  const base = Math.max(0, Math.round(count))
  const total = (base + Number(starred)).toLocaleString("en-US")

  useEffect(() => {
    if (!demo || !playing) return
    const timer = window.setTimeout(
      () => setStarred(!starred),
      (starred ? 2200 : 1600) / rate
    )
    return () => window.clearTimeout(timer)
  }, [demo, playing, rate, starred])

  const content = (
    <>
      <span
        className="relative grid size-[10cqw] place-items-center"
        aria-hidden
      >
        {starred && playing && <StarBurst rate={rate} />}
        <motion.span
          key={String(starred)}
          initial={
            playing
              ? {
                  scaleY: starred ? 0.6 : 0.85,
                  scaleX: starred ? 0.84 : 0.97,
                  color: starred ? "#dedede" : "#ffce46",
                  fillOpacity: starred ? 0 : 1,
                }
              : false
          }
          className="size-full"
          animate={{
            scaleY: 1,
            scaleX: 1,
            color: starred ? "#ffce46" : "#dedede",
            fillOpacity: starred ? 1 : 0,
          }}
          transition={
            playing
              ? {
                  type: "spring",
                  stiffness: 520 * rate ** 2,
                  damping: 13 * rate,
                  velocity: (starred ? 9 : 3) * rate,
                  color: { duration: 0.13 / rate },
                  fillOpacity: { duration: 0.16 / rate },
                }
              : { duration: 0 }
          }
        >
          <Star className="size-full fill-current" strokeWidth={1.9} />
        </motion.span>
      </span>
      <span aria-hidden>Star on GitHub</span>
      <span
        aria-hidden
        className="grid h-[1.7em] overflow-hidden rounded-full bg-white/10 px-[.62em] text-[.83em] leading-[1.7em] font-medium tracking-normal tabular-nums"
      >
        <motion.span
          initial={false}
          className="flex h-[3.4em] flex-col"
          animate={{ y: starred ? "-50%" : "0%" }}
          transition={
            playing
              ? {
                  type: "spring",
                  stiffness: 260 * rate ** 2,
                  damping: 20 * rate,
                }
              : { duration: 0 }
          }
        >
          <span>{base.toLocaleString("en-US")}</span>
          <span>{(base + 1).toLocaleString("en-US")}</span>
        </motion.span>
      </span>
    </>
  )

  const style =
    "inline-flex h-[23cqw] min-h-11 w-full items-center justify-center gap-[4cqw] rounded-full border-0 bg-[#262626] p-0 text-[6.35cqw] font-semibold tracking-[-.025em] whitespace-nowrap text-white shadow-[inset_0_1px_0_#ffffff14,0_2px_4px_#0002]"

  return (
    <div ref={ref} className="@container max-w-full" style={{ width }}>
      {demo ? (
        <span className={style}>{content}</span>
      ) : (
        <Button
          type="button"
          aria-label={`Star on GitHub, ${total} stars`}
          aria-pressed={starred}
          className={`${style} transition-[background-color,scale] hover:bg-[#303030] aria-pressed:bg-[#262626] aria-pressed:hover:bg-[#303030] motion-safe:active:scale-[.97]`}
          onClick={() => {
            setStarred(!starred)
            onStarChange?.(!starred)
          }}
        >
          {content}
        </Button>
      )}
    </div>
  )
}

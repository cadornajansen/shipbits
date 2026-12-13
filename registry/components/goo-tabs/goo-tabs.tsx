"use client"

import { useEffect, useRef, useState, type ReactElement } from "react"
import { Bookmark, ChartNoAxesCombined, PanelsTopLeft } from "lucide-react"
import { animate, motion, useMotionValue, useTransform } from "motion/react"
import { Tabs, TabsList, TabsTrigger } from "../../../components/ui/tabs"
import { useVisibleMediaMotion } from "../../../lib/collection-media"

const sections = [
  { label: "Overview", icon: PanelsTopLeft },
  { label: "Activity", icon: ChartNoAxesCombined },
  { label: "Saved", icon: Bookmark },
] as const
type Section = (typeof sections)[number]["label"]

// Two independently moving ends pull a waist into the pill. At rest the
// control points line up, giving a true capsule with no blur on its rim.
function capsule(head: number, tail: number): string {
  const left = Math.min(head, tail) + 22
  const right = Math.max(head, tail) + 88
  const mid = (left + right) / 2
  const waist = 15 * (1 - Math.exp(-Math.abs(head - tail) / 48))
  const reach = (right - left) * 0.26
  return [
    `M ${left} 0`,
    `C ${left + reach} 0 ${mid - reach} ${waist} ${mid} ${waist}`,
    `S ${right - reach} 0 ${right} 0`,
    `A 22 22 0 0 1 ${right} 44`,
    `C ${right - reach} 44 ${mid + reach} ${44 - waist} ${mid} ${44 - waist}`,
    `S ${left + reach} 44 ${left} 44`,
    `A 22 22 0 0 1 ${left} 0 Z`,
  ].join(" ")
}

function Indicator({
  index,
  rate,
  stretch,
}: {
  index: number
  rate: number
  stretch: number
}): ReactElement {
  const head = useMotionValue(index * 110)
  const tail = useMotionValue(index * 110)
  const path = useTransform(() => capsule(head.get(), tail.get()))

  useEffect(() => {
    const target = index * 110
    if (!rate) {
      head.jump(target)
      tail.jump(target)
      return
    }
    const pull = Math.max(0, Math.min(1, stretch / 100))
    const lead = animate(head, target, {
      type: "spring",
      stiffness: 650 * rate ** 2,
      damping: 48 * rate,
    })
    const follow = animate(tail, target, {
      type: "spring",
      stiffness: (650 - 350 * pull) * rate ** 2,
      damping: (48 - 17 * pull) * rate,
      delay: (0.17 * pull) / rate,
    })
    return () => {
      lead.stop()
      follow.stop()
    }
  }, [head, tail, index, rate, stretch])

  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute top-[1.2cqw] left-[1.2cqw] w-[97.6cqw] overflow-visible"
      viewBox="0 0 330 44"
    >
      <motion.path d={path} fill="#fafafa" />
    </svg>
  )
}

const track =
  "relative isolate flex h-[15.4cqw] w-full items-center rounded-full bg-[#282828] p-[1.2cqw] shadow-[inset_0_1px_1px_#ffffff0d,0_3px_10px_#0002]"
const segment =
  "relative flex h-full min-w-0 flex-1 items-center justify-center gap-[1.6cqw] rounded-full border-0 bg-transparent! p-0 text-[3.9cqw] font-medium tracking-[-.02em] text-white! mix-blend-difference shadow-none!"

export function GooTabs({
  width = 338,
  speed = 1,
  demo = false,
  stretch = 60,
  onValueChange,
}: {
  width?: number
  speed?: number
  demo?: boolean
  stretch?: number
  onValueChange?: (value: Section) => void
}): ReactElement {
  const ref = useRef<HTMLDivElement>(null)
  const playing = useVisibleMediaMotion(ref)
  const rate = playing ? Math.max(0.5, Math.min(2, speed)) : 0
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (!demo || !rate) return
    const timer = window.setInterval(
      () => setIndex((i) => (i + 1) % sections.length),
      1650 / rate
    )
    return () => window.clearInterval(timer)
  }, [demo, rate])

  const indicator = <Indicator index={index} rate={rate} stretch={stretch} />
  const choices = sections.map(({ label, icon: Icon }, i) => {
    const content = (
      <motion.span
        className="flex items-center gap-[1.6cqw]"
        initial={false}
        animate={{ opacity: i === index ? 1 : 0.72 }}
        transition={{ duration: rate ? 0.18 / rate : 0 }}
      >
        <Icon aria-hidden className="size-[4.6cqw]" strokeWidth={1.9} />
        {label}
      </motion.span>
    )
    return demo ? (
      <span className={segment} key={label}>
        {content}
      </span>
    ) : (
      <TabsTrigger
        key={label}
        value={label}
        className={`${segment} transition-transform focus-visible:ring-white/80 motion-safe:active:scale-95 motion-reduce:transition-none`}
      >
        {content}
      </TabsTrigger>
    )
  })

  return (
    <div ref={ref} className="@container max-w-full" style={{ width }}>
      {demo ? (
        <div className={track} aria-hidden>
          {indicator}
          {choices}
        </div>
      ) : (
        <Tabs
          value={sections[index].label}
          onValueChange={(value) => {
            const next = sections.findIndex(({ label }) => label === value)
            if (next < 0) return
            setIndex(next)
            onValueChange?.(sections[next].label)
          }}
        >
          <TabsList
            activateOnFocus
            aria-label="Workspace"
            className={`${track} group-data-horizontal/tabs:h-[15.4cqw]`}
          >
            {indicator}
            {choices}
          </TabsList>
        </Tabs>
      )}
    </div>
  )
}

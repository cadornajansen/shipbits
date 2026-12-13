"use client"

import { useEffect, useId, useRef, useState, type ReactElement } from "react"
import { Check, LoaderCircle } from "lucide-react"
import { animate, motion, useMotionValue, useTransform } from "motion/react"
import { Button } from "../../../components/ui/button"
import { useVisibleMediaMotion } from "../../../lib/collection-media"

// Work in tenths of a GB so each segment and its readout agree exactly.
const capacity = 1280
const categories = [
  {
    name: "Photos",
    color: "#3bc7fc",
    used: 314,
    free: 31,
    title: "Lisbon trip",
    detail: "412 photos",
  },
  {
    name: "Apps",
    color: "#cc9aff",
    used: 226,
    free: 38,
    title: "Unused apps",
    detail: "8 apps",
  },
  {
    name: "Video",
    color: "#d0d0d0",
    used: 202,
    free: 42,
    title: "Screen clips",
    detail: "16 videos",
  },
]

type MeterState = {
  open: number | null
  busy: boolean
  cleared: number[]
}
const initial: MeterState = { open: null, busy: false, cleared: [] }

type StorageMeterProps = {
  width?: number
  speed?: number
  demo?: boolean
}

function Wheel({
  value,
  duration,
}: {
  value: number
  duration: number
}): ReactElement {
  const position = useMotionValue(value)
  // A second zero below the nine keeps the reel seamless through each turn.
  const y = useTransform(position, (n) => `${(-(n % 10) * 100) / 11}%`)
  useEffect(() => {
    if (!duration) return position.jump(value)
    // Skip whole turns so the tenths reel never races through dozens of digits.
    const distance = (value - position.get()) % 10
    position.jump(value - distance)
    const animation = animate(position, value, {
      duration,
      ease: [0.24, 0.72, 0.2, 1],
    })
    return () => animation.stop()
  }, [duration, position, value])

  return (
    <span className="h-[1.16em] overflow-hidden">
      <motion.span style={{ y }} className="block whitespace-pre">
        {"0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n0"}
      </motion.span>
    </span>
  )
}

function Amount({
  value,
  duration,
}: {
  value: number
  duration: number
}): ReactElement {
  return (
    <>
      <span className="sr-only">{(value / 10).toFixed(1)}</span>
      <span aria-hidden className="inline-flex leading-[1.16] tabular-nums">
        <Wheel value={Math.floor(value / 100)} duration={duration * 0.8} />
        <Wheel value={Math.floor(value / 10)} duration={duration * 0.9} />
        .
        <Wheel value={value} duration={duration} />
      </span>
    </>
  )
}

function nextStep({ open, busy, cleared }: MeterState): MeterState {
  if (open === null)
    return cleared.length === categories.length
      ? initial
      : { open: cleared.length, busy: false, cleared }
  if (busy) return { open, busy: false, cleared: [...cleared, open] }
  if (cleared.includes(open)) return { open: null, busy: false, cleared }
  return { open, busy: true, cleared }
}

const rowStyle =
  "flex h-11 w-full items-center justify-start gap-2.5 rounded-2xl px-3 text-sm font-medium"
const actionStyle =
  "inline-flex h-9 w-[108px] shrink-0 items-center justify-center gap-1 rounded-full px-1 text-[13px] font-semibold"

export function StorageMeter({
  width = 300,
  speed = 1,
  demo = false,
}: StorageMeterProps): ReactElement {
  const root = useRef<HTMLDivElement>(null)
  const playing = useVisibleMediaMotion(root)
  const id = useId()
  const [state, setState] = useState(initial)
  const [hovered, setHovered] = useState<number | null>(null)
  const { open, busy, cleared } = state
  const active = hovered ?? open
  const rate = Math.min(2, Math.max(0.5, speed))
  const duration = playing ? 0.78 / rate : 0
  const used = categories.map(
    (entry, i) => entry.used - (cleared.includes(i) ? entry.free : 0)
  )
  const total = used.reduce((sum, size) => sum + size, 0)

  useEffect(() => {
    if (demo ? !playing : !busy) return
    const delay = busy
      ? 850
      : open === null
        ? 800
        : cleared.includes(open)
          ? 1450
          : 1100
    const timer = window.setTimeout(() => setState(nextStep), delay / rate)
    return () => window.clearTimeout(timer)
  }, [busy, cleared, open, demo, playing, rate])

  return (
    <motion.div
      ref={root}
      initial={false}
      aria-hidden={demo}
      className="max-w-full rounded-[26px] bg-[#252525] p-2 text-sm font-medium text-white"
      style={{ width }}
      animate={{
        scaleX: !playing
          ? 1
          : open === null
            ? [1, 1.014, 0.997, 1]
            : [1, 0.981, 1.006, 1],
      }}
      transition={{ duration: 0.48 / rate, ease: "easeOut" }}
    >
      <div className="p-3">
        <div className="leading-4 text-[#a1a1a1]">Storage</div>
        <div className="mt-1 flex h-10 items-center gap-1">
          <span className="inline-flex text-[34px] font-semibold tracking-[-0.04em]">
            <Amount value={total} duration={duration} />
          </span>
          <span className="text-[17px] font-semibold">GB</span>
          <span className="mt-1 ml-1 text-[#a1a1a1]">
            of {capacity / 10} GB
          </span>
        </div>
        <div
          role="meter"
          aria-label="Storage used"
          aria-valuenow={total / 10}
          aria-valuemin={0}
          aria-valuemax={capacity / 10}
          aria-valuetext={`${(total / 10).toFixed(1)} GB of ${capacity / 10} GB`}
          className="mt-4 flex h-3.5 overflow-hidden rounded-full bg-[#393939]"
        >
          {categories.map(({ name, color }, i) => (
            <motion.span
              key={name}
              initial={false}
              className="pr-[3px]"
              animate={{
                width: `${(used[i] * 100) / capacity}%`,
                opacity: active === null || active === i ? 1 : 0.35,
              }}
              transition={{
                duration: duration * 0.8,
                ease: [0.24, 0.72, 0.2, 1],
                opacity: { duration: playing ? 0.15 : 0 },
              }}
            >
              <span
                className="block size-full rounded-full"
                style={{ backgroundColor: color }}
              />
            </motion.span>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-0.5">
        {categories.map(({ name, color, free, title, detail }, i) => {
          const expanded = i === open
          const done = cleared.includes(i)
          const pending = busy && expanded
          const size = `${(free / 10).toFixed(1)} GB`
          const label = (
            <>
              <span
                className="size-2.5 rounded-full"
                style={{ backgroundColor: color }}
              />
              {name}
              <span className="ml-auto inline-flex items-center gap-1 text-[#a1a1a1]">
                <Amount value={used[i]} duration={duration} /> GB
              </span>
            </>
          )
          const action = (
            <motion.span
              key={done ? "done" : pending ? "busy" : "idle"}
              className="inline-flex items-center gap-1"
              initial={playing ? { opacity: 0, scale: 0.8 } : false}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                type: "spring",
                duration: 0.38 / rate,
                bounce: 0.28,
              }}
            >
              {done ? (
                <>
                  <Check aria-hidden className="size-3" strokeWidth={3} />
                  {size} back
                </>
              ) : pending ? (
                <LoaderCircle
                  aria-hidden
                  className={playing ? "size-4 animate-spin" : "size-4"}
                />
              ) : (
                `Free ${size}`
              )}
            </motion.span>
          )
          const actionClass =
            actionStyle +
            (done
              ? " bg-[#34d17c] text-black hover:bg-[#34d17c]"
              : " bg-[#4d4d4d] text-white hover:bg-[#595959]")
          return (
            <div
              key={name}
              onPointerEnter={(event) => {
                if (!demo && event.pointerType === "mouse") setHovered(i)
              }}
              onPointerLeave={() => setHovered(null)}
              className="rounded-[18px] focus-within:bg-[#303030] data-[active=true]:bg-[#303030] motion-safe:transition-colors"
              data-active={expanded || hovered === i}
            >
              {demo ? (
                <span className={rowStyle}>{label}</span>
              ) : (
                <Button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={`${id}-details-${i}`}
                  aria-disabled={busy}
                  className={
                    rowStyle +
                    " bg-transparent text-white/85 shadow-none hover:bg-transparent hover:text-white aria-expanded:bg-transparent aria-expanded:text-white"
                  }
                  onClick={() => {
                    if (!busy) setState({ ...state, open: expanded ? null : i })
                  }}
                >
                  {label}
                </Button>
              )}
              <motion.div
                id={`${id}-details-${i}`}
                initial={false}
                inert={!expanded}
                className="overflow-hidden"
                animate={{
                  height: expanded ? 50 : 0,
                  opacity: expanded ? 1 : 0,
                }}
                transition={
                  playing
                    ? {
                        type: "spring",
                        duration: 0.59 / rate,
                        bounce: 0.28,
                        opacity: { duration: 0.18 / rate },
                      }
                    : { duration: 0 }
                }
              >
                <div className="flex items-center justify-between gap-1 pt-1 pr-2 pl-8">
                  <span className="min-w-0 text-[13px] leading-[18px] font-normal">
                    <span className="block truncate">{title}</span>
                    <span className="block truncate text-xs text-[#a1a1a1]">
                      {detail}
                    </span>
                  </span>
                  {demo ? (
                    <span className={actionClass}>{action}</span>
                  ) : (
                    <Button
                      type="button"
                      aria-disabled={busy || done}
                      aria-busy={pending}
                      aria-label={pending ? `Freeing ${size}` : undefined}
                      className={actionClass + " shadow-none"}
                      onClick={() => {
                        if (!busy && !done) setState({ ...state, busy: true })
                      }}
                    >
                      {action}
                    </Button>
                  )}
                </div>
              </motion.div>
            </div>
          )
        })}
      </div>
      {!demo && (
        <span role="status" className="sr-only">
          {cleared.length ? `${(total / 10).toFixed(1)} GB used` : ""}
        </span>
      )}
    </motion.div>
  )
}

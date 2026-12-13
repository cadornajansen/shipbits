"use client"

import { useEffect, useRef, useState, type ReactElement } from "react"
import {
  animate,
  motion,
  useMotionValue,
  useTransform,
  type MotionValue,
} from "motion/react"
import { Slider } from "../../../components/ui/slider"
import { useVisibleMediaMotion } from "../../../lib/collection-media"

const pitch = 12.5
const limit = (n: number) => Math.min(99, Math.max(1, n))

// Only draw the ticks inside the viewport, tapering toward each edge.
function tickPath(value: number): string {
  let path = ""
  const first = Math.max(1, Math.ceil(value - 14))
  const last = Math.min(99, Math.floor(value + 14))
  for (let i = first; i <= last; i++) {
    const offset = i - value
    path += `M${175 + pitch * offset} 122v-${40 - Math.abs(offset) * 2.5}`
  }
  return path
}

function Readout({
  position,
}: {
  position: MotionValue<number>
}): ReactElement {
  // A second zero on the units reel makes the 09 → 10 rollover seamless.
  const ones = useTransform(position, (n) => `${-(n % 10) * 100}%`)
  const tens = useTransform(
    position,
    (n) => `${-100 * (Math.floor(n / 10) + Math.max(0, (n % 10) - 9))}%`
  )
  return (
    <span className="flex h-[7.3cqw] overflow-hidden [mask-image:linear-gradient(transparent,black_24%,black_76%,transparent)] text-[5cqw] leading-[7.3cqw] font-bold tracking-tight tabular-nums">
      {[tens, ones].map((y, i) => (
        <motion.span key={i} style={{ y }} className="flex h-full flex-col">
          {(i ? "01234567890" : "0123456789").split("").map((digit, j) => (
            <span key={j} className="h-full shrink-0">
              {digit}
            </span>
          ))}
        </motion.span>
      ))}
    </span>
  )
}

export function RollingRuler({
  width = 340,
  speed = 1,
  demo = false,
  light = false,
  defaultValue = 1,
  onValueChange,
}: {
  width?: number
  speed?: number
  demo?: boolean
  light?: boolean
  defaultValue?: number
  onValueChange?: (value: number) => void
}): ReactElement {
  const root = useRef<HTMLDivElement>(null)
  const playing = useVisibleMediaMotion(root)
  const rate = Math.min(2, Math.max(0.5, speed))
  const [value, setValue] = useState(() => limit(Math.round(defaultValue)))
  const position = useMotionValue(value)
  const ticks = useTransform(position, tickPath)
  const drag = useRef<{
    id: number
    x: number
    start: number
    tick: number
    moved: boolean
  } | null>(null)
  const wheelTarget = useRef(value)

  function select(next: number): void {
    const index = limit(Math.round(next))
    wheelTarget.current = index
    if (index !== value) {
      setValue(index)
      onValueChange?.(index)
    }
  }

  useEffect(() => {
    if (!playing) {
      position.set(value)
      return
    }
    if (drag.current) return
    const animation = demo
      ? animate(position, [1, 1, 18, 18, 32, 32, 1], {
          duration: 6 / rate,
          times: [0, 0.12, 0.32, 0.45, 0.63, 0.73, 1],
          ease: [0.4, 0, 0.16, 1],
          repeat: Infinity,
        })
      : animate(position, value, {
          type: "spring",
          duration: 0.36 / rate,
          bounce: 0,
        })
    return () => animation.stop()
  }, [demo, playing, position, rate, value])

  useEffect(() => {
    const node = root.current
    if (!node || demo) return
    const scroll = (event: WheelEvent) => {
      if (drag.current || event.ctrlKey) return
      const delta =
        Math.abs(event.deltaX) > Math.abs(event.deltaY)
          ? event.deltaX
          : event.deltaY
      const next = limit(
        wheelTarget.current + delta / (event.deltaMode ? 1 : 22)
      )
      if (wheelTarget.current === next) return
      event.preventDefault()
      const changed = Math.round(next) !== Math.round(wheelTarget.current)
      wheelTarget.current = next
      if (changed) {
        setValue(Math.round(next))
        onValueChange?.(Math.round(next))
      }
    }
    node.addEventListener("wheel", scroll, { passive: false })
    return () => node.removeEventListener("wheel", scroll)
  }, [demo, onValueChange])

  return (
    <div
      ref={root}
      style={{ width }}
      aria-hidden={demo || undefined}
      className={`@container relative aspect-350/180 max-w-full select-none ${light ? "text-black" : "text-white"}`}
    >
      <svg
        aria-hidden
        viewBox="0 0 350 180"
        className="pointer-events-none absolute inset-0 size-full [mask-image:linear-gradient(to_right,transparent,black_25%,black_75%,transparent)] opacity-20"
      >
        <motion.path
          d={ticks}
          fill="none"
          stroke="currentColor"
          strokeWidth="4.4"
          strokeLinecap="round"
        />
      </svg>
      {!demo && (
        <Slider
          min={1}
          max={99}
          value={[value]}
          thumbLabel="Ruler value"
          className="absolute inset-0 cursor-grab touch-none rounded-xl active:cursor-grabbing has-focus-visible:ring-2 has-focus-visible:ring-current/60 [&_[data-slot=slider-range]]:bg-transparent [&_[data-slot=slider-thumb]]:start-1/2! [&_[data-slot=slider-thumb]]:border-0 [&_[data-slot=slider-thumb]]:bg-transparent [&_[data-slot=slider-thumb]]:ring-0! [&_[data-slot=slider-track]]:bg-transparent [&>div]:h-full"
          onValueChange={(next, details) => {
            if (details.reason !== "drag" && details.reason !== "track-press")
              select(Array.isArray(next) ? next[0] : next)
          }}
          onPointerDownCapture={(event) => {
            if (!event.isPrimary || event.button !== 0) return
            // The scale slides under a stationary thumb, reversing the usual track drag.
            event.stopPropagation()
            const node = event.currentTarget
            node.querySelector("input")?.focus({ preventScroll: true })
            node.setPointerCapture(event.pointerId)
            position.stop()
            drag.current = {
              id: event.pointerId,
              x: event.clientX,
              start: position.get(),
              tick: (node.getBoundingClientRect().width * pitch) / 350,
              moved: false,
            }
          }}
          onPointerMove={(event) => {
            const pull = drag.current
            if (pull?.id !== event.pointerId) return
            const dx = pull.x - event.clientX
            if (!pull.moved && Math.abs(dx) < 3) return
            pull.moved = true
            const next = limit(pull.start + dx / pull.tick)
            position.set(next)
            select(next)
          }}
          onPointerUp={(event) => {
            const pull = drag.current
            if (pull?.id !== event.pointerId) return
            drag.current = null
            const box = event.currentTarget.getBoundingClientRect()
            const next = pull.moved
              ? position.get()
              : pull.start +
                (event.clientX - box.left - box.width / 2) / pull.tick
            select(next)
            if (limit(Math.round(next)) === value)
              animate(position, value, { duration: playing ? 0.19 / rate : 0 })
          }}
          onLostPointerCapture={() => {
            if (!drag.current) return
            drag.current = null
            position.set(value)
          }}
        />
      )}
      {/* A shared silhouette keeps the readout and stem aligned at fractional zoom. */}
      <svg
        aria-hidden
        viewBox="0 0 350 180"
        className="pointer-events-none absolute inset-0 size-full overflow-visible fill-current drop-shadow-[6px_10px_7px_#0003]"
      >
        <path d="M161.5 10H188.5a21.5 21.5 0 0 1 0 43H185Q178 53 178 60V166a3 3 0 0 1-6 0V60Q172 53 165 53H161.5a21.5 21.5 0 0 1 0-43Z" />
      </svg>
      <span
        aria-hidden
        className={`pointer-events-none absolute inset-x-0 top-0 flex h-[35%] items-center justify-center ${light ? "text-white" : "text-black"}`}
      >
        <Readout position={position} />
      </span>
    </div>
  )
}

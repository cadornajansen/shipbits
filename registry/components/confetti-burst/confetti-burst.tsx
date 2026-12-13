"use client"

import { useEffect, useRef, useState, type ReactElement } from "react"
import { AnimatePresence, motion } from "motion/react"
import { Check, PartyPopper } from "lucide-react"
import { Button } from "../../../components/ui/button"
import { useVisibleMediaMotion } from "../../../lib/collection-media"

const inks = ["#ff7740", "#ffad28", "#984aff", "#cb6dff", "#ff5642", "#ffcd52"]

function celebrate(
  canvas: HTMLCanvasElement,
  count: number,
  spread: number,
  rate: number
): () => void {
  const ctx = canvas.getContext("2d")
  if (!ctx) return () => {}
  const resolution = Math.min(window.devicePixelRatio || 1, 2)
  canvas.width = canvas.height = 500 * resolution
  ctx.scale(resolution, resolution)
  const pieces = Array.from({ length: count }, (_, i) => {
    const angle = ((i + Math.random()) * 2 * Math.PI) / count
    const distance = (78 + 133 * Math.sqrt(Math.random())) * spread
    return {
      x: Math.cos(angle) * distance,
      y: Math.sin(angle) * distance - 16,
      size: 3.8 + Math.random() * 4.5,
      flutter: angle * 2 + Math.random(),
      spin: 4 + Math.random() * 9,
      drag: 6 + Math.random() * 10,
      fall: 17 + Math.random() * 25,
      shape: Math.floor(Math.random() * 4),
      color: inks[Math.floor(Math.random() * inks.length)],
    }
  })
  let frame = 0
  const start = performance.now()
  function paint(now: number): void {
    if (!ctx) return
    const t = Math.max(0, ((now - start) * rate) / 1000)
    ctx.clearRect(0, 0, 500, 500)
    if (t >= 3.6) return
    for (const p of pieces) {
      // Fast launch, exponential air resistance, then a slow tumbling fall.
      const travel = 1 - Math.exp(-p.drag * t)
      const spin = p.flutter + t * p.spin
      const x = 250 + p.x * travel + Math.sin(spin * 0.55) * 11 * travel
      const y = 250 + p.y * travel + p.fall * t * (1 + t * 0.31)
      const face = Math.cos(spin)
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(spin * 0.67)
      ctx.scale(p.size, p.size * face)
      ctx.globalAlpha =
        Math.min(1, (3.6 - t) / 0.85) * (0.72 + 0.28 * Math.abs(face))
      ctx.fillStyle = p.color
      if (p.shape === 0) ctx.fillRect(-0.48, -0.48, 0.96, 0.96)
      else if (p.shape === 1) ctx.fillRect(-0.75, -0.22, 1.5, 0.44)
      else {
        ctx.beginPath()
        if (p.shape === 2) ctx.arc(0, 0, 0.53, 0, 2 * Math.PI)
        else {
          ctx.moveTo(0, -0.62)
          ctx.lineTo(0.62, 0.45)
          ctx.lineTo(-0.62, 0.45)
        }
        ctx.fill()
      }
      ctx.restore()
    }
    frame = requestAnimationFrame(paint)
  }
  frame = requestAnimationFrame(paint)
  return () => {
    cancelAnimationFrame(frame)
    ctx.clearRect(0, 0, 500, 500)
  }
}

export function ConfettiBurst({
  width = 330,
  speed = 1,
  demo = false,
  particles = 96,
  spread = 100,
  onComplete,
}: {
  width?: number
  speed?: number
  demo?: boolean
  particles?: number
  spread?: number
  onComplete?: () => void
}): ReactElement {
  const root = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const playing = useVisibleMediaMotion(root)
  const rate = Math.min(2, Math.max(0.5, speed))
  const [complete, setComplete] = useState(false)

  useEffect(() => {
    if (!playing || !(demo || complete)) return
    const timer = setTimeout(
      () => setComplete(!complete),
      (complete ? 3850 : 1400) / rate
    )
    return () => clearTimeout(timer)
  }, [complete, demo, playing, rate])

  useEffect(() => {
    if (!complete || !playing || !canvas.current) return
    const surface = canvas.current
    let stop: (() => void) | undefined
    const timer = setTimeout(() => {
      stop = celebrate(
        surface,
        Math.min(240, Math.max(0, particles)),
        Math.min(1.3, Math.max(0.3, spread / 100)),
        rate
      )
    }, 185 / rate)
    return () => {
      clearTimeout(timer)
      stop?.()
    }
  }, [complete, playing, particles, spread, rate])

  const body = (
    <AnimatePresence initial={false} mode="popLayout">
      <motion.span
        key={complete ? "done" : "ready"}
        initial={
          playing ? { scale: 0.8, opacity: 0, filter: "blur(4px)" } : false
        }
        animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
        exit={{
          scale: 0.86,
          opacity: 0,
          filter: playing ? "blur(3px)" : "none",
        }}
        transition={{
          duration: playing ? 0.26 / rate : 0,
          ease: [0.18, 0.91, 0.22, 1.22],
        }}
        className="inline-flex items-center justify-center gap-2.5"
      >
        {complete ? (
          <>
            <motion.span
              className="grid size-16 place-items-center rounded-full bg-[#21c66f] text-white shadow-[inset_0_2px_3px_#ffffff40,inset_0_-3px_5px_#00884440,0_8px_26px_#0003]"
              initial={playing ? { rotateY: -82, scale: 0.7 } : false}
              animate={{ rotateY: 0, scale: 1 }}
              transition={{
                duration: playing ? 0.36 / rate : 0,
                ease: [0.2, 0.91, 0.27, 1.25],
              }}
            >
              <Check className="size-9!" strokeWidth={4} />
            </motion.span>
            <motion.span
              className="absolute top-[calc(100%+16px)] left-1/2 -translate-x-1/2 text-xl font-semibold tracking-[-.045em] text-white"
              initial={playing ? { opacity: 0, y: 6 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: playing ? 0.24 / rate : 0,
                delay: playing ? 0.12 / rate : 0,
              }}
            >
              Lesson complete!
            </motion.span>
          </>
        ) : (
          <span className="inline-flex h-12 items-center gap-2.5 rounded-full bg-linear-to-b from-[#ff8840] to-[#f45e19] px-6 font-semibold tracking-tight text-white shadow-[inset_0_1px_2px_#fff7,inset_0_-2px_2px_#9d38065c,0_4px_10px_#0003]">
            <PartyPopper className="size-[18px]!" /> Finish lesson
          </span>
        )}
      </motion.span>
    </AnimatePresence>
  )

  return (
    <div
      ref={root}
      style={{ width }}
      className="@container relative grid aspect-[5/3] max-w-full place-items-center"
    >
      <canvas
        aria-hidden
        ref={canvas}
        className="pointer-events-none absolute top-1/2 left-1/2 size-[140cqw] -translate-1/2 [mask-image:radial-gradient(closest-side,black_78%,transparent)]"
      />
      {demo ? (
        <span className="relative grid place-items-center text-[15px] whitespace-nowrap">
          {body}
        </span>
      ) : (
        <Button
          type="button"
          variant="ghost"
          aria-label={complete ? "Lesson complete! Reset" : "Finish lesson"}
          aria-live="polite"
          onClick={() => {
            if (!complete) onComplete?.()
            setComplete(!complete)
          }}
          className="relative h-auto rounded-full p-0 text-[15px] hover:bg-transparent motion-safe:hover:scale-[1.035] motion-safe:active:scale-95 dark:hover:bg-transparent"
        >
          {body}
        </Button>
      )}
    </div>
  )
}

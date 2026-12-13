"use client"

// Adapted from Goo Morph by DesignBookmark (https://designbookmark.com/motion/goo-morph).
import { useEffect, useId, useRef, useState, type ReactElement } from "react"
import { animate, motion, useMotionValue, useTransform } from "motion/react"
import { Button } from "../../../components/ui/button"
import { useVisibleMediaMotion } from "../../../lib/collection-media"

const stages = ["Ideas", "Sketches", "Designs", "Products"]

function Melt({
  from,
  to,
  duration,
}: {
  from: string
  to: string
  duration: number
}): ReactElement {
  const id = useId()
  const progress = useMotionValue(0)
  const filter = useTransform(progress, (p) =>
    p > 0 && p < 1 ? `url(#${id})` : "none"
  )
  const incoming = useTransform(progress, (p) => p ** 0.4)
  const outgoing = useTransform(progress, (p) => (1 - p) ** 0.4)

  // Scale the blur with the type so small library tiles keep the same silhouette.
  const blur = (amount: number) =>
    `blur(${Math.min(1.5 / amount - 1.5, 16)}cqw)`
  const soften = useTransform(progress, (p) => blur(1 - p))
  const sharpen = useTransform(progress, blur)

  useEffect(() => {
    const animation = animate(progress, 1, {
      duration,
      ease: (t) => t * t * (3 - 2 * t),
    })
    return () => animation.stop()
  }, [duration, progress])

  return (
    <>
      <svg className="absolute size-0" aria-hidden>
        <defs>
          <filter id={id}>
            <feColorMatrix
              type="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 255 -140"
            />
          </filter>
        </defs>
      </svg>
      <motion.span
        className="absolute inset-0 grid place-items-center"
        style={{ filter }}
      >
        <motion.span
          className="col-start-1 row-start-1"
          style={{ opacity: outgoing, filter: soften }}
        >
          {from}
        </motion.span>
        <motion.span
          className="col-start-1 row-start-1"
          style={{ opacity: incoming, filter: sharpen }}
        >
          {to}
        </motion.span>
      </motion.span>
    </>
  )
}

export function GooMorph({
  width = 340,
  speed = 1,
  demo = false,
  words = stages,
  melt = 1050,
}: {
  width?: number
  speed?: number
  demo?: boolean
  words?: readonly string[]
  melt?: number
}): ReactElement {
  const ref = useRef<HTMLDivElement>(null)
  const playing = useVisibleMediaMotion(ref)
  const [turn, setTurn] = useState(0)
  const [melting, setMelting] = useState(false)
  const rate = Math.max(0.5, Math.min(2, speed))
  const duration = Math.max(300, Math.min(1600, melt)) / rate
  const sequence = words.length ? words : stages
  const word = sequence[turn % sequence.length]
  const next = sequence[(turn + 1) % sequence.length]

  useEffect(() => {
    if (!playing || sequence.length < 2) return
    const timer = melting
      ? window.setTimeout(() => {
          setTurn((i) => i + 1)
          setMelting(false)
        }, duration)
      : window.setTimeout(() => setMelting(true), 1600 / rate)
    return () => window.clearTimeout(timer)
  }, [duration, melting, playing, rate, sequence.length])

  const label = (
    <span
      aria-hidden
      className="relative grid h-[1.2em] w-full place-items-center text-[14cqw] leading-[1.2] font-semibold tracking-[-.045em] whitespace-nowrap text-white"
    >
      {playing && melting ? (
        <Melt from={word} to={next} duration={duration / 1000} />
      ) : (
        word
      )}
    </span>
  )

  return (
    <div ref={ref} style={{ width }} className="@container max-w-full">
      {demo ? (
        label
      ) : (
        <Button
          type="button"
          variant="ghost"
          aria-label={`${melting ? next : word}. Next word`}
          onClick={() => (playing ? setMelting(true) : setTurn((i) => i + 1))}
          className="h-auto min-h-12 w-full rounded-xl bg-transparent! p-0 shadow-none active:translate-none!"
        >
          {label}
        </Button>
      )}
    </div>
  )
}

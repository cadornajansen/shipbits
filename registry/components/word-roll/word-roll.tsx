"use client"

// Adapted from Word Roll by DesignBookmark (https://designbookmark.com/motion/word-roll).
import { useEffect, useRef, useState, type ReactElement } from "react"
import { AnimatePresence, motion } from "motion/react"
import { Button } from "../../../components/ui/button"
import { useVisibleMediaMotion } from "../../../lib/collection-media"

const audience = ["designers", "founders", "makers", "teams"]

export function WordRoll({
  width = 340,
  speed = 1,
  demo = false,
  lead = "Built for",
  words = audience,
  stagger = 28,
}: {
  width?: number
  speed?: number
  demo?: boolean
  lead?: string
  words?: readonly string[]
  stagger?: number
}): ReactElement {
  const ref = useRef<HTMLDivElement>(null)
  const playing = useVisibleMediaMotion(ref)
  const rate = Math.max(0.5, Math.min(2, speed))
  const [turn, setTurn] = useState(0)
  const sequence = words.length ? words : audience
  const word = sequence[turn % sequence.length]
  const delay = Math.max(0, Math.min(70, stagger)) / 1000 / rate

  useEffect(() => {
    if (!playing || sequence.length < 2) return
    const timer = window.setTimeout(() => setTurn((i) => i + 1), 2400 / rate)
    return () => window.clearTimeout(timer)
  }, [turn, rate, playing, sequence.length])

  const spring = playing
    ? ({
        type: "spring",
        stiffness: 420 * rate ** 2,
        damping: 26 * rate,
      } as const)
    : { duration: 0 }

  const line = (
    <motion.span
      aria-hidden
      layout={playing ? "position" : false}
      transition={{
        layout: {
          type: "spring",
          stiffness: 320 * rate ** 2,
          damping: 30 * rate,
        },
      }}
      className="flex items-center gap-[.26em] text-[9.8cqw] leading-[1.25] font-semibold tracking-[-.035em] whitespace-nowrap"
    >
      {lead && <span className="text-[#9a9a9a]">{lead}</span>}
      {/* Only the incoming word sizes this line. Clip the roll vertically, preserving lateral overhang. */}
      <span className="relative block text-white [clip-path:inset(0_-50cqw)]">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={turn} className="flex">
            {Array.from(word, (letter, index) => (
              <motion.span
                key={index}
                className="inline-block whitespace-pre"
                initial={playing ? { y: "105%", opacity: 0.1 } : false}
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  ...spring,
                  delay: playing ? 0.06 / rate + delay * index : 0,
                }}
                exit={{
                  y: "-105%",
                  opacity: 0.1,
                  transition: {
                    ...spring,
                    delay: playing ? (delay * index * 22) / 28 : 0,
                  },
                }}
              >
                {letter}
              </motion.span>
            ))}
          </motion.span>
        </AnimatePresence>
      </span>
    </motion.span>
  )

  return (
    <div
      ref={ref}
      style={{ width }}
      className="@container flex max-w-full items-center justify-center"
    >
      {demo ? (
        line
      ) : (
        <Button
          type="button"
          variant="ghost"
          aria-label={`${lead} ${word}. Next word`}
          onClick={() => setTurn((i) => i + 1)}
          className="h-auto min-h-12 w-full rounded-xl bg-transparent! p-0 shadow-none active:translate-none!"
        >
          {line}
        </Button>
      )}
    </div>
  )
}

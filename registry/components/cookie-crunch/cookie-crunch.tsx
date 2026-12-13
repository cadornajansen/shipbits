"use client"

import { useEffect, useId, useRef, useState, type ReactElement } from "react"
import { motion } from "motion/react"
import { Button } from "../../../components/ui/button"
import { useVisibleMediaMotion } from "../../../lib/collection-media"

type Choice = "accepted" | "essential"
export type CookieCrunchProps = {
  width?: number
  speed?: number
  demo?: boolean
  onChoice?: (choice: Choice) => void
}

const chips = [
  [21, 18, 4.6],
  [42, 15, 3.5],
  [49, 31, 4.3],
  [30, 34, 3.9],
  [15, 39, 3.3],
  [23, 53, 2.7],
  [39, 49, 4.7],
]

// Each cut removes the previous bite plus a new scalloped edge.
const cuts = [
  "M33 0 Q30 10 40 11 Q37 22 48 20 Q53 31 64 22 V0Z",
  "M14 0 Q10 12 21 15 Q14 27 27 30 Q20 39 34 43 Q31 54 44 52 Q42 62 52 64 H64 V0Z",
]
const origins = [
  [47, 15],
  [37, 32],
  [16, 43],
]
const crumbs = [
  [16, -22, 2],
  [-9, -29, 2.4],
  [30, -10, 1.7],
  [-22, -12, 1.3],
  [9, -16, 1.4],
  [24, 2, 2.1],
]

function Cookie({
  bites,
  pace,
}: {
  bites: number
  pace: number
}): ReactElement {
  const id = useId()
  return (
    <svg aria-hidden viewBox="0 0 64 64" className="size-full overflow-visible">
      <defs>
        <radialGradient id={id + "dough"} cx="32%" cy="24%" r="78%">
          <stop stopColor="#ffdf87" />
          <stop offset=".55" stopColor="#ffc044" />
          <stop offset="1" stopColor="#e79c0a" />
        </radialGradient>
        <radialGradient id={id + "chip"} cx="30%" cy="25%" r="76%">
          <stop stopColor="#9a6218" />
          <stop offset="1" stopColor="#502b04" />
        </radialGradient>
        <mask id={id + "bite"}>
          <circle cx="32" cy="31" r="30.5" fill="white" />
          {cuts[bites - 1] && <path d={cuts[bites - 1]} fill="black" />}
        </mask>
      </defs>
      {bites < 3 && (
        <motion.g
          key={bites}
          initial={
            bites ? { scale: 0.9, rotate: bites === 1 ? -12 : 10, y: 3 } : false
          }
          animate={{ scale: 1, rotate: 0, y: 0 }}
          transition={{ type: "spring", duration: 0.28 * pace, bounce: 0.32 }}
        >
          <rect
            width="64"
            height="64"
            y="0"
            transform="translate(0 1.8)"
            mask={`url(#${id}bite)`}
            fill="#b06c08"
          />
          <g mask={`url(#${id}bite)`}>
            <rect width="64" height="64" fill={`url(#${id}dough)`} />
            <path
              fill="#a55702"
              opacity=".27"
              d="M11 26a2 2 0 1 0 4 0a2 2 0 1 0-4 0 M31 20a1 1 0 1 0 2 0a1 1 0 1 0-2 0 M19 31a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0-3.4 0 M48 42a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0-2.6 0"
            />
            {chips.map(([x, y, r]) => (
              <g key={x}>
                <circle
                  cx={x}
                  cy={y + 0.8}
                  r={r + 0.5}
                  fill="#ffe58a"
                  opacity=".45"
                />
                <circle cx={x} cy={y} r={r} fill={`url(#${id}chip)`} />
              </g>
            ))}
          </g>
        </motion.g>
      )}
      {origins.slice(0, bites).map(([x, y], bite) => (
        <g key={bite} transform={`translate(${x} ${y})`}>
          {crumbs.map(([dx, dy, r], i) => (
            <motion.rect
              key={i}
              x={-r}
              y={-r}
              width={2 * r}
              height={2 * r}
              rx={r * 0.65}
              fill={["#ffba2d", "#ffcf61", "#855019"][i % 3]}
              initial={{ opacity: 1 }}
              animate={{
                x: [0, dx * (bite === 0 ? 1 : -1)],
                y: [0, dy, dy + 24],
                rotate: [0, i % 2 ? 170 : -220],
                opacity: [1, 1, 0],
                scale: [1, 0.95, 0.3],
              }}
              transition={{
                duration: (0.35 + i * 0.02) * pace,
                ease: "linear",
                y: { duration: 0.44 * pace, ease: ["easeOut", "easeIn"] },
              }}
            />
          ))}
        </g>
      ))}
    </svg>
  )
}

type Stage = "offer" | "first" | "second" | "crumbs" | "repeat" | Choice
// The interactive popup stops at either choice. The preview shows both paths.
const sequence: Record<Stage, { delay: number; next: Stage; bites: number }> = {
  offer: { delay: 2100, next: "first", bites: 0 },
  first: { delay: 240, next: "second", bites: 1 },
  second: { delay: 230, next: "crumbs", bites: 2 },
  crumbs: { delay: 300, next: "accepted", bites: 3 },
  accepted: { delay: 1550, next: "repeat", bites: 3 },
  repeat: { delay: 2050, next: "essential", bites: 0 },
  essential: { delay: 1500, next: "offer", bites: 0 },
}

function Confirmation({
  accepted,
  pace,
}: {
  accepted: boolean
  pace: number
}): ReactElement {
  return (
    <motion.span
      aria-hidden
      initial={{ opacity: 0, scale: 0.65 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        type: "spring",
        bounce: 0.25,
        delay: 0.3 * pace,
        duration: 0.38 * pace,
      }}
      className="absolute inline-flex items-center gap-2 text-sm font-medium whitespace-nowrap"
    >
      {accepted ? (
        <svg aria-hidden viewBox="0 0 32 32" className="size-8">
          <circle cx="16" cy="16" r="16" fill="#34d17b" />
          <motion.path
            d="m9 16 4.5 4.5 9-9"
            stroke="#09301a"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{
              delay: 0.44 * pace,
              duration: 0.23 * pace,
              ease: "easeOut",
            }}
          />
        </svg>
      ) : (
        <>
          <span className="size-6">
            <Cookie bites={0} pace={pace} />
          </span>
          Essentials only
        </>
      )}
    </motion.span>
  )
}

export function CookieCrunch({
  width = 340,
  speed = 1,
  demo = false,
  onChoice,
}: CookieCrunchProps): ReactElement {
  const root = useRef<HTMLDivElement>(null)
  const playing = useVisibleMediaMotion(root)
  const pace = playing ? 1 / Math.max(0.5, Math.min(2, speed)) : 0
  const [stage, setStage] = useState<Stage>("offer")
  const settled = stage === "essential" || stage === "accepted"
  useEffect(() => {
    if (!playing || (!demo && (stage === "offer" || settled))) return
    const { delay, next } = sequence[stage]
    const timer = window.setTimeout(() => setStage(next), delay * pace)
    return () => window.clearTimeout(timer)
  }, [demo, pace, playing, settled, stage])

  function choose(choice: Choice): void {
    if (stage !== "offer") return
    setStage(playing && choice === "accepted" ? "first" : choice)
    onChoice?.(choice)
  }

  return (
    <div
      ref={root}
      style={{ width }}
      aria-hidden={demo || undefined}
      className="@container relative grid max-w-full place-items-center text-white"
    >
      <motion.span
        layout
        style={{ borderRadius: 26 }}
        transition={
          playing
            ? {
                type: "spring",
                duration: 0.55 * pace,
                bounce: 0.16,
                delay: settled ? 0.08 * pace : 0,
              }
            : { duration: 0 }
        }
        className={`pointer-events-none col-start-1 row-start-1 bg-[#252525] ${stage === "accepted" ? "size-14" : stage === "essential" ? "h-14 w-44" : "size-full"}`}
      />
      <motion.div
        className="relative col-start-1 row-start-1 grid w-full gap-[18px] p-5 @max-[300px]:p-4"
        inert={settled}
        initial={false}
        animate={{ opacity: settled ? 0 : 1, scale: settled ? 0.85 : 1 }}
        transition={{
          duration: (settled ? 0.16 : 0.24) * pace,
          delay: settled ? 0 : 0.21 * pace,
        }}
      >
        <div className="flex items-center gap-4 @max-[300px]:gap-3">
          <span className="size-[62px] shrink-0 @max-[300px]:size-12">
            <Cookie bites={playing ? sequence[stage].bites : 0} pace={pace} />
          </span>
          <div className="grid gap-1.5">
            <span className="text-[17px] leading-[22px] font-semibold tracking-tight">
              We use cookies
            </span>
            <span className="text-sm leading-[19px] text-balance text-[#a1a1a1]">
              They keep you signed in and show us what gets used.
            </span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {(["essential", "accepted"] as const).map((choice) => {
            const accept = choice === "accepted"
            const label = accept ? "Accept" : "No thanks"
            const color = accept
              ? "bg-white text-black hover:bg-[#eee]"
              : "bg-[#393939] text-white hover:bg-[#474747]"
            const style =
              "inline-flex h-11 w-full items-center justify-center rounded-full text-sm font-semibold shadow-none " +
              color
            return demo ? (
              <span key={choice} className={style}>
                {label}
              </span>
            ) : (
              <Button
                key={choice}
                type="button"
                aria-disabled={stage !== "offer"}
                onClick={() => choose(choice)}
                className={
                  style +
                  " motion-safe:transition-[scale,background-color] motion-safe:active:scale-[.96]"
                }
              >
                {label}
              </Button>
            )
          })}
        </div>
      </motion.div>
      {settled && <Confirmation accepted={stage === "accepted"} pace={pace} />}
      {!demo && (
        <span className="sr-only" role="status">
          {stage === "accepted"
            ? "Cookies accepted"
            : stage === "essential"
              ? "Essentials only"
              : ""}
        </span>
      )}
    </div>
  )
}

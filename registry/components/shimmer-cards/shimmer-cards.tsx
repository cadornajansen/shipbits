"use client"

import {
  useEffect,
  useId,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
} from "react"
import {
  Check,
  CircleDollarSign,
  Coins,
  FileText,
  LoaderCircle,
} from "lucide-react"
import { animate, motion, useMotionValue, useTransform } from "motion/react"
import { Button } from "../../../components/ui/button"
import { useVisibleMediaMotion } from "../../../lib/collection-media"

export type ShimmerExample = "Transfer" | "Credits" | "Receipt" | "Document"

type Phase = "ready" | "waiting" | "sweeping" | "done" | "returning"

const palettes = {
  Spectrum: ["#47bcff", "#e775fb", "#ff918e", "#9f98ff", "#55cdff", "#ffc073"],
  Aurora: ["#32cf99", "#7bea87", "#dcff84", "#6eefac", "#2ce89a", "#a3ff93"],
  Ocean: ["#3796ff", "#4f7dfe", "#53d3ff", "#9bafff", "#00c5ed", "#607bff"],
  Sunset: ["#ff6d84", "#ffa956", "#ffde9f", "#ee7b86", "#fd8ab6", "#fc9452"],
  Pearl: ["#cce4ff", "#e4edfb", "#fff", "#cfcef6", "#b4d7ee", "#fcfaff"],
}

const presets = {
  Transfer: ["Spectrum", "Bottom"],
  Credits: ["Aurora", "Top"],
  Receipt: ["Ocean", "Left"],
  Document: ["Pearl", "Left"],
} as const

type BeamSettings = {
  palette?: keyof typeof palettes | "Auto"
  origin?: "Auto" | "Bottom" | "Top" | "Left" | "Right" | "Center"
  pull?: number
  glow?: number
  idleGlow?: number
  burst?: number
  blur?: number
}

// Matched cubic segments let the same wave go from a compressed lens to a
// dome, touch the rim, then relax against the four corners of the card.
function waveShapes(lean: number): string[] {
  return [
    `M10 100 C10 98 22 98 ${50 + lean} 98 C74 98 90 98 90 100 L90 112 H10 Z`,
    `M3 100 C3 71 ${31 + lean} 57 ${48 + lean} 59 C${74 + lean} 61 95 77 97 100 L97 112 H3 Z`,
    `M-2 100 C-3 48 ${20 + lean} 21 ${48 + lean} 23 C${82 + lean} 25 104 47 102 100 L102 112 H-2 Z`,
    "M-3 100 C2 16 0 -1 53 1 C94 3 104 15 103 100 L103 112 H-3 Z",
    "M-3 100 C-5 -11 -2 -4 50 -4 C105 -5 99 -7 103 100 L103 112 H-3 Z",
    "M-9 100 C-8 -12 -9 -11 50 -14 C110 -12 110 -6 109 100 L109 112 H-9 Z",
  ]
}

const rings = [0, 20, 40, 54, 69, 91].map(
  (r) =>
    `M${50 - r} 50 a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0 Z`
)
const directions = {
  Center: "",
  Bottom: "",
  Top: "translate(0 100) scale(1 -1)",
  Left: "translate(100 0) rotate(90)",
  Right: "translate(0 100) rotate(-90)",
}

function Burst({
  colors,
  origin,
  strength,
  blur,
  duration,
  lean,
  reverse,
  children,
}: {
  colors: string[]
  origin: keyof typeof directions
  strength: number
  blur: number
  duration: number
  lean: number
  reverse: boolean
  children: ReactNode
}): ReactElement {
  const id = useId()
  const progress = useMotionValue(reverse ? 0.76 : 0)
  const intensity = Math.min(1, strength * 1.26)
  const curve = useTransform(
    progress,
    [0, 0.15, 0.275, 0.395, 0.51, 0.8],
    origin === "Center" ? rings : waveShapes(lean)
  )
  const zoom = useTransform(
    progress,
    [0, 0.22, 0.43, 0.61, 0.85],
    [1, 0.987, 1.012, 0.997, 1]
  )
  const lens = useTransform(
    progress,
    [0, 0.12, 0.32, 0.44, 0.57, 0.88],
    [0, 0.33, 0.9, 1, 0.35, 0].map((value) => value * intensity)
  )
  const beam = useTransform(
    progress,
    [0, 0.08, 0.24, 0.38, 0.57, 0.85],
    [0, 0.38, 1, 0.87, 0.22, 0].map((value) => value * intensity)
  )
  useEffect(() => {
    const pulse = animate(progress, reverse ? 0 : 1, {
      duration,
      ease: "linear",
    })
    return () => pulse.stop()
  }, [duration, progress, reverse])

  return (
    <div className="absolute inset-0">
      <svg
        className="absolute inset-0 size-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id={id + "color"}>
            {colors.map((color, i) => (
              <stop
                key={color}
                offset={i / (colors.length - 1)}
                stopColor={color}
              />
            ))}
          </linearGradient>
          <clipPath id={id + "lens"} clipPathUnits="objectBoundingBox">
            <motion.path
              d={curve}
              transform={`scale(.01) ${directions[origin]}`}
            />
          </clipPath>
        </defs>
      </svg>
      {/* The same path reveals the new content and refracts it behind the crest. */}
      <div
        className="absolute inset-0 bg-[#202020]"
        style={{ clipPath: `url(#${id}lens)` }}
      >
        <motion.div
          style={{
            scale: zoom,
            transformOrigin:
              origin === "Center" ? "center" : origin.toLowerCase(),
          }}
        >
          {children}
        </motion.div>
      </div>
      <motion.div
        className="absolute inset-0"
        style={{
          opacity: lens,
          clipPath: `url(#${id}lens)`,
          backdropFilter: `blur(${blur}px) saturate(1.32)`,
          background: `radial-gradient(ellipse at 20% 10%, ${colors[1]}28,transparent 58%),radial-gradient(ellipse at 84% 22%,${colors[4]}30,transparent 51%),#ffffff05`,
        }}
      >
        {Array.from({ length: 18 }, (_, i) => (
          <i
            key={i}
            className="absolute size-[.38cqw] rounded-full bg-white/40"
            style={{
              left: ((i * 37) % 100) + "%",
              top: ((i * i * 7) % 97) + "%",
            }}
          />
        ))}
      </motion.div>
      <motion.svg
        className="absolute inset-0 size-full overflow-visible"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        style={{ opacity: beam }}
      >
        <g transform={directions[origin]} fill="none">
          <motion.path
            d={curve}
            stroke={`url(#${id}color)`}
            strokeWidth={8 + 10 * strength}
            style={{ filter: "blur(4.5px)" }}
          />
          <motion.path
            d={curve}
            stroke={`url(#${id}color)`}
            strokeWidth="6.5"
            style={{ filter: "blur(2px)" }}
          />
          <motion.path
            d={curve}
            stroke="white"
            strokeOpacity=".7"
            strokeWidth="3"
            style={{ filter: "blur(1.2px)" }}
          />
        </g>
      </motion.svg>
    </div>
  )
}

function Shimmer({
  example,
  rate,
  playing,
  sweeping,
  settings,
  reverse,
  lean,
  children,
}: {
  example: ShimmerExample
  rate: number
  playing: boolean
  sweeping: boolean
  settings: BeamSettings
  reverse: boolean
  lean: number
  children: ReactNode
}): ReactElement {
  const {
    palette = "Auto",
    origin = "Auto",
    glow = 50,
    idleGlow = 12,
    burst = 65,
    blur = 4,
  } = settings
  const [color, side] = presets[example]
  const colors = palettes[palette === "Auto" ? color : palette]
  const duration = (reverse ? 0.78 : 1.62) / rate
  const idle = idleGlow / 100
  const mask = `conic-gradient(from 25deg,transparent,${colors[0]} 23deg,${colors[1]} 44deg,transparent 72deg,transparent 107deg,${colors[2]} 130deg,transparent 163deg,${colors[3]} 197deg,${colors[4]} 221deg,transparent 256deg,${colors[5]} 310deg,transparent)`
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
    >
      {sweeping && playing && (
        <Burst
          colors={colors}
          origin={origin === "Auto" ? side : origin}
          strength={burst / 100}
          blur={blur}
          duration={duration}
          lean={lean}
          reverse={reverse}
        >
          {children}
        </Burst>
      )}
      <motion.div
        className="absolute inset-0 rounded-[inherit]"
        initial={false}
        animate={{
          opacity: sweeping ? [idle, idle, glow / 75, glow / 100, idle] : idle,
        }}
        transition={
          sweeping
            ? { duration, times: [0, 0.1, 0.39, 0.58, 1], ease: "easeInOut" }
            : { duration: 0.2 }
        }
      >
        {[true, false].map((soft) => (
          <div
            key={String(soft)}
            className="absolute inset-0 rounded-[inherit]"
            style={{ filter: soft ? "blur(3.4cqw)" : undefined }}
          >
            <div
              className="absolute inset-0 rounded-[inherit]"
              style={{
                padding: soft ? "4.6cqw" : "0.45cqw",
                mask: "linear-gradient(white 0 0) content-box,linear-gradient(white 0 0)",
                maskComposite: "exclude",
              }}
            >
              <motion.div
                className="absolute top-1/2 left-1/2 aspect-square w-[170%] -translate-1/2"
                style={{ background: mask }}
                animate={{ rotate: playing ? [0, 360] : 0 }}
                transition={
                  playing
                    ? { duration: 9 / rate, repeat: Infinity, ease: "linear" }
                    : { duration: 0 }
                }
              />
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  )
}

function Portrait(): ReactElement {
  return (
    <svg
      aria-hidden
      viewBox="0 0 48 48"
      className="size-full rounded-full bg-[#82725c]"
    >
      <path fill="#514332" d="M0 0h27v48H0z" />
      <path
        fill="#332016"
        d="M10 34C4 31 10 23 7 17Q4 2 23 2C36 -2 43 12 39 21Q43 26 38 37Z"
      />
      <path fill="#ecb085" d="M21 26L30 24L32 36L42 39V48H8V39L19 35Z" />
      <path fill="#be765b" d="M20 31L30 27L30 32L23 37L19 35Z" />
      <path
        fill="#f1bb90"
        d="M15 15Q21 15 23 7L34 16Q34 29 24 31Q15 30 15 15"
      />
      <path
        fill="none"
        stroke="#663626"
        strokeWidth="1.5"
        strokeLinecap="round"
        d="M18 18h3m6 0h3"
      />
      <path fill="#a44138" d="M21 25Q24 26 28 25Q24 30 21 25" />
      <path fill="#f1ebd7" d="M2 48Q3 37 17 35Q24 45 33 35Q45 35 48 48" />
      <path
        fill="none"
        stroke="#9b5931"
        strokeWidth="3"
        d="M11 31Q17 25 12 19C9 11 13 6 21 5M26 4Q36 8 36 15T38 30"
      />
    </svg>
  )
}

const line =
  "flex items-center gap-[3cqw] border-b border-white/[.048] last:border-0"
const panel =
  "overflow-hidden rounded-[6.4cqw] border border-white/[.055] bg-[#292929] px-[4cqw] text-[3.85cqw] font-medium"
const actionStyle =
  "flex h-[12.8cqw] w-full items-center justify-center gap-[2cqw] rounded-full border-0 bg-white p-0 text-[4cqw] font-semibold text-neutral-950 shadow-none hover:bg-[#ececec] focus-visible:ring-blue-500 active:scale-[.98]"

function Body({
  example,
  phase,
  action,
}: {
  example: ShimmerExample
  phase: Phase
  action: ReactNode
}): ReactElement {
  const success = phase === "done"
  const doneIcon = <Check className="size-[54%]" strokeWidth={3} />
  if (example === "Receipt")
    return (
      <div className="flex items-center gap-[4cqw] p-[4cqw]">
        <span
          className={`grid size-[13.7cqw] shrink-0 place-items-center rounded-full ${success ? "bg-white/10" : "bg-[#2477d4]"}`}
        >
          {success ? (
            doneIcon
          ) : (
            <CircleDollarSign className="size-[70%]" strokeWidth={1.6} />
          )}
        </span>
        <div className="grow text-[4.4cqw] font-medium tracking-[-.025em]">
          {success ? "Sent" : "Sending"} 11.054 USDC
          <div className="text-white/55">To HTjz…sUjs</div>
        </div>
        {action}
      </div>
    )
  if (example === "Document")
    return (
      <div className="flex flex-col gap-[3.8cqw] p-[5.6cqw]">
        <div className="flex items-center gap-[3.3cqw]">
          <span className="grid size-[10.5cqw] place-items-center rounded-full bg-white/10">
            <FileText className="size-[50%]" />
          </span>
          <div className="text-[3.75cqw] font-medium">
            Investor update
            <div className="text-white/50">Draft · Edited 2 min ago</div>
          </div>
        </div>
        <div className="text-[5.6cqw] font-medium tracking-tight">
          {success ? "A strong third quarter" : "Q3 at a glance"}
        </div>
        <p className="min-h-[16.5cqw] text-[3.8cqw] leading-[1.45] text-white/70">
          {success
            ? "Transfers settled faster and cost less this quarter. Volume rose 38% as we brought two new partners on board."
            : "Stablecoin volume grew 38% this quarter, driven by faster settlement on Solana and two new payout partners. Average fees fell to $0.002 per transfer."}
        </p>
        {action}
      </div>
    )

  const credit = example === "Credits"
  return (
    <div className="flex flex-col gap-[4cqw] p-[5.5cqw] pt-[8cqw]">
      <div className="flex flex-col items-center text-center font-medium">
        <span
          className={`mb-[3.5cqw] grid size-[12.6cqw] place-items-center rounded-full ${success ? "bg-[#58c900]" : "bg-white/10"}`}
        >
          {success ? (
            doneIcon
          ) : credit ? (
            <Coins className="size-[50%] text-white/70" />
          ) : (
            <Portrait />
          )}
        </span>
        {credit ? (
          <>
            <div className="text-[7.2cqw] leading-[1.2] tracking-[-.04em]">
              {success ? "Credits added" : "Add credits"}
            </div>
            <div className="text-[3.85cqw] text-white/55">
              Current balance: ${success ? "85.73" : "65.73"}
            </div>
          </>
        ) : (
          <>
            <div className="text-[3.9cqw] text-white/70">
              {success ? "Sent" : "Sending"} to Maya Chen
            </div>
            <div className="mt-[1.2cqw] text-[8cqw] leading-[1.2] tracking-[-.04em]">
              $1,250.00
            </div>
          </>
        )}
      </div>
      <div className={panel}>
        {credit
          ? [
              "Balance goes to $85.73 right away",
              "Use credits for document rewrites",
              "Credits never expire",
            ].map((text) => (
              <div key={text} className={line + " h-[11.8cqw]"}>
                <span className="grid size-[5.6cqw] place-items-center rounded-full bg-white/[.065]">
                  {doneIcon}
                </span>
                {text}
              </div>
            ))
          : [
              ["From", "Everyday ·· 4821"],
              [
                success ? "Arrived" : "Arrives",
                success ? "9:41 AM" : "In seconds",
              ],
              ["Fee", "Free"],
              ["Note", "Studio rent"],
            ].map(([key, value]) => (
              <div key={key} className={line + " h-[12cqw] justify-between"}>
                <span className="text-white/55">{key}</span>
                {value}
              </div>
            ))}
      </div>
      {action}
    </div>
  )
}

const controls = {
  Transfer: "Confirm",
  Credits: "Buy $20 tokens",
  Receipt: "Send",
  Document: "Rewrite",
}

function ShimmerCard({
  example,
  settings,
  rate,
  demo,
  playing,
}: {
  example: ShimmerExample
  settings: BeamSettings
  rate: number
  demo: boolean
  playing: boolean
}): ReactElement {
  const [phase, setPhase] = useState<Phase>("ready")
  const [lean, setLean] = useState(0)
  const receipt = example === "Receipt"
  const waiting = phase === "waiting"
  const reverse = phase === "returning"
  const sweeping = phase === "sweeping" || reverse
  const busy = waiting || sweeping
  const done = phase === "done" || phase === "sweeping"
  const origin =
    settings.origin && settings.origin !== "Auto"
      ? settings.origin
      : presets[example][1]
  const pull = (settings.pull ?? 50) / 100
  const button = done ? (receipt ? "Reset" : "Done") : controls[example]

  useEffect(() => {
    if (!playing) return
    const steps: Record<Phase, [Phase, number]> = {
      ready: ["waiting", 1100],
      waiting: ["sweeping", example === "Transfer" ? 165 : 840],
      sweeping: ["done", 1620],
      done: ["returning", 1450],
      returning: ["ready", 780],
    }
    if (!demo && !busy) return
    const [next, ms] = steps[phase]
    const timer = window.setTimeout(() => setPhase(next), ms / rate)
    return () => window.clearTimeout(timer)
  }, [playing, demo, phase, example, rate, busy])

  const action =
    waiting && example !== "Transfer" ? (
      <>
        <LoaderCircle className="size-[4.5cqw]! motion-safe:animate-spin" />
        {!receipt && (example === "Credits" ? "Processing…" : "Rewriting…")}
      </>
    ) : (
      button
    )
  const style = receipt
    ? "grid h-[10cqw] min-w-[16cqw] place-items-center rounded-full border-0 bg-white/10 p-0 text-[3.9cqw] text-white shadow-none hover:bg-white/15"
    : actionStyle
  const control = demo ? (
    <span className={style}>{action}</span>
  ) : (
    <Button
      type="button"
      className={style}
      aria-busy={busy}
      aria-label={receipt && waiting ? "Sending" : undefined}
      aria-disabled={busy}
      onClick={(event) => {
        if (busy) return
        if (!done) {
          const box = event.currentTarget.getBoundingClientRect()
          const position = event.detail
            ? (event.clientX - box.left) / box.width
            : 0.5
          setLean((position - 0.5) * 32)
        }
        if (playing) setPhase(done ? "returning" : "waiting")
        else setPhase(done ? "ready" : "done")
      }}
    >
      {action}
    </Button>
  )
  const spacer = <span className={style + " invisible"} aria-hidden />
  const horizontal = origin === "Left" || origin === "Right"
  return (
    <div
      className={`relative isolate overflow-hidden bg-[#202020] text-white shadow-[0_6px_22px_#0002,inset_0_0_0_1px_#ffffff0e] ${receipt ? "rounded-full" : "rounded-[10cqw]"}`}
    >
      <motion.div
        aria-live={demo ? "off" : "polite"}
        aria-atomic="true"
        style={{ transformOrigin: origin.toLowerCase() }}
        animate={{
          scaleX:
            waiting && playing ? 1 - pull * (horizontal ? 0.082 : 0.048) : 1,
          scaleY:
            waiting && playing ? 1 - pull * (horizontal ? 0.048 : 0.082) : 1,
          x: waiting && playing && !horizontal ? lean * pull : 0,
        }}
        transition={{
          duration: playing ? (waiting ? 0.16 : 0.32) / rate : 0,
          ease: waiting ? "easeIn" : [0.22, 1.35, 0.32, 1],
        }}
      >
        <Body example={example} phase={phase} action={spacer} />
      </motion.div>
      <Shimmer
        example={example}
        rate={rate}
        sweeping={sweeping}
        playing={playing}
        settings={settings}
        reverse={reverse}
        lean={lean}
      >
        <Body example={example} phase="done" action={spacer} />
      </Shimmer>
      <div
        className={
          receipt
            ? "absolute top-1/2 right-[4cqw] -translate-y-1/2"
            : example === "Document"
              ? "absolute inset-x-[5.6cqw] bottom-[5.6cqw]"
              : "absolute inset-x-[5.5cqw] bottom-[5.5cqw]"
        }
      >
        {control}
      </div>
    </div>
  )
}

export function ShimmerCards({
  width = 294,
  speed = 1,
  demo = false,
  example = "Transfer",
  ...settings
}: BeamSettings & {
  width?: number
  speed?: number
  demo?: boolean
  example?: ShimmerExample
}): ReactElement {
  const ref = useRef<HTMLDivElement>(null)
  const playing = useVisibleMediaMotion(ref)
  return (
    <div ref={ref} className="@container max-w-full" style={{ width }}>
      <ShimmerCard
        key={example}
        settings={settings}
        example={example}
        rate={Math.max(0.5, Math.min(2, speed))}
        demo={demo}
        playing={playing}
      />
    </div>
  )
}

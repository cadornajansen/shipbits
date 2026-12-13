"use client"

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent,
  type ReactElement,
} from "react"
import { Check } from "lucide-react"
import { motion } from "motion/react"
import { Button } from "../../../components/ui/button"
import { useVisibleMediaMotion } from "../../../lib/collection-media"

type Mode = "ready" | "writing" | "signed"
type Point = [number, number]
type Stroke = { id: number; points: Point[] }

// The sample uses the same pen coordinates and filters as handwritten strokes.
const sample = [
  "162,95 173,80 185,66 197,53 205,42 206,35 199,47 194,55 190,60 199,58 203,60 202,66 197,74 190,81 194,77 201,76 208,78 213,86 213,99 209,113 203,124 196,131 192,130 193,119 196,109 202,98 209,86 217,77 226,70 223,80 225,82 230,78 232,80 236,78 241,75 245,71 248,69",
  "256,73 260,64",
  "261,59 262,58",
  "261,48 273,39 282,35 287,34 287,37 282,45 281,49 284,53 288,57 291,63 290,72 285,78 279,82 273,83 271,82 273,77 279,72 286,73 295,77 307,78 323,73 335,64 339,57 336,54 327,58 315,70 311,80 315,86 324,86 338,84 353,79 362,76 370,74 376,73",
].map((line) =>
  line.split(" ").map((pair): Point => {
    const [x, y] = pair.split(",").map(Number)
    return [x, y]
  })
)

function strokePath(
  points: Point[],
  smoothness: number,
  stabilization: number
): string {
  const radius = 4 * (Math.min(100, Math.max(0, stabilization)) / 100) ** 2
  const bend = Math.min(100, Math.max(0, smoothness)) / 200
  // A symmetric moving average reduces jitter without dragging the pen tip behind.
  const filtered = points.map(([x, y], i): Point => {
    const reach = Math.min(i, points.length - 1 - i, Math.ceil(radius))
    let weight = 1
    for (let j = 1; j <= reach; j++) {
      const amount = 1 - j / (radius + 1)
      x += (points[i - j][0] + points[i + j][0]) * amount
      y += (points[i - j][1] + points[i + j][1]) * amount
      weight += 2 * amount
    }
    return [x / weight, y / weight]
  })
  if (filtered.length === 1) return `M${filtered[0]}h.01`

  // Trim up to half of each adjoining line to round the corner with a Bézier.
  let path = `M${filtered[0]}`
  for (let i = 1; i < filtered.length - 1; i++) {
    const [x, y] = filtered[i]
    const [px, py] = filtered[i - 1]
    const [nx, ny] = filtered[i + 1]
    path += `L${x + bend * (px - x)} ${y + bend * (py - y)}`
    if (bend) path += `Q${x} ${y} ${x + bend * (nx - x)} ${y + bend * (ny - y)}`
  }
  return path + `L${filtered[filtered.length - 1]}`
}

function point(event: PointerEvent<HTMLButtonElement>): Point {
  const { left, top, width, height } =
    event.currentTarget.getBoundingClientRect()
  return [
    Math.round(((event.clientX - left) * 540) / width),
    Math.round(((event.clientY - top) * 146) / height),
  ]
}

function Seal({
  signed,
  duration,
}: {
  signed: boolean
  duration: number
}): ReactElement {
  return (
    <motion.span
      className="grid size-[6.6cqw] shrink-0 place-items-center rounded-full text-[#27292b]"
      animate={{ backgroundColor: signed ? "#8ceaaa" : "#c6cccb" }}
      transition={{ duration }}
    >
      {signed ? (
        <motion.span
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration }}
        >
          <Check className="size-[3.9cqw]" strokeWidth={3} />
        </motion.span>
      ) : (
        <svg aria-hidden viewBox="0 0 36 36" className="size-full fill-current">
          <path d="M2.2 22Q5 20 6.8 21C10.9 15.8 13.9 14.8 17.7 14.4L16.7 9Q20 10 22 14.5Q27 15.7 29.3 19.1L33 20.2Q32.6 22 25.5 21Q21.5 21.5 20.5 23.9L17.8 23Q17.9 21.3 20 19.8Q13.1 18.2 7.9 22.4Q7 24.7 5 26L5.4 22.9Z" />
        </svg>
      )}
    </motion.span>
  )
}

export function SignatureCard({
  width = 390,
  speed = 1,
  smoothness = 70,
  stabilization = 35,
  thickness = 3,
  demo = false,
  onSign,
}: {
  width?: number
  speed?: number
  smoothness?: number
  stabilization?: number
  thickness?: number
  demo?: boolean
  /** SVG paths in a 540 by 146 viewBox. */
  onSign?: (paths: readonly string[]) => void
}): ReactElement {
  const root = useRef<HTMLDivElement>(null)
  const playing = useVisibleMediaMotion(root)
  const rate = Math.min(2, Math.max(0.5, speed))
  const duration = playing ? 0.28 / rate : 0
  const [mode, setMode] = useState<Mode>("ready")
  const [lines, setLines] = useState<Point[][]>([])
  const [ink, setInk] = useState<Point[] | null>(null)
  const stroke = useRef<Stroke | null>(null)
  const signed = mode === "signed"
  const hint = mode === "ready"
  const drawn = lines.length > 0
  const preview = demo || hint || lines === sample
  const paths = useMemo(() => {
    const strokes = (preview ? sample : lines).map((line) =>
      strokePath(line, smoothness, stabilization)
    )
    return preview ? [strokes.join(" ")] : strokes
  }, [lines, preview, smoothness, stabilization])

  useEffect(() => {
    if (!demo || !playing) return
    const delay = hint ? 850 : signed ? 1500 : 2100
    const timer = window.setTimeout(
      () => setMode(hint ? "writing" : signed ? "ready" : "signed"),
      delay / rate
    )
    return () => window.clearTimeout(timer)
  }, [demo, playing, rate, hint, signed])

  function write(): void {
    setMode("writing")
    setLines(drawn ? [] : sample)
  }

  function submit(): void {
    if (signed) {
      setMode("ready")
      setLines([])
    } else if (drawn) {
      setMode("signed")
      onSign?.(paths)
    }
  }

  function start(event: PointerEvent<HTMLButtonElement>): void {
    if (signed || event.button !== 0 || !event.isPrimary) return
    event.currentTarget.setPointerCapture(event.pointerId)
    stroke.current = { id: event.pointerId, points: [point(event)] }
    if (preview) setLines([])
    setMode("writing")
    setInk(stroke.current.points)
  }

  function trace(event: PointerEvent<HTMLButtonElement>): void {
    const last = stroke.current
    if (last?.id !== event.pointerId) return
    const [x, y] = point(event)
    const [px, py] = last.points[last.points.length - 1]
    if (x === px && y === py) return
    last.points = [...last.points, [x, y]]
    setInk(last.points)
  }

  function finish(event: PointerEvent<HTMLButtonElement>): void {
    const last = stroke.current
    if (last?.id !== event.pointerId) return
    if (event.type === "pointerup") {
      trace(event)
      setLines((existing) => [...existing, last.points])
    }
    stroke.current = null
    setInk(null)
  }

  const pad = (
    <svg
      className="pointer-events-none block size-full"
      viewBox="0 0 540 146"
      aria-hidden
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={Math.max(1, Math.min(8, thickness))}
    >
      {preview && (
        <text
          x="48"
          y="66"
          fill="#888"
          fontSize="16.5"
          fontWeight="400"
          letterSpacing="-.35"
        >
          Sign here:
        </text>
      )}
      {!preview && !drawn && !ink && (
        <text x="270" y="77" textAnchor="middle" fill="#999" fontSize="16.5">
          Draw your signature
        </text>
      )}
      {preview ? (
        <motion.path
          key={hint ? "hint" : "sample"}
          d={paths[0]}
          stroke={hint ? "#646464" : "#f1f1f1"}
          initial={playing && !hint ? { pathLength: 0 } : false}
          animate={{ pathLength: 1 }}
          transition={{
            duration: playing ? 1.3 / rate : 0,
            ease: [0.3, 0.2, 0.2, 1],
          }}
        />
      ) : (
        <g stroke="#f1f1f1">
          {paths.map((d, i) => (
            <path key={i} d={d} />
          ))}
          {ink && <path d={strokePath(ink, smoothness, stabilization)} />}
        </g>
      )}
    </svg>
  )
  const leftLabel = drawn || (demo && !hint) ? "Clear" : "Write"
  const action =
    "inline-flex h-[8cqw] items-center justify-center rounded-full border-0 px-[2.55cqw] text-[3.85cqw] font-medium tracking-[-.04em] shadow-none active:scale-95 motion-safe:transition-all motion-safe:duration-200"
  const white =
    action + " min-w-[18.5cqw] bg-[#edeaea] text-[#202020] hover:bg-white"
  const muted = action + " bg-[#303030] text-[#bcbcbc] disabled:opacity-100"
  return (
    <div
      ref={root}
      style={{ width }}
      className="@container relative aspect-552/262 max-w-full rounded-[9%/19%] border border-white/15 bg-[#191919] font-sans shadow-[0_12px_20px_-8px_#0009,inset_0_1px_1px_#ffffff0d] select-none"
      aria-hidden={demo || undefined}
    >
      <div className="absolute inset-[1.12cqw] overflow-hidden rounded-[7.9cqw] bg-[radial-gradient(ellipse_at_28%_27%,#ffffff0f,transparent_42%),linear-gradient(135deg,#292929,#212121_55%)]">
        {demo ? (
          <div className="aspect-540/146">{pad}</div>
        ) : (
          <Button
            type="button"
            variant="ghost"
            aria-label="Draw a signature or press Enter to write a sample"
            disabled={signed}
            className="block aspect-540/146 h-auto w-full cursor-crosshair touch-none rounded-none border-0 p-0 transition-none hover:bg-transparent focus-visible:ring-inset active:not-aria-[haspopup]:translate-none disabled:opacity-100 dark:hover:bg-transparent"
            onPointerDown={start}
            onPointerMove={trace}
            onPointerUp={finish}
            onLostPointerCapture={finish}
            onClick={(e) => {
              if (!e.detail && !drawn) write()
            }}
          >
            {pad}
          </Button>
        )}
        <div className="absolute inset-x-0 bottom-0 flex h-[41%] items-end justify-between rounded-t-[4cqw] bg-[#262626] px-[3.5cqw] pb-[2.95cqw]">
          <div
            className="flex h-[8cqw] items-center gap-[2.7cqw]"
            role={demo ? undefined : "status"}
          >
            <Seal signed={signed} duration={duration} />
            <motion.span
              key={mode}
              className="text-[2.95cqw] tracking-[-.035em] text-[#979797]"
              initial={playing ? { opacity: 0, y: 3 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration }}
            >
              {signed
                ? "Signature confirmed"
                : hint
                  ? "Et Etenus info log."
                  : "Signature in progress"}
            </motion.span>
          </div>
          <div className="flex gap-[2.7cqw]">
            {demo ? (
              <>
                {!signed && (
                  <span className={hint ? white : muted}>{leftLabel}</span>
                )}
                <span className={hint ? muted : white}>
                  {signed ? "Sign again" : "Continue"}
                </span>
              </>
            ) : (
              <>
                {!signed && (
                  <Button
                    type="button"
                    className={drawn ? muted : white}
                    onClick={write}
                    disabled={!!ink}
                  >
                    {leftLabel}
                  </Button>
                )}
                <Button
                  type="button"
                  className={drawn ? white : muted}
                  disabled={!drawn || !!ink}
                  onClick={submit}
                >
                  {signed ? "Sign again" : "Continue"}
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

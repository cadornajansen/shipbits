"use client"

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactElement,
} from "react"
import {
  animate,
  motion,
  useMotionValue,
  useTransform,
  type MotionValue,
} from "motion/react"
import { Button } from "../../../components/ui/button"
import { useVisibleMediaMotion } from "../../../lib/collection-media"

const example = {
  from: "BCN",
  to: "TYO",
  number: "BN 204",
  gate: "12",
  boards: "09:40",
  seat: "3A",
}

export type BoardingPassProps = {
  width?: number
  speed?: number
  squish?: number
  stickiness?: number
  tearDistance?: number
  recoil?: number
  demo?: boolean
  flight?: typeof example
  onTear?: () => void
}

const barcode =
  "M20 113h3v36h-3z M25 113h1v36h-1z M28 113h2v36h-2z M32 113h4v36h-4z M38 113h1v36h-1z M41 113h2v36h-2z M44 113h1v36h-1z M47 113h3v36h-3z M52 113h1v36h-1z M55 113h4v36h-4z M61 113h2v36h-2z M65 113h1v36h-1z M68 113h3v36h-3z M73 113h1v36h-1z"
const stub =
  "M0 12 Q0 0 12 0 H70 Q94 0 94 24 V144 Q94 168 70 168 H12 Q0 168 0 156" +
  "q0 -4 2 -6 t0 -6 q-2 -2 -2 -6".repeat(8) +
  "Z"

// 0 → 1 peels around the bottom perforation. 1 → 2 releases it.
// 2 → 3 brings it back through the same seam without reversing the fall.
function pose(progress: number, squish: number, stickiness: number) {
  const pull = Math.max(0, Math.min(1, progress > 2 ? 3 - progress : progress))
  const fall = progress > 2 ? 0 : Math.max(0, progress - 1)
  const angle = 24 * pull + 40 * fall
  const radians = (angle * Math.PI) / 180
  const release = Math.min(1, 2 * fall)
  const tension =
    squish * pull * (1 - release) ** 2 * Math.cos(3 * Math.PI * release)
  return {
    x: 214 + (3 + 10 * stickiness) * pull * pull + 55 * fall,
    y: 168 + 3 * pull + 138 * fall * fall,
    cos: Math.cos(radians),
    sin: Math.sin(radians),
    scaleX: 1 + 0.24 * tension,
    scaleY: 1 - 0.12 * tension,
    tension,
    pull,
    angle,
  }
}

function placeStub({
  x,
  y,
  cos,
  sin,
  angle,
  scaleX,
  scaleY,
}: ReturnType<typeof pose>): string {
  // SVG rotates about the stub's center, 47 units right and 84 above the hinge.
  const dx = x + 47 * scaleX * cos + 84 * scaleY * sin - 47
  const dy = y + 47 * scaleX * sin - 84 * scaleY * cos - 84
  return `translate(${dx}px,${dy}px) rotate(${angle}deg) scale(${scaleX},${scaleY})`
}

function perforations(
  { x, y, cos, sin, pull, scaleX, scaleY }: ReturnType<typeof pose>,
  stickiness: number
): string {
  if (pull >= 1) return "M0 0"
  const peel = pull ** (0.4 + stickiness)
  const stretch = 1 + stickiness * (5 / 3)
  let path = ""
  for (let i = 0; i < 7; i++) {
    // Stagger the break points. Each link thins at its waist before it snaps.
    const strain = Math.max(0, ((6 + stretch) * peel - i) / stretch)
    if (strain >= 1) continue
    const start = 12 + i * 24
    // Anchor the entire far end of each link inside the rotated, stretched stub.
    const endX = x + 6 * scaleX * cos + (168 - start) * scaleY * sin
    const endY = y + 6 * scaleX * sin - (168 - start) * scaleY * cos
    const radius = (i === 0 || i === 6 ? 11 : 13.5) - strain * 4
    const pinch = radius * (1 - 1.31 * strain)
    const dx = radius * scaleY * sin
    const dy = radius * scaleY * cos
    path += `M210 ${start - radius}
      C216 ${start - pinch} ${endX - 6} ${endY - pinch} ${endX + dx} ${endY - dy}
      L${endX - dx} ${endY + dy}
      C${endX - 6} ${endY + pinch} 216 ${start + pinch} 210 ${start + radius}Z`
  }
  return path
}

function Ticket({
  progress,
  flight,
  squish,
  stickiness,
  recoil,
}: {
  progress: MotionValue<number>
  flight: typeof example
  squish: number
  stickiness: number
  recoil: number
}): ReactElement {
  const geometry = useTransform(progress, (p) => pose(p, squish, stickiness))
  const transform = useTransform(geometry, placeStub)
  const links = useTransform(geometry, (shape) =>
    perforations(shape, stickiness)
  )
  const scaleX = useTransform(geometry, ({ tension }) => 1 + 0.05 * tension)
  const scaleY = useTransform(geometry, ({ tension }) => 1 - 0.04 * tension)
  const dots = useTransform(progress, [1, 1.45, 2.65, 3], [1, 0, 0, 1])
  const opacity = useTransform(progress, [1.25, 1.85, 2, 2.42], [1, 0, 0, 1])
  const kick = useTransform(
    progress,
    [0, 1, 1.16, 1.4, 1.6],
    [0, 5 * recoil, -5 * recoil, 1.25 * recoil, 0]
  )
  return (
    <svg
      viewBox="0 0 308 168"
      aria-hidden
      className="pointer-events-none block size-full overflow-visible fill-[#18181b] font-sans font-medium tracking-normal drop-shadow-[0_4px_10px_#00000017]"
    >
      <motion.g style={{ x: kick, scaleX, scaleY, transformBox: "view-box" }}>
        <path
          fill="white"
          d="M0 24Q0 0 24 0H203Q214 0 214 11V157Q214 168 203 168H24Q0 168 0 144Z"
        />
        <motion.g style={{ transform, opacity }}>
          <path d={stub} fill="white" />
          <text
            x="47"
            y="30"
            textAnchor="middle"
            fill="#767676"
            fontSize="11.5"
            letterSpacing=".55"
          >
            SEAT
          </text>
          <text
            x="47"
            y="74"
            textAnchor="middle"
            fontSize="32"
            letterSpacing="-1.2"
          >
            {flight.seat}
          </text>
          <path d={barcode} />
        </motion.g>
        <motion.path d={links} fill="white" />
        <motion.path
          d="M214 8V161"
          stroke="#cacaca"
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeDasharray=".01 7.49"
          style={{ opacity: dots }}
        />
        <text x="22" y="30" fill="#767676" fontSize="11.5" letterSpacing=".55">
          BOARDING PASS
        </text>
        <g fontSize="32" letterSpacing="-1.2">
          <text x="21" y="74">
            {flight.from}
          </text>
          <path
            d="M101 62h12m-3 -3 3 3-3 3"
            fill="none"
            stroke="#808080"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text x="193" y="74" textAnchor="end">
            {flight.to}
          </text>
        </g>
        <text fill="#767676" fontSize="12" fontWeight="400" y="123">
          <tspan x="22">Flight</tspan>
          <tspan x="89">Gate</tspan>
          <tspan x="132">Boards</tspan>
        </text>
        <text fontSize="14.5" y="145">
          <tspan x="22">{flight.number}</tspan>
          <tspan x="89">{flight.gate}</tspan>
          <tspan x="132">{flight.boards}</tspan>
        </text>
      </motion.g>
    </svg>
  )
}

type Pull = { id: number; x: number; y: number }

function fraction(value: number): number {
  return Math.min(100, Math.max(0, value)) / 100
}

export function BoardingPass({
  width = 344,
  speed = 1,
  squish = 45,
  stickiness = 60,
  tearDistance = 90,
  recoil = 40,
  demo = false,
  flight = example,
  onTear,
}: BoardingPassProps): ReactElement {
  const root = useRef<HTMLDivElement>(null)
  const playing = useVisibleMediaMotion(root)
  const rate = Math.max(0.5, Math.min(2, speed))
  const progress = useMotionValue(0)
  const pull = useRef<Pull | null>(null)
  const dragged = useRef(false)
  const [torn, setTorn] = useState(false)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (!demo || !playing) return
    const loop = animate(progress, [0, 0, 0.25, 0.12, 1, 2, 2, 3], {
      duration: 4.8 / rate,
      times: [0, 0.2, 0.29, 0.36, 0.54, 0.65, 0.81, 1],
      ease: [
        "linear",
        "easeOut",
        "easeInOut",
        "easeIn",
        "linear",
        "linear",
        "easeOut",
      ],
      repeat: Infinity,
    })
    return () => {
      loop.stop()
      progress.set(0)
    }
  }, [demo, playing, progress, rate])

  function settle(target: number): void {
    if (!playing || busy || torn) return
    animate(progress, target, {
      type: "spring",
      duration: 0.42 / rate,
      bounce: 0.2,
    })
  }

  function toggle(): void {
    if (busy) return
    const finish = () => {
      setTorn(!torn)
      setBusy(false)
      if (!torn) onTear?.()
      else progress.set(0)
    }
    if (!playing) {
      progress.set(torn ? 0 : 2)
      finish()
      return
    }
    setBusy(true)
    if (torn) {
      animate(progress, 3, {
        duration: 0.54 / rate,
        ease: "easeOut",
        onComplete: finish,
      })
    } else {
      const start = Math.max(0, progress.get())
      const peel = 0.12 + (1 - start) * 0.43
      animate(progress, [start, 1, 2], {
        duration: (peel + 0.43) / rate,
        times: [0, peel / (peel + 0.43), 1],
        ease: ["easeIn", "linear"],
        onComplete: finish,
      })
    }
  }

  function move(event: PointerEvent<HTMLButtonElement>): void {
    const drag = pull.current
    if (!drag || drag.id !== event.pointerId) return
    const dx = event.clientX - drag.x
    const dy = event.clientY - drag.y
    if (Math.hypot(dx, dy) < 4 && !dragged.current) return
    if (!dragged.current) progress.stop()
    dragged.current = true
    const distance = Math.max(50, Math.min(150, tearDistance))
    const amount = Math.max(0, (dx + Math.abs(dy) * 0.45) / distance)
    progress.set(Math.min(1, (1.4 * amount) / (1 + 0.4 * amount)))
  }

  const paper = (
    <Ticket
      progress={progress}
      flight={flight}
      squish={fraction(squish)}
      stickiness={fraction(stickiness)}
      recoil={fraction(recoil)}
    />
  )
  return (
    <div
      ref={root}
      style={{ width }}
      className="aspect-308/168 max-w-full select-none"
    >
      {demo ? (
        paper
      ) : (
        <Button
          type="button"
          variant="ghost"
          aria-label={`${torn ? "Reattach" : "Tear off"} seat stub ${flight.seat}. ${flight.from} to ${flight.to}, flight ${flight.number}, gate ${flight.gate}, boarding at ${flight.boards}.`}
          aria-busy={busy}
          className="block size-full cursor-grab touch-none rounded-3xl border-0 p-0 transition-none hover:bg-transparent focus-visible:ring-blue-400 active:cursor-grabbing active:not-aria-[haspopup]:translate-none dark:hover:bg-transparent"
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse" && !pull.current) settle(0.1)
          }}
          onPointerLeave={() => {
            if (!pull.current) settle(0)
          }}
          onPointerDown={(e) => {
            if (!e.isPrimary || e.button !== 0 || busy) return
            dragged.current = false
            if (torn || !playing) return
            e.currentTarget.setPointerCapture(e.pointerId)
            pull.current = {
              id: e.pointerId,
              x: e.clientX,
              y: e.clientY,
            }
            settle(0.14)
          }}
          onPointerMove={move}
          onPointerUp={(e) => {
            if (pull.current?.id !== e.pointerId) return
            pull.current = null
            if (dragged.current && progress.get() >= 0.62) toggle()
            else if (dragged.current) settle(0)
          }}
          onLostPointerCapture={(e) => {
            if (pull.current?.id !== e.pointerId) return
            pull.current = null
            settle(0)
          }}
          onClick={(e) => {
            if (!dragged.current || e.detail === 0) toggle()
          }}
        >
          {paper}
        </Button>
      )}
    </div>
  )
}

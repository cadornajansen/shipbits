"use client"

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
  type ReactElement,
} from "react"
import { ArrowLeftRight, ArrowRight, Navigation } from "lucide-react"
import { motion } from "motion/react"
import { Button } from "../../../components/ui/button"
import { useVisibleMediaMotion } from "../../../lib/collection-media"
import { roads } from "./geography"
import { cities, MapArt, names, type City } from "./map-art"
import { buildRoadMap, type Point } from "./routing"

const map = buildRoadMap(roads)
const side = 1060
const percent = (n: number) => `${(100 * n) / side}%`
const trips: [City, City][] = [
  ["Nantes", "Paris"],
  ["Nantes", "Lille"],
  ["Brest", "Lille"],
  ["Brest", "Dijon"],
  ["Nantes", "Dijon"],
]
type Pin = "origin" | "destination"
type Trip = Record<Pin, Point>

function distance(a: Point, b: Point): number {
  return Math.hypot(a[0] - b[0], a[1] - b[1])
}

function nearby(point: Point, radius: number): City | undefined {
  let result: City | undefined
  for (const name of names) {
    const d = distance(cities[name], point)
    if (d < radius) {
      result = name
      radius = d
    }
  }
  return result
}

function between(
  points: Point[],
  origin?: City,
  destination?: City
): City | undefined {
  // Prefer a recognizable stop near the middle of the trip.
  const center = Math.floor(points.length / 2)
  for (let i = 0; i < points.length; i++) {
    const offset = Math.ceil(i / 2) * (i % 2 === 0 ? 1 : -1)
    const town = nearby(points[center + offset], 16)
    if (town && town !== origin && town !== destination) return town
  }
}

function trip(from: City, to: City): Trip {
  return { origin: cities[from], destination: cities[to] }
}

function Marker({
  pin,
  active,
  playing,
  rate,
}: {
  pin: Pin
  active: boolean
  playing: boolean
  rate: number
}): ReactElement {
  return (
    <motion.span
      className="pointer-events-none relative flex size-full items-center justify-center"
      animate={{ scale: active ? 1.14 : 1, y: active ? "-8%" : "0%" }}
      transition={
        playing
          ? { type: "spring", duration: 0.38 / rate, bounce: 0.27 }
          : { duration: 0 }
      }
    >
      {pin === "origin" ? (
        <>
          <span className="absolute size-[92%] rounded-full border border-[#168cff]/35 bg-[#168cff]/18" />
          <span className="relative block size-[62%] rounded-full border-[1cqw] border-white bg-[#088aff] shadow-[0_2px_6px_#00274f55]" />
        </>
      ) : (
        <svg
          className="size-[82%] -translate-y-[38%] drop-shadow-[0_2px_2px_#56120a4d]"
          viewBox="0 0 36 42"
          aria-hidden
        >
          <path
            fill="#f04038"
            stroke="#fff"
            strokeWidth="2.4"
            d="M18 40C15 40 3 25 3 17A15 15 0 0 1 33 17C33 25 21 40 18 40Z"
          />
          <circle cx="18" cy="17" r="5.6" fill="#fff" />
        </svg>
      )}
    </motion.span>
  )
}

export function RouteMap({
  width = 344,
  speed = 1,
  demo = false,
  initialOrigin = "Nantes",
  initialDestination = "Paris",
}: {
  width?: number
  speed?: number
  demo?: boolean
  initialOrigin?: City
  initialDestination?: City
}): ReactElement {
  const root = useRef<HTMLDivElement>(null)
  const playing = useVisibleMediaMotion(root)
  const rate = Math.max(0.5, Math.min(2, speed))
  const [pins, setPins] = useState(() =>
    trip(initialOrigin, initialDestination)
  )
  const [armed, setArmed] = useState<Pin | null>(null)
  const [dragging, setDragging] = useState<Pin | null>(null)
  const down = useRef<{
    id: number
    x: number
    y: number
    start: Trip
    moved: boolean
  } | null>(null)
  const start = nearby(pins.origin, 18)
  const end = nearby(pins.destination, 18)
  const route = map.shortestPath(pins.origin, pins.destination)
  const via = route && between(route.points, start, end)
  const label = [start ?? "Start", end ?? "End"]
  const moving = playing && !dragging
  const duration = moving ? 0.46 / rate : 0

  useEffect(() => {
    if (!demo || !playing) return
    let step = 0
    const timer = window.setInterval(() => {
      step = (step + 1) % trips.length
      setPins(trip(...trips[step]))
    }, 3350 / rate)
    return () => window.clearInterval(timer)
  }, [demo, playing, rate])

  function place(pin: Pin, x: number, y: number): void {
    const bounds = root.current!.getBoundingClientRect()
    const point: Point = [
      Math.max(63, Math.min(998, ((x - bounds.left) * side) / bounds.width)),
      Math.max(108, Math.min(672, ((y - bounds.top) * side) / bounds.height)),
    ]
    const town = nearby(point, 38)
    const next = town ? cities[town] : map.nearest(point)
    const other = pins[pin === "origin" ? "destination" : "origin"]
    if (distance(next, other) < 68 || distance(next, pins[pin]) === 0) return
    setPins({ ...pins, [pin]: next })
  }

  function stepPin(e: KeyboardEvent<HTMLButtonElement>, pin: Pin): void {
    const directions: Record<string, Point> = {
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
      ArrowUp: [0, -1],
      ArrowDown: [0, 1],
    }
    const direction = directions[e.key]
    if (!direction) return
    e.preventDefault()
    const [x, y] = pins[pin]
    const other = pins[pin === "origin" ? "destination" : "origin"]
    let best = Infinity
    let next = pins[pin]
    for (const point of Object.values(cities)) {
      const dx = point[0] - x,
        dy = point[1] - y
      const along = dx * direction[0] + dy * direction[1]
      const across = Math.abs(dx * direction[1] - dy * direction[0])
      const score = along + 2 * across
      if (along > 0 && score < best && distance(point, other) > 68) {
        best = score
        next = point
      }
    }
    setArmed(null)
    setPins({ ...pins, [pin]: next })
  }

  function drag(e: PointerEvent<HTMLButtonElement>, pin: Pin): void {
    const pointer = down.current
    if (pointer?.id !== e.pointerId) return
    if (
      !pointer.moved &&
      Math.hypot(e.clientX - pointer.x, e.clientY - pointer.y) < 4
    )
      return
    pointer.moved = true
    setDragging(pin)
    setArmed(null)
    place(pin, e.clientX, e.clientY)
  }

  function pinControl(pin: Pin): ReactElement {
    const [x, y] = pins[pin]
    const name = pin === "origin" ? start : end
    const marker = (
      <Marker
        pin={pin}
        active={dragging === pin || armed === pin}
        playing={playing}
        rate={rate}
      />
    )
    return (
      <motion.div
        className="absolute size-[12.5%] -translate-1/2"
        animate={{ left: percent(x), top: percent(y) }}
        initial={false}
        transition={{ duration: duration * 0.77, ease: [0.2, 0.82, 0.26, 1] }}
      >
        {demo ? (
          marker
        ) : (
          <Button
            type="button"
            variant="ghost"
            aria-label={`${pin === "origin" ? "Origin" : "Destination"} pin, ${name ?? "dropped pin"}. Drag or use arrow keys to move.`}
            aria-pressed={armed === pin}
            className="size-full cursor-grab touch-none rounded-full border-0 p-0 transition-none hover:bg-transparent focus-visible:ring-blue-600 active:cursor-grabbing active:not-aria-[haspopup]:translate-none dark:hover:bg-transparent"
            onPointerDown={(e) => {
              if (!e.isPrimary || e.button !== 0) return
              down.current = {
                id: e.pointerId,
                x: e.clientX,
                y: e.clientY,
                moved: false,
                start: pins,
              }
              e.currentTarget.setPointerCapture(e.pointerId)
            }}
            onPointerMove={(e) => drag(e, pin)}
            onPointerUp={(e) => {
              if (down.current?.id !== e.pointerId) return
              if (!down.current.moved) setArmed(armed === pin ? null : pin)
              down.current = null
              setDragging(null)
            }}
            onLostPointerCapture={(e) => {
              if (down.current?.id !== e.pointerId) return
              setPins(down.current.start)
              down.current = null
              setDragging(null)
            }}
            onClick={(e) => {
              if (e.detail === 0) setArmed(armed === pin ? null : pin)
            }}
            onKeyDown={(e) => stepPin(e, pin)}
          >
            {marker}
          </Button>
        )}
      </motion.div>
    )
  }

  const path = route && "M" + route.points.map((p) => p.join(" ")).join(" ")
  const swapIcon = (
    <ArrowLeftRight className="size-[5.8cqw]!" strokeWidth={2.1} />
  )
  const swapStyle =
    "flex size-[12.5cqw] shrink-0 items-center justify-center rounded-full border-0 bg-white/65 p-0 text-[#172b29] shadow-[0_1px_5px_#123e5a12,inset_0_1px_0_#ffffffb0]"
  return (
    <div
      ref={root}
      style={{ width }}
      aria-hidden={demo || undefined}
      className="@container relative isolate aspect-square max-w-full overflow-hidden rounded-[11%] bg-[#92d0fa] font-sans text-[#152622] shadow-[0_6px_20px_#0002] select-none"
    >
      <MapArt />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[linear-gradient(140deg,#c8e9a174_38%,#e6f3d8a8_75%,#a8d6facc)] [clip-path:inset(0_round_11%)] [mask-image:linear-gradient(transparent_45%,#0003_57%,#000_77%)] backdrop-blur-[5cqw]"
      />
      {path && (
        <svg
          aria-hidden
          viewBox="0 0 1060 1060"
          className="pointer-events-none absolute inset-0 size-full"
        >
          <motion.path
            key={path}
            fill="none"
            d={path}
            stroke="#196cff"
            strokeWidth={14}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="drop-shadow-[0_1px_2px_#20448466]"
            initial={duration ? { pathLength: 0 } : false}
            animate={{ pathLength: 1 }}
            transition={{ duration, ease: [0.33, 0.04, 0.2, 1] }}
          />
        </svg>
      )}
      {!demo && (
        <Button
          type="button"
          variant="ghost"
          tabIndex={-1}
          aria-label={`Place ${armed ?? "destination"} on the map`}
          className="absolute inset-x-0 top-0 h-[69%] w-full cursor-crosshair border-0 p-0 hover:bg-transparent dark:hover:bg-transparent"
          onClick={(event) => {
            if (event.detail === 0) return
            place(armed ?? "destination", event.clientX, event.clientY)
            setArmed(null)
          }}
        />
      )}
      {pinControl("origin")}
      {pinControl("destination")}
      <div className="absolute inset-x-[7.4%] bottom-[7.9%] flex items-center justify-between gap-[2cqw]">
        <div aria-live={demo ? "off" : "polite"} aria-atomic="true">
          <div
            className="flex items-center gap-[1.55cqw] font-semibold tracking-[-.045em] whitespace-nowrap"
            style={{
              fontSize: `${Math.min(6.65, 104 / (label.join("").length + 5))}cqw`,
              lineHeight: 1.3,
            }}
          >
            <Navigation
              className="size-[5.6cqw]"
              strokeWidth={1.8}
              fill="currentColor"
            />
            {label[0]} <ArrowRight className="size-[5cqw]" strokeWidth={2.4} />{" "}
            {label[1]}
          </div>
          <div className="mt-[1.25cqw] text-[4.65cqw] leading-[1.25] font-medium tracking-[-.02em] text-[#162e2a]/70">
            {armed
              ? `Place ${armed} on map`
              : route
                ? `${Math.round(route.km)} km · ${via ? "via " + via : "by road"}`
                : "No route found"}
          </div>
        </div>
        {demo ? (
          <span className={swapStyle}>{swapIcon}</span>
        ) : (
          <Button
            type="button"
            variant="ghost"
            aria-label="Swap origin and destination"
            className={
              swapStyle +
              " hover:bg-white hover:text-[#172b29] focus-visible:ring-blue-600 active:scale-90 dark:hover:bg-white"
            }
            onClick={() => {
              setArmed(null)
              setPins({ origin: pins.destination, destination: pins.origin })
            }}
          >
            {swapIcon}
          </Button>
        )}
      </div>
    </div>
  )
}

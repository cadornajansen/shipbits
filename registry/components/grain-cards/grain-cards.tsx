"use client"

import {
  useEffect,
  useId,
  useRef,
  useState,
  type ReactElement,
  type RefObject,
} from "react"
import { GripVertical } from "lucide-react"
import {
  motion,
  Reorder,
  useDragControls,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
  type MotionStyle,
} from "motion/react"
import { Button } from "../../../components/ui/button"
import { useVisibleMediaMotion } from "../../../lib/collection-media"
import { CardFace, type FaceProps } from "./card-face"
import { defaultMetrics, type GrainMetric } from "./metrics"
import { moveCard, orderedMetrics } from "./reorder"

export type { GrainMetric } from "./metrics"

export type GrainCardsProps = {
  /** Give each metric a stable, unique ID so edits follow the card. */
  cards?: readonly GrainMetric[]
  width?: number
  corner?: number
  grain?: number
  speed?: number
  onReorder?: (cards: GrainMetric[]) => void
}

const spring = {
  type: "spring",
  stiffness: 440,
  damping: 34,
  mass: 0.87,
} as const

// The thumbnail and the interactive row share the same three resting poses.
const overlap = 0.14
function pose(slot: number, count = 3) {
  if (count !== 3) return { angle: 0, y: 0, scale: 1 }
  const side = slot - 1
  return { angle: side * 5, y: side ? 8 : -9, scale: side ? 0.96 : 1 }
}

// Z order is discrete. Feather just the inside edge as it crosses the
// middle card's plane; the numbers and the exposed outer edge stay opaque.
function useDepth(scale: MotionValue<number>, side: MotionValue<number>) {
  const zIndex = useTransform(scale, (value) => Math.round(value * 1000))
  // Shift the labels toward the exposed edge only while a card sits behind.
  const contentOffset = useTransform(() => {
    const inset = Math.max(0, Math.min(1, (1 - scale.get()) / 0.04))
    return `${side.get() * inset * 7}%`
  })
  const maskImage = useTransform(() => {
    const distance = Math.abs(scale.get() - 1)
    const offset = side.get()
    if (distance >= 0.033 || Math.abs(offset) < 0.6) return "none"
    const fade =
      Math.min(1, (Math.abs(offset) - 0.6) / 0.28) * (1 - distance / 0.033)
    const edge = offset < 0 ? "right" : "left"
    return `linear-gradient(to ${edge}, black 80%, rgba(0,0,0,${1 - fade}) 93%)`
  })
  const shadow = useTransform(
    scale,
    [0.96, 1, 1.045],
    [
      "0px 6px 16px -5px rgba(0,0,0,.30)",
      "0px 12px 26px -5px rgba(0,0,0,.43)",
      "0px 24px 38px -8px rgba(0,0,0,.55)",
    ]
  )
  return { zIndex, maskImage, boxShadow: shadow, contentOffset }
}

type TileProps = FaceProps & {
  bounds: RefObject<HTMLUListElement | null>
  width: number
  instructions: string
  selected: boolean
  index: number
  count: number
  pick: () => void
  move: (destination: number) => void
  begin: () => void
  end: (cancelled: boolean) => void
}

function MetricTile({
  bounds,
  width,
  instructions,
  selected,
  index,
  count,
  pick,
  move,
  begin,
  end,
  ...face
}: TileProps): ReactElement {
  const controls = useDragControls()
  const rest = pose(index, count)
  const tilt = useSpring(rest.angle, { stiffness: 340, damping: 28 })
  const dragged = useRef(false)
  const [dragging, setDragging] = useState(false)
  const { card, playing, corner } = face
  const raised = dragging || selected
  const scale = useMotionValue(rest.scale)
  const side = useSpring(count === 3 ? index - 1 : 0, spring)
  const { contentOffset, ...depth } = useDepth(scale, side)
  useEffect(() => {
    side.set(count === 3 ? index - 1 : 0)
  }, [count, index, side])
  useEffect(() => {
    if (!dragging) tilt.set(selected ? 0 : rest.angle)
  }, [dragging, selected, rest.angle, tilt])

  const cardWidth = `min(${width}px, 100cqw - 40px)`
  return (
    <Reorder.Item
      value={card.id}
      layout="position"
      tabIndex={-1}
      dragListener={false}
      dragConstraints={bounds}
      dragElastic={playing ? 0.12 : 0}
      dragControls={controls}
      dragMomentum={false}
      dragTransition={{ bounceStiffness: 520, bounceDamping: 38 }}
      transition={playing ? spring : { duration: 0 }}
      className="group/metric relative z-(--depth)! shrink-0 list-none"
      style={
        {
          "--depth": playing ? depth.zIndex : raised ? 2 : Number(index === 1),
          width: cardWidth,
          marginLeft:
            index === 0
              ? 0
              : count === 3
                ? `calc(${cardWidth} * -${overlap})`
                : 12,
        } as MotionStyle
      }
      onDragStart={() => {
        dragged.current = true
        setDragging(true)
        begin()
      }}
      onDrag={(_, info) => {
        if (playing) tilt.set(Math.max(-4, Math.min(4, info.velocity.x / 260)))
      }}
      onDragEnd={(event) => {
        tilt.set(0)
        setDragging(false)
        end(event.type === "pointercancel")
      }}
      onPointerMove={(event) => {
        if (!playing || event.pointerType !== "mouse") return
        const box = event.currentTarget.getBoundingClientRect()
        event.currentTarget.style.setProperty(
          "--light-x",
          `${event.clientX - box.left}px`
        )
        event.currentTarget.style.setProperty(
          "--light-y",
          `${event.clientY - box.top}px`
        )
      }}
    >
      <motion.div
        initial={false}
        style={{
          rotate: playing ? tilt : rest.angle,
          scale,
          maskImage: playing ? depth.maskImage : "none",
          boxShadow: depth.boxShadow,
          borderRadius: corner,
        }}
        animate={{
          x:
            playing && selected && !dragging && count === 3
              ? `${(index - 1) * 8}%`
              : "0%",
          y: playing && raised ? "-14%" : `${rest.y}%`,
          scale: playing && raised ? 1.045 : rest.scale,
        }}
        whileHover={playing && !raised ? { y: `${rest.y - 2.5}%` } : undefined}
        transition={playing ? spring : { duration: 0 }}
      >
        <CardFace
          {...face}
          contentOffset={
            playing
              ? contentOffset
              : count === 3 && !raised
                ? `${(index - 1) * 7}%`
                : "0%"
          }
        />
        {count > 1 && (
          <Button
            variant="ghost"
            type="button"
            aria-label={`Move ${card.label}, ${index + 1} of ${count}`}
            aria-describedby={instructions}
            aria-pressed={selected}
            style={{ borderRadius: corner }}
            className="absolute right-0 bottom-0 size-full translate-none! cursor-grab touch-none items-end justify-end bg-transparent p-0 text-white/85 transition-none hover:bg-transparent hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white active:cursor-grabbing dark:hover:bg-transparent pointer-coarse:size-11"
            onPointerDown={(event) => {
              if (event.button !== 0 || !event.isPrimary) return
              dragged.current = false
              controls.start(event)
            }}
            onClick={(event) => {
              if (dragged.current && event.detail !== 0) return
              pick()
            }}
            onKeyDown={(event) => {
              if (event.altKey || event.ctrlKey || event.metaKey) return
              if (event.key === "Escape" && selected) {
                event.preventDefault()
                pick()
              }
              if (event.key !== "ArrowLeft" && event.key !== "ArrowRight")
                return
              event.preventDefault()
              const destination = index + (event.key === "ArrowLeft" ? -1 : 1)
              if (destination < 0 || destination >= count) return
              const button = event.currentTarget
              move(destination)
              requestAnimationFrame(() =>
                button.scrollIntoView({ block: "nearest", inline: "nearest" })
              )
            }}
          >
            <span className="grid size-11 place-items-center opacity-0 group-focus-within/metric:opacity-100 group-hover/metric:opacity-100 motion-safe:transition-opacity pointer-coarse:opacity-100">
              <GripVertical aria-hidden className="size-4" />
            </span>
          </Button>
        )}
      </motion.div>
    </Reorder.Item>
  )
}

export function GrainCards({
  cards = defaultMetrics,
  width = 220,
  corner = 22,
  grain = 0.07,
  speed = 1,
  onReorder,
}: GrainCardsProps): ReactElement {
  const root = useRef<HTMLDivElement>(null)
  const row = useRef<HTMLUListElement>(null)
  const playing = useVisibleMediaMotion(root)
  const instructions = useId()
  const [order, setOrder] = useState<string[]>([])
  const [selected, select] = useState<string | null>(null)
  const [announcement, announce] = useState("")
  const items = orderedMetrics(cards, order)
  const ids = items.map((card) => card.id)
  const before = useRef<string[]>([])
  const draft = useRef<string[]>([])

  // Show the middle card first on narrow displays, with both neighbors in reach.
  useEffect(() => {
    const viewport = root.current
    const track = row.current
    if (!viewport || !track || items.length !== 3) return
    const resize = new ResizeObserver(() => {
      viewport.scrollLeft = (track.offsetWidth - viewport.clientWidth) / 2
    })
    resize.observe(track)
    resize.observe(viewport)
    return () => resize.disconnect()
  }, [items.length])

  function commit(next: string[], id: string): void {
    select(null)
    setOrder(next)
    const result = orderedMetrics(cards, next)
    const position = result.findIndex((card) => card.id === id)
    if (position === -1) return
    announce(`${result[position].label}, ${position + 1} of ${result.length}`)
    onReorder?.(result)
  }

  return (
    <motion.div
      ref={root}
      layoutScroll
      className="@container w-full min-w-0 [scrollbar-width:none] overflow-x-auto overscroll-x-contain"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) select(null)
      }}
    >
      <span className="sr-only" id={instructions}>
        Drag to reorder. Use the left and right arrow keys, or select two cards
        to move the first to the second position.
      </span>
      <Reorder.Group
        ref={row}
        axis="x"
        aria-label="Metrics"
        values={ids}
        onReorder={(next) => {
          // Neighbors slide immediately, but consumers get one update per drop.
          draft.current = next
          setOrder(next)
        }}
        className="isolate mx-auto flex w-max px-8 py-14"
      >
        {items.map((card, index) => (
          <MetricTile
            key={card.id}
            bounds={row}
            card={card}
            index={index}
            count={items.length}
            instructions={instructions}
            width={width}
            corner={corner}
            grain={grain}
            speed={speed}
            playing={playing}
            selected={selected === card.id}
            pick={() => {
              if (!selected || selected === card.id)
                select(selected ? null : card.id)
              else commit(moveCard(ids, selected, index), selected)
            }}
            move={(to) => commit(moveCard(ids, card.id, to), card.id)}
            begin={() => {
              select(null)
              before.current = draft.current = ids
            }}
            end={(cancelled) => {
              if (cancelled) setOrder(before.current)
              else if (
                draft.current.some((id, i) => before.current[i] !== id)
              ) {
                commit(draft.current, card.id)
              }
            }}
          />
        ))}
      </Reorder.Group>
      <span className="sr-only" role="status">
        {announcement}
      </span>
    </motion.div>
  )
}

// Each pass lifts the leading metric over its neighbors. Three passes
// restore the original order, so the loop has no hidden reset.
function demoFrames(index: number) {
  const first = pose(index)
  const frames = {
    x: ["0%"],
    y: [`${first.y}%`],
    scale: [first.scale],
    rotate: [first.angle],
    times: [0],
  }
  const step = 100 * (1 - overlap)
  for (let pass = 0; pass < 3; pass++) {
    const slot = (index + 3 - pass) % 3
    const active = slot === 0
    const destination = active ? 2 : slot - 1
    const from = pose(slot)
    const to = pose(destination)
    const start = active ? 0.27 : slot === 1 ? 0.31 : 0.48
    const end = active ? 0.71 : start + 0.26
    const add = (
      time: number,
      position: number,
      y: number,
      scale: number,
      angle: number
    ): void => {
      frames.times.push((time + pass) / 3)
      frames.x.push(`${(position - index) * step}%`)
      frames.y.push(`${y}%`)
      frames.scale.push(scale)
      frames.rotate.push(angle)
    }
    add(0.12, slot, from.y, from.scale, from.angle)
    if (active) {
      add(start, -0.07, -13, 1.045, -3)
      add(end, destination + 0.07, -12, 1.045, 4)
      add(0.89, destination, to.y + 1, to.scale, to.angle + 0.6)
    } else {
      add(start, slot, from.y, from.scale, from.angle)
      add(end, destination, to.y, to.scale, to.angle)
    }
    add(0.95, destination, to.y, to.scale, to.angle)
    add(1, destination, to.y, to.scale, to.angle)
  }
  return frames
}

const demo = defaultMetrics.map((_, i) => demoFrames(i))

function DemoCard({
  index,
  playing,
}: {
  index: number
  playing: boolean
}): ReactElement {
  const { times, ...frames } = demo[index]
  const rest = pose(index)
  const scale = useMotionValue(rest.scale)
  const x = useMotionValue("0%")
  const side = useTransform(
    x,
    (value) => index - 1 + parseFloat(value) / (100 * (1 - overlap))
  )
  const { contentOffset, ...depth } = useDepth(scale, side)
  const width = 100 / (3 - 2 * overlap)
  return (
    <motion.span
      initial={false}
      className="relative block shrink-0 rounded-[10%/11%]"
      style={{
        width: `${width}%`,
        marginLeft: index ? `${-width * overlap}%` : 0,
        scale,
        x,
        ...depth,
      }}
      animate={
        playing
          ? frames
          : { x: "0%", y: `${rest.y}%`, scale: rest.scale, rotate: rest.angle }
      }
      transition={
        playing
          ? { duration: 9, times, repeat: Infinity, ease: [0.4, 0, 0.28, 1] }
          : { duration: 0 }
      }
    >
      <CardFace
        card={defaultMetrics[index]}
        corner="10% / 11%"
        contentOffset={contentOffset}
        playing={playing}
        grain={0.07}
        speed={1}
      />
    </motion.span>
  )
}

export function GrainCardsThumbnail({
  width = 400,
  loop = false,
}: {
  width?: number
  loop?: boolean
}): ReactElement {
  const root = useRef<HTMLSpanElement>(null)
  const visible = useVisibleMediaMotion(root)
  const playing = visible && loop
  return (
    <span
      ref={root}
      aria-hidden
      className="pointer-events-none isolate flex max-w-full"
      style={{ width }}
    >
      {defaultMetrics.map((card, i) => (
        <DemoCard key={card.id} index={i} playing={playing} />
      ))}
    </span>
  )
}

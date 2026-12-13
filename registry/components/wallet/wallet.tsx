"use client"

import { useRef, useState, type PointerEvent, type ReactElement } from "react"
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react"
import { motion, MotionConfig, useSpring } from "motion/react"
import { Button } from "../../../components/ui/button"
import { useVisibleMediaMotion } from "../../../lib/collection-media"
import { CardFace, type WalletCard } from "./card-face"
import { Leather, type LeatherColor } from "./leather"

export type { WalletCard } from "./card-face"
export type { LeatherColor } from "./leather"

export type WalletProps = {
  initialCards?: readonly WalletCard[]
  leather?: LeatherColor
  width?: number
}

const samples: readonly WalletCard[] = [
  { label: "Visa", last4: "3371", finish: "dark" },
  { label: "Amex", last4: "4811", finish: "light" },
]

// All four layers share the reference's 454 × 412 coordinate space.
const frame =
  "relative isolate block aspect-[454/412] max-w-full select-none @container"
const card = "absolute left-[6.4%] top-0 aspect-[392/248] w-[86.35%]"
const face =
  "block size-full rounded-[4%/6.3%] shadow-[0_0.8cqw_2cqw_#100b1a35,0_0_0.5cqw_#170e2740]"
const pocket =
  "absolute inset-x-0 bottom-0 z-10 w-full drop-shadow-[0_-0.45cqw_0.9cqw_#220e184d] drop-shadow-[0_1.35cqw_1.2cqw_#0005]"
const MotionButton = motion.create(Button)
// Even a zero translation would stack the pressed pocket behind the cards.
const surface =
  "size-full translate-none! border-0 bg-transparent p-0 transition-none hover:bg-transparent dark:hover:bg-transparent"
const cursorSpring = { stiffness: 630, damping: 38, mass: 0.6 }
const pillStyle = [
  "pointer-events-none absolute top-1/2 left-1/2 z-30 inline-flex w-max -translate-1/2 scale-90 items-center gap-[.22em] rounded-full px-[.84em] py-[.5em] opacity-0",
  "border border-white/40 bg-black/45 bg-linear-to-br from-white/15 to-transparent shadow-[0_3px_9px_#1f0b1640,inset_0_1px_1px_#fff3] backdrop-blur-md backdrop-saturate-150",
  "font-sans text-[clamp(12px,5cqw,22px)] leading-tight tracking-tight text-white motion-safe:transition-[opacity,scale] motion-safe:duration-200 group-active/toggle:scale-95",
  "group-focus-visible/toggle:scale-100 group-focus-visible/toggle:opacity-100 group-focus-visible/toggle:outline-2 group-focus-visible/toggle:outline-offset-2",
  "group-[:focus-visible:not(:hover)]/toggle:top-(--clasp) group-[:focus-visible:not(:hover)]/toggle:transform-none! motion-reduce:top-(--clasp)",
  "[@media(hover:none)]:top-(--clasp) [@media(hover:none)]:scale-100 [@media(hover:none)]:opacity-100",
].join(" ")

function Lining({ color }: { color?: LeatherColor }): ReactElement {
  return (
    <span
      aria-hidden
      className="absolute inset-x-[1.32%] bottom-[0.7%] h-[83.5%] drop-shadow-[0_2.6cqw_1.6cqw_#0006] drop-shadow-[0_6cqw_6cqw_#0004]"
    >
      <Leather color={color} />
    </span>
  )
}

const openAngle = -68.5
const demoTransition = {
  duration: 4.8,
  ease: "easeInOut",
  repeat: Infinity,
} as const

/** Decorative only so a preview can safely sit inside a link. */
export function WalletThumbnail({
  width = 190,
  loop = false,
}: {
  width?: number
  loop?: boolean
}): ReactElement {
  const root = useRef<HTMLSpanElement>(null)
  const visible = useVisibleMediaMotion(root)
  const playing = loop && visible
  // Reserve the open width so the cards fit without resizing the tile.
  const spread = loop ? 1.9 : 1
  return (
    <span
      ref={root}
      aria-hidden
      className="flex max-w-full justify-center"
      style={{ width: width * spread }}
    >
      <span className={frame} style={{ width: `${100 / spread}%` }}>
        <Lining />
        {samples.map((data, index) => {
          const closed = cardPosition("closed", index, samples.length)
          const open = cardPosition("open", index, samples.length)
          const poses = [closed, closed, open, open, closed, closed]
          return (
            <motion.span
              key={data.finish}
              className={card}
              initial={false}
              animate={
                playing
                  ? {
                      x: poses.map((pose) => pose.x),
                      y: poses.map((pose) => pose.y),
                    }
                  : closed
              }
              transition={
                playing
                  ? { ...demoTransition, times: [0, 0.29, 0.47, 0.78, 0.95, 1] }
                  : { duration: 0 }
              }
            >
              <span className={face}>
                <CardFace {...data} />
              </span>
            </motion.span>
          )
        })}
        <span className="absolute inset-x-0 bottom-0 z-10 h-[64.56%] perspective-[750cqw] perspective-origin-bottom">
          <motion.span
            className={`${pocket} h-full origin-bottom`}
            initial={false}
            animate={{ rotateX: playing ? [0, 0, openAngle, openAngle, 0] : 0 }}
            transition={
              playing
                ? { ...demoTransition, times: [0, 0.24, 0.4, 0.83, 1] }
                : { duration: 0 }
            }
          >
            <Leather front />
          </motion.span>
        </span>
      </span>
    </span>
  )
}

// A numeric view identifies which card in the visible pair is being inspected.
type View = "closed" | "open" | number
const visibleCount = 2

function cardPosition(
  view: View,
  index: number,
  count: number
): {
  x: string
  y: string
  scale: number
} {
  if (view === "closed") {
    return { x: "0%", y: index === count - 1 ? "23%" : "0%", scale: 1 }
  }
  if (typeof view === "number") {
    return view === index
      ? { x: "0%", y: "-4%", scale: 1.08 }
      : { x: "0%", y: "0%", scale: 0.92 }
  }
  return {
    x: count === 1 ? "0%" : index === 0 ? "54%" : "-54%",
    y: "13%",
    scale: 1,
  }
}

function PaymentCard({
  data,
  index,
  count,
  view,
  setView,
  animate,
}: {
  data: WalletCard
  index: number
  count: number
  view: View
  setView: (next: View) => void
  animate: boolean
}): ReactElement {
  const dragged = useRef(false)
  const selected = view === index
  const hidden = typeof view === "number" && !selected
  const verb =
    view === "closed" ? "Open wallet with" : selected ? "Return" : "Inspect"
  return (
    <motion.div
      inert={hidden}
      className={card}
      style={{ zIndex: selected ? 5 : index + 1 }}
      initial={
        animate && view === "open" ? { x: "0%", y: "34%", scale: 0.9 } : false
      }
      animate={cardPosition(view, index, count)}
    >
      <MotionButton
        variant="ghost"
        aria-label={`${verb} ${data.label} ending in ${data.last4.slice(-4)}`}
        className={`${surface} ${face} pointer-events-auto cursor-grab touch-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:cursor-grabbing`}
        whileHover={animate && view === "open" ? { scale: 1.025 } : undefined}
        whileTap={animate ? { scale: 0.985 } : undefined}
        drag="y"
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={
          animate
            ? { top: selected ? 0.1 : 0.55, bottom: selected ? 0.6 : 0.12 }
            : 0
        }
        dragMomentum={false}
        onPointerDown={() => {
          dragged.current = false
        }}
        onDragStart={() => {
          dragged.current = true
        }}
        onDragEnd={(_, { offset }) => {
          if (offset.y < -20) setView(index)
          if (offset.y > 20) setView(selected ? "open" : "closed")
        }}
        onClick={(event) => {
          if (dragged.current && event.detail !== 0) return
          setView(selected || view === "closed" ? "open" : index)
        }}
      >
        <CardFace {...data} />
      </MotionButton>
    </motion.div>
  )
}

export function Wallet({
  initialCards: cards = samples,
  leather = "brown",
  width = 320,
}: WalletProps): ReactElement {
  const root = useRef<HTMLDivElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const pill = useRef<HTMLSpanElement>(null)
  const x = useSpring(0, cursorSpring)
  const y = useSpring(0, cursorSpring)
  const animate = useVisibleMediaMotion(root)
  const [view, setView] = useState<View>("closed")
  const lastPage = Math.max(0, cards.length - visibleCount)
  const [page, setPage] = useState(lastPage)
  const start = Math.min(page, lastPage)
  const visible = cards.slice(start, start + visibleCount)
  const open = view !== "closed"
  const size = `min(${width}px, 94cqh)`

  function followPointer(event: PointerEvent<HTMLDivElement>): void {
    if (
      !animate ||
      event.pointerType === "touch" ||
      !root.current ||
      !pill.current
    )
      return
    // The outer frame stays still as the wallet folds and the cards spread.
    const bounds = root.current.getBoundingClientRect()
    const halfPill = pill.current.offsetWidth / 2
    const dx = Math.min(
      event.clientX - bounds.left - bounds.width / 2 + halfPill + 14,
      bounds.width / 2 - halfPill
    )
    const dy = event.clientY - bounds.top - bounds.height / 2
    if (event.type === "pointerenter") {
      x.jump(dx)
      y.jump(dy)
    } else {
      x.set(dx)
      y.set(dy)
    }
  }

  return (
    <div
      ref={root}
      role="group"
      aria-label="Wallet"
      className="relative grid max-w-full grid-cols-1 place-items-center select-none"
      style={{ width: width * 1.85 }}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !open) return
        event.preventDefault()
        event.stopPropagation()
        if (view === "open") toggle.current?.focus()
        setView(view === "open" ? "closed" : "open")
      }}
    >
      {/* Reserve the closed height. On narrow screens the pair fits as a unit. */}
      <span
        aria-hidden
        className="col-start-1 row-start-1 aspect-[454/412] max-w-full"
        style={{ width: size }}
      />
      <MotionConfig
        transition={
          animate
            ? { type: "spring", stiffness: 275, damping: 27, mass: 0.95 }
            : { duration: 0 }
        }
      >
        <motion.div
          initial={false}
          animate={{
            width: view === "open" && visible.length === 2 ? "54%" : "100%",
          }}
          style={{ maxWidth: size }}
          className={`${frame} group/wallet col-start-1 row-start-1`}
          onPointerEnter={followPointer}
          onPointerMove={followPointer}
        >
          <Lining color={leather} />
          <Button
            ref={toggle}
            variant="ghost"
            aria-expanded={open}
            aria-label={open ? "Close wallet" : "Open wallet"}
            className={`${surface} group/toggle absolute inset-0 cursor-pointer rounded-[10%] outline-none ${open ? "[--clasp:87%]" : "[--clasp:66%]"}`}
            onClick={() => setView(open ? "closed" : "open")}
          >
            <span className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[58.59cqw] perspective-[750cqw] perspective-origin-bottom">
              <motion.span
                className={`${pocket} pointer-events-auto h-full origin-bottom motion-safe:transition-[filter] motion-safe:duration-300 ${open ? "brightness-[.84]" : ""}`}
                initial={false}
                animate={{ rotateX: open ? openAngle : 0 }}
              >
                <Leather front color={leather} />
              </motion.span>
            </span>
            <motion.span
              ref={pill}
              aria-hidden
              style={{ x, y }}
              className={`${pillStyle} ${open ? "group-hover/toggle:scale-100 group-hover/toggle:opacity-100" : "group-hover/wallet:scale-100 group-hover/wallet:opacity-100"}`}
            >
              <span className="grid">
                <span
                  className={`col-start-1 row-start-1 motion-safe:transition motion-safe:duration-200 ${open ? "-translate-y-1 opacity-0" : ""}`}
                >
                  open
                </span>
                <span
                  className={`col-start-1 row-start-1 motion-safe:transition motion-safe:duration-200 ${open ? "" : "translate-y-1 opacity-0"}`}
                >
                  close
                </span>
              </span>
              <ArrowUpRight
                className={`size-[1em] motion-safe:transition-transform motion-safe:duration-300 ${open ? "rotate-180" : ""}`}
              />
            </motion.span>
          </Button>
          <div
            className={`pointer-events-none absolute inset-0 motion-safe:transition-transform ${open ? "" : "motion-safe:group-hover/wallet:-translate-y-[1.5%]"}`}
          >
            {visible.map((data, index) => (
              <PaymentCard
                key={start + index}
                data={data}
                index={index}
                count={visible.length}
                view={view}
                setView={setView}
                animate={animate}
              />
            ))}
          </div>
          {open && lastPage > 0 && (
            <motion.div
              initial={animate ? { opacity: 0 } : false}
              animate={{ opacity: 1 }}
              className="pointer-events-none absolute inset-x-[11%] top-[87.6%] z-20 flex -translate-y-1/2 items-center justify-between text-white"
            >
              {[-1, 1].map((step) => (
                <Button
                  key={step}
                  variant="ghost"
                  size="icon-lg"
                  aria-label={step < 0 ? "Previous cards" : "Next cards"}
                  className="pointer-events-auto grid size-11 cursor-pointer place-items-center rounded-full hover:bg-white/10 focus-visible:outline-2 disabled:opacity-30"
                  disabled={step < 0 ? !start : start === lastPage}
                  onClick={() => {
                    setPage(start + step)
                    setView("open")
                  }}
                >
                  {step < 0 ? (
                    <ChevronLeft aria-hidden />
                  ) : (
                    <ChevronRight aria-hidden />
                  )}
                </Button>
              ))}
            </motion.div>
          )}
        </motion.div>
      </MotionConfig>
      <span className="sr-only" role="status">
        {cards.length} {cards.length === 1 ? "card" : "cards"}
      </span>
    </div>
  )
}

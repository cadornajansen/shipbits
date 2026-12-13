"use client"

import {
  useEffect,
  useRef,
  type ComponentProps,
  type ReactElement,
} from "react"
import { Button } from "../../../components/ui/button"
import { useVisibleMediaMotion } from "../../../lib/collection-media"
import { Glove, LiquidArt } from "./liquid-art"
import { createStrands, nearestRim, type Point } from "./strands"

export type LiquidVenomButtonProps = Omit<
  ComponentProps<typeof Button>,
  "variant" | "size"
> & {
  width?: number
  strandCount?: number
  /** Maximum stretch in CSS pixels, measured from the nearest edge. */
  reach?: number
}

type Mode = "live" | "demo" | "still"

// The demo only supplies a fingertip. Attachment and recoil use the same
// simulation as a real pointer, with a short rest between passes.
const gesture = [
  [0.35, 296, 111],
  [1.25, 168, 52],
  [2.35, 204, 128],
  [3.45, 278, 112],
  [4.38, 166, 118],
  [5.55, 318, 119],
]

function demoPointer(time: number): Point | null {
  const i = gesture.findIndex(([t]) => t > time)
  if (i <= 0) return null
  const [start, x, y] = gesture[i - 1]
  const [end, nextX, nextY] = gesture[i]
  const progress = (time - start) / (end - start)
  const mix = (1 - Math.cos(Math.PI * progress)) / 2
  return {
    x: x + (nextX - x) * mix,
    y: y + (nextY - y) * mix + 8 * Math.sin(Math.PI * progress),
  }
}

type Contact = { point: Point; reach: number; touch: boolean }

// The space around a button must stay clickable. Observe proximity without
// placing an invisible hit target over adjacent controls.
function trackPointer(
  root: HTMLElement,
  reach: number,
  update: (contact: Contact | null) => void
): () => void {
  const scope = root.closest("[data-venom-preview]")
  let hidden: HTMLElement | null = null
  let previous = ""
  function restore(): void {
    if (hidden && hidden.style.cursor === "none") hidden.style.cursor = previous
    hidden = null
  }
  function leave(): void {
    restore()
    update(null)
  }
  function move(event: PointerEvent): void {
    if (!event.isPrimary || !(event.target instanceof Element)) return
    const target = event.target
    if (scope && !scope.contains(target)) return leave()
    if (
      !root.contains(target) &&
      target.closest(
        "a,button,input,textarea,select,[role=button],[contenteditable]"
      )
    )
      return leave()
    const box = root.getBoundingClientRect()
    if (!box.width) return leave()
    const scale = 240 / box.width
    const point = {
      x: (event.clientX - box.left) * scale,
      y: (event.clientY - box.top) * scale,
    }
    if (nearestRim(point).distance > reach * scale) return leave()
    const touch = event.pointerType === "touch"
    const host = target instanceof HTMLElement ? target : target.parentElement
    if (host !== hidden || touch) restore()
    if (!touch && host && !hidden) {
      hidden = host
      previous = host.style.cursor
      host.style.cursor = "none"
    }
    update({ point, reach: reach * scale, touch })
  }
  function end(event: PointerEvent): void {
    if (
      event.pointerType === "touch" ||
      (!event.relatedTarget && event.type === "pointerout")
    )
      leave()
  }
  const controller = new AbortController()
  const options = { signal: controller.signal, passive: true, capture: true }
  document.addEventListener("pointermove", move, options)
  document.addEventListener("pointerdown", move, options)
  document.addEventListener("pointerout", end, options)
  document.addEventListener("pointerup", end, options)
  document.addEventListener("pointercancel", leave, options)
  window.addEventListener("blur", leave, options)
  window.addEventListener("scroll", leave, options)
  window.addEventListener("resize", leave, options)
  return () => {
    controller.abort()
    restore()
  }
}

function LiquidSurface({
  mode,
  width = 240,
  children = "let’s collaborate",
  strandCount = 12,
  reach = 120,
  disabled,
  onClick,
  className,
  ...props
}: LiquidVenomButtonProps & { mode: Mode }): ReactElement {
  const root = useRef<HTMLSpanElement>(null)
  const ink = useRef<SVGPathElement>(null)
  const fibers = useRef<SVGPathElement>(null)
  const rimLight = useRef<SVGRadialGradientElement>(null)
  const reflection = useRef<SVGGElement>(null)
  const hand = useRef<SVGGElement>(null)
  const ripple = useRef<SVGCircleElement>(null)
  const press = useRef(-Infinity)
  const visible = useVisibleMediaMotion(root)

  useEffect(() => {
    const element = root.current
    const path = ink.current
    const threads = fibers.current
    const rim = rimLight.current
    const glove = hand.current
    const highlight = reflection.current
    const wave = ripple.current
    if (
      !element ||
      !path ||
      !threads ||
      !rim ||
      !glove ||
      !highlight ||
      !wave ||
      !visible ||
      disabled ||
      mode === "still"
    )
      return

    const draw = createStrands(
      Math.min(24, Math.max(1, Math.round(strandCount)))
    )
    let contact: Contact | null = null
    const stop =
      mode === "live"
        ? trackPointer(element, reach, (next) => {
            contact = next
          })
        : undefined
    let last = performance.now()
    let time = 0
    let frame: number
    let lightX = 0
    let lightY = 0
    let rimX = 42
    let rimY = 6
    let retracting = false
    let previousX = 0
    let tilt = 0
    const animate = (now: number): void => {
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000))
      last = now
      time += dt
      const cycle = time % 6
      const demo = mode === "demo"
      const tip = demo ? demoPointer(cycle) : (contact?.point ?? null)
      const follow = 1 - Math.exp(-dt * 7)
      lightX += ((tip ? (tip.x - 120) * 0.065 : 0) - lightX) * follow
      lightY += ((tip ? (tip.y - 36) * 0.016 : 0) - lightY) * follow
      highlight.setAttribute(
        "transform",
        `translate(${lightX + 4 * Math.sin(time * 0.84)} ${lightY})`
      )
      rimX += (Math.min(240, Math.max(0, tip?.x ?? 42)) - rimX) * follow
      rimY += (Math.min(72, Math.max(0, tip?.y ?? 6)) - rimY) * follow
      rim.setAttribute("cx", String(rimX))
      rim.setAttribute("cy", String(rimY))
      if (tip || retracting) {
        const { body, fibers } = draw(
          time,
          dt,
          tip,
          demo ? 95 : (contact?.reach ?? reach)
        )
        path.setAttribute("d", body)
        threads.setAttribute("d", fibers)
        retracting = body.length > 0
      }

      if (tip && !contact?.touch) {
        const speed = (tip.x - previousX) / Math.max(dt, 0.001)
        tilt += (Math.max(-12, Math.min(12, speed * 0.028)) - tilt) * follow
        previousX = tip.x
        const opacity = demo
          ? Math.min(1, (cycle - 0.35) * 4, (5.55 - cycle) * 4)
          : 1
        glove.setAttribute("opacity", String(opacity))
        glove.setAttribute(
          "transform",
          `translate(${tip.x} ${tip.y}) rotate(${8 + tilt})`
        )
      } else {
        glove.setAttribute("opacity", "0")
      }

      const progress = Math.max(0, Math.min(1, (now - press.current) / 450))
      if (progress < 1 || element.style.transform) {
        const squeeze =
          0.045 * Math.sin(progress * Math.PI * 2) * (1 - progress) ** 2
        element.style.transform =
          progress < 1 ? `scale(${1 - squeeze},${1 - 1.5 * squeeze})` : ""
        wave.setAttribute("r", String(15 + 145 * (1 - (1 - progress) ** 2)))
        wave.setAttribute("opacity", String(0.42 * (1 - progress) ** 2))
      }
      frame = requestAnimationFrame(animate)
    }
    frame = requestAnimationFrame(animate)
    return () => {
      cancelAnimationFrame(frame)
      stop?.()
      path.removeAttribute("d")
      threads.removeAttribute("d")
      rim.setAttribute("cx", "42")
      rim.setAttribute("cy", "6")
      glove.setAttribute("opacity", "0")
      highlight.removeAttribute("transform")
      wave.setAttribute("opacity", "0")
      element.style.transform = ""
    }
  }, [disabled, mode, reach, strandCount, visible])

  const label = (
    <span className="pointer-events-none max-w-[85%] truncate text-[9.5cqw] leading-tight font-extrabold tracking-[-0.055em] text-white">
      {children}
    </span>
  )
  return (
    <span
      ref={root}
      style={{ width }}
      className={`@container relative isolate inline-block aspect-[240/72] max-w-full rounded-full align-middle shadow-[0_1px_3px_#01010680,0_8px_20px_-4px_#03041855] select-none ${disabled ? "opacity-50" : ""}`}
    >
      <LiquidArt
        ink={ink}
        fibers={fibers}
        rimLight={rimLight}
        reflection={reflection}
        ripple={ripple}
      />
      {mode === "live" ? (
        <Button
          {...props}
          variant="ghost"
          disabled={disabled}
          className={`absolute inset-0 size-full translate-none! rounded-full border-0 bg-transparent p-0 transition-none hover:bg-transparent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current disabled:opacity-100 dark:hover:bg-transparent ${className ?? ""}`}
          onClick={(event) => {
            press.current = performance.now()
            const box = event.currentTarget.getBoundingClientRect()
            const x = event.detail
              ? ((event.clientX - box.left) * 240) / box.width
              : 120
            const y = event.detail
              ? ((event.clientY - box.top) * 72) / box.height
              : 36
            ripple.current?.setAttribute("cx", String(x))
            ripple.current?.setAttribute("cy", String(y))
            onClick?.(event)
          }}
        >
          {label}
        </Button>
      ) : (
        <span className="absolute inset-0 grid place-items-center">
          {label}
        </span>
      )}
      <Glove hand={hand} />
    </span>
  )
}

export function LiquidVenomButton(props: LiquidVenomButtonProps): ReactElement {
  return <LiquidSurface {...props} mode="live" />
}

export function LiquidVenomThumbnail({
  width = 200,
  loop = false,
}: {
  width?: number
  loop?: boolean
}): ReactElement {
  return (
    <span
      aria-hidden
      className="pointer-events-none flex max-w-full justify-center"
      style={{ width: loop ? width * 1.7 : width }}
    >
      <span
        className={loop ? "flex w-[58.82%] -translate-y-[18%]" : "flex w-full"}
      >
        <LiquidSurface mode={loop ? "demo" : "still"} width={width} />
      </span>
    </span>
  )
}

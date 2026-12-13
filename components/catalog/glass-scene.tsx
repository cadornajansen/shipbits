"use client"

import { Power, RotateCcw } from "lucide-react"
import { cubicBezier } from "motion"
import {
  useEffect,
  useEffectEvent,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
  type ReactElement,
} from "react"
import { playGlassSound } from "@/lib/glass-sound"
import { GlassSurface } from "@/registry/effects/glass/glass-link"
import {
  defaultGlassSettings,
  type GlassSettings,
} from "@/registry/effects/glass/glass-optics"
import { createGlassRenderer } from "@/registry/effects/glass/glass-renderer"
import { GlassGallery } from "./glass-gallery"
import { paintPowerTrack } from "./glass-power-art"
import { GlassSoundButton } from "./glass-sound-button"
import { GlassUtilities } from "./glass-utilities"

const powerGlass: GlassSettings = {
  ...defaultGlassSettings,
  radius: 48,
  depth: 19,
  frost: 0,
  fillOpacity: 3,
  refraction: 92,
  dispersion: 75,
  lightIntensity: 90,
}

export function PublicGlassPreview(): ReactElement {
  return (
    <>
      <GlassScene settings={powerGlass} />
      <GlassUtilities />
      <GlassGallery />
    </>
  )
}

function sizeCanvas(
  canvas: HTMLCanvasElement,
  width: number,
  height: number,
  scale: number
): void {
  const w = Math.max(1, Math.round(width * scale))
  const h = Math.max(1, Math.round(height * scale))
  if (canvas.width !== w) canvas.width = w
  if (canvas.height !== h) canvas.height = h
}

type ThumbPose = { position: number; stretch: number }

function usePowerLens(settings: GlassSettings, pose: ThumbPose) {
  const backdrop = useRef<HTMLCanvasElement>(null)
  const lens = useRef<HTMLCanvasElement>(null)
  const invalidate = useRef<(() => void) | null>(null)
  const inView = useRef(false)
  const [enhanced, setEnhanced] = useState(false)
  const readSettings = useEffectEvent(() => settings)
  useEffect(() => {
    const scene = backdrop.current
    const pane = lens.current
    if (!scene || !pane) return
    const context = scene.getContext("2d")
    if (!context) return

    const plain = matchMedia(
      "(forced-colors: active), (prefers-reduced-transparency: reduce)"
    )
    let renderer: ReturnType<typeof createGlassRenderer> = null
    let triedWebGL = false
    let dirtyBackdrop = true
    let frame = 0

    function draw(): void {
      frame = 0
      if (!scene || !pane || !context) return
      const bounds = scene.getBoundingClientRect()
      const glass = pane.getBoundingClientRect()
      if (!bounds.width || !bounds.height || !glass.width || !glass.height)
        return
      const scale = Math.min(
        window.devicePixelRatio || 1,
        2,
        4096 / Math.max(bounds.width, bounds.height)
      )
      const settings = readSettings()
      if (!triedWebGL && !plain.matches) {
        triedWebGL = true
        renderer = createGlassRenderer(pane)
        dirtyBackdrop = true
      }
      if (dirtyBackdrop) {
        sizeCanvas(scene, bounds.width, bounds.height, scale)
        context.setTransform(
          scene.width / bounds.width,
          0,
          0,
          scene.height / bounds.height,
          0,
          0
        )
        paintPowerTrack(context, bounds.width, bounds.height)
        renderer?.setBackdrop(scene)
        dirtyBackdrop = false
      }
      if (renderer && !plain.matches) {
        sizeCanvas(pane, pane.clientWidth, pane.clientHeight, scale)
        renderer.draw(settings, {
          sceneWidth: bounds.width,
          sceneHeight: bounds.height,
          left: glass.left - bounds.left,
          top: glass.top - bounds.top,
          width: glass.width,
          height: glass.height,
          prismatic: true,
        })
      }
      setEnhanced(Boolean(renderer) && !plain.matches)
    }

    function schedule(repaint = false): void {
      dirtyBackdrop ||= repaint
      if (inView.current && !frame) frame = requestAnimationFrame(draw)
    }
    function refresh(): void {
      schedule(true)
    }
    function loseContext(event: Event): void {
      event.preventDefault()
      renderer = null
      setEnhanced(false)
    }
    function restoreContext(): void {
      triedWebGL = false
      refresh()
    }

    invalidate.current = () => {
      if (inView.current) {
        cancelAnimationFrame(frame)
        draw()
      }
    }

    const resize = new ResizeObserver(refresh)
    resize.observe(scene)
    resize.observe(pane)
    const visibility = new IntersectionObserver(([entry]) => {
      inView.current = entry.isIntersecting
      if (inView.current) schedule()
      else {
        cancelAnimationFrame(frame)
        frame = 0
      }
    })
    visibility.observe(scene.parentElement ?? pane)
    pane.addEventListener("webglcontextlost", loseContext)
    pane.addEventListener("webglcontextrestored", restoreContext)
    window.addEventListener("resize", refresh)
    plain.addEventListener("change", refresh)
    return () => {
      invalidate.current = null
      cancelAnimationFrame(frame)
      resize.disconnect()
      visibility.disconnect()
      pane.removeEventListener("webglcontextlost", loseContext)
      pane.removeEventListener("webglcontextrestored", restoreContext)
      window.removeEventListener("resize", refresh)
      plain.removeEventListener("change", refresh)
      renderer?.dispose()
    }
  }, [])
  useLayoutEffect(() => {
    invalidate.current?.()
  }, [pose, settings])
  return { backdrop, lens, enhanced, inView }
}

const releaseEase = cubicBezier(0.24, 0.04, 0.18, 1)
const settleEase = cubicBezier(0.2, 0.85, 0.28, 1.22)
const pressedStretch = 0.085

function magnetize(position: number): number {
  const edgeDistance = Math.min(position, 100 - position)
  const reach = 18
  if (edgeDistance >= reach) return position
  const t = edgeDistance / reach
  // Match the linear track's slope where the magnetic field ends.
  const distance = reach * t * t * (2 - t)
  return position < 50 ? distance : 100 - distance
}

type ThumbDrag = {
  pointerId: number
  startX: number
  startPosition: number
  travel: number
  lastTime: number
  lastPosition: number
  detent: "start" | "end" | null
}

export function GlassScene({
  settings,
}: {
  settings: GlassSettings
}): ReactElement {
  const [pose, setPose] = useState<ThumbPose>({ position: 0, stretch: 0 })
  const current = useRef(pose)
  const [held, setHeld] = useState(false)
  const [complete, setComplete] = useState(false)
  const input = useRef<HTMLInputElement>(null)
  const replay = useRef<HTMLButtonElement>(null)
  const frame = useRef(0)
  const drag = useRef<ThumbDrag | null>(null)
  const { backdrop, lens, enhanced, inView } = usePowerLens(settings, pose)
  const { position, stretch } = pose
  const thumbStyle = {
    "--stretch": 1 + stretch,
    "--squash": 1 / (1 + stretch),
    borderRadius: settings.radius,
  } as CSSProperties

  useEffect(() => () => cancelAnimationFrame(frame.current), [])
  useEffect(() => {
    if (complete) replay.current?.focus({ preventScroll: true })
  }, [complete])

  function show(next: ThumbPose): void {
    current.current = next
    setPose(next)
  }

  function tween(target: ThumbPose, duration: number): void {
    cancelAnimationFrame(frame.current)
    const from = current.current
    const start = performance.now()
    const reduced = matchMedia("(prefers-reduced-motion: reduce)")
    function step(now: number): void {
      const time = (now - start) / duration
      if (time >= 1 || reduced.matches || !inView.current || document.hidden) {
        show(target)
        return
      }
      const travel = releaseEase(time)
      const distance = target.position - from.position
      // The returning lens elongates in flight and rounds out just before landing.
      const recoil =
        (Math.abs(distance) / 100) * 0.16 * Math.sin(travel * Math.PI)
      show({
        position: from.position + distance * travel,
        stretch:
          from.stretch +
          (target.stretch - from.stretch) * settleEase(time) +
          recoil,
      })
      frame.current = requestAnimationFrame(step)
    }
    step(start)
  }

  function returnToStart(): void {
    drag.current = null
    setHeld(false)
    setComplete(false)
    tween({ position: 0, stretch: 0 }, 200 + current.current.position * 2.4)
  }

  function finish(): void {
    drag.current = null
    setHeld(false)
    tween({ position: 100, stretch: 0 }, 180)
    setComplete(true)
    playGlassSound("confirm")
  }

  function beginDrag(event: PointerEvent<HTMLInputElement>): void {
    event.preventDefault()
    if (!event.isPrimary || event.button !== 0 || !lens.current) return
    const bounds = lens.current.getBoundingClientRect()
    if (
      event.clientX < bounds.left ||
      event.clientX > bounds.right ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom
    )
      return

    const range = event.currentTarget
    const startPosition = current.current.position
    drag.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startPosition,
      travel: Math.max(
        1,
        range.getBoundingClientRect().width - lens.current.clientWidth
      ),
      lastTime: event.timeStamp,
      lastPosition: startPosition,
      detent: startPosition < 8 ? "start" : startPosition > 92 ? "end" : null,
    }
    range.focus({ preventScroll: true })
    range.setPointerCapture(event.pointerId)
    setComplete(false)
    setHeld(true)
    tween({ position: startPosition, stretch: pressedStretch }, 120)
    playGlassSound("grab")
  }

  function moveDrag(event: PointerEvent<HTMLInputElement>): number {
    const gesture = drag.current
    if (!gesture || gesture.pointerId !== event.pointerId)
      return current.current.position
    const offset = event.clientX - gesture.startX
    const raw = Math.max(
      0,
      Math.min(100, gesture.startPosition + (offset / gesture.travel) * 100)
    )
    const distance = Math.abs(raw - gesture.lastPosition)
    if (!distance) return raw
    const dt = Math.max(8, event.timeStamp - gesture.lastTime)
    const speed = (distance * gesture.travel) / (100 * dt)
    gesture.lastTime = event.timeStamp
    gesture.lastPosition = raw
    if (raw > 14 && raw < 86) gesture.detent = null
    const nextDetent = raw <= 8 ? "start" : raw >= 92 ? "end" : null
    if (nextDetent && nextDetent !== gesture.detent) {
      gesture.detent = nextDetent
      playGlassSound("tick")
    }

    const desiredStretch = pressedStretch + Math.min(0.19, speed * 0.1)
    const response = 1 - Math.exp(-dt / 34)
    const stretch =
      current.current.stretch +
      (desiredStretch - current.current.stretch) * response
    show({ position: raw, stretch })
    tween({ position: raw, stretch: pressedStretch }, 165)
    return raw
  }

  function cancelDrag(event: PointerEvent<HTMLInputElement>): void {
    if (drag.current?.pointerId !== event.pointerId) return
    playGlassSound("release")
    returnToStart()
  }
  return (
    <section
      aria-label="Power off preview"
      data-renderer={enhanced ? "webgl2" : "fallback"}
      className="relative isolate grid min-h-[250px] min-w-0 place-items-center overflow-hidden rounded-2xl bg-[#191919] px-5 py-14 shadow-(--site-ring) sm:min-h-[322px]"
    >
      <div className="absolute top-3 right-3 z-20 sm:top-4 sm:right-4">
        <GlassSoundButton />
      </div>
      <div className="relative w-full max-w-[360px]">
        <div className="relative isolate h-[76px] w-full overflow-hidden rounded-full bg-[#85919c] shadow-[0_2px_12px_#0002,inset_0_1px_1px_#ffffff40] [--thumb:64px] sm:h-[90px] sm:[--thumb:78px]">
          <span
            aria-hidden="true"
            className="absolute inset-y-0 right-4 left-[var(--thumb)] grid place-items-center text-lg font-semibold text-zinc-900 sm:text-2xl"
          >
            slide to power off
          </span>
          <canvas
            aria-hidden="true"
            data-glass-scene=""
            ref={backdrop}
            className="pointer-events-none absolute inset-0 size-full forced-colors:hidden"
          />
          <input
            ref={input}
            type="range"
            min={0}
            max={100}
            step={1}
            value={Math.round(position)}
            aria-label="Slide to power off"
            aria-valuetext={
              complete ? "Powered off" : Math.round(position) + "%"
            }
            onChange={(event) => {
              if (drag.current) return
              cancelAnimationFrame(frame.current)
              const value = event.currentTarget.valueAsNumber
              show({ position: value, stretch: 0 })
              if (value === 100) {
                finish()
                return
              }
              setComplete(false)
              if (value % 25 === 0) playGlassSound("tick")
            }}
            onPointerDown={beginDrag}
            onPointerMove={moveDrag}
            onPointerUp={(event) => {
              if (drag.current?.pointerId !== event.pointerId) return
              // A fast flick may deliver its final coordinate only on pointerup.
              if (Math.round(moveDrag(event)) === 100) finish()
              else cancelDrag(event)
            }}
            onPointerCancel={cancelDrag}
            onLostPointerCapture={cancelDrag}
            onKeyDown={(event) => {
              if (event.key === "Escape" && (drag.current || position > 0)) {
                playGlassSound("release")
                returnToStart()
              }
            }}
            className="peer absolute inset-y-0 left-[6px] z-10 m-0 h-full w-[calc(100%-12px)] cursor-grab touch-pan-y appearance-none opacity-0 active:cursor-grabbing [&::-moz-range-thumb]:size-(--thumb) [&::-moz-range-thumb]:border-0 [&::-webkit-slider-thumb]:size-(--thumb) [&::-webkit-slider-thumb]:appearance-none"
          />
          <div className="pointer-events-none absolute inset-x-[calc(6px+var(--thumb)/2)] inset-y-[6px] peer-focus-visible:[&>div]:outline-2 peer-focus-visible:[&>div]:outline-offset-2 peer-focus-visible:[&>div]:outline-white">
            <div
              className="absolute top-0 size-(--thumb) -translate-x-1/2 rounded-full"
              style={{ left: magnetize(position) + "%" }}
            >
              <div
                style={thumbStyle}
                className="relative grid size-full place-items-center overflow-hidden shadow-[0_1px_4px_#0003] motion-safe:[transform:scale(var(--stretch),var(--squash))] forced-colors:border"
              >
                <canvas
                  ref={lens}
                  data-glass-lens=""
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 size-full rounded-[inherit]"
                  style={{ visibility: enhanced ? "visible" : "hidden" }}
                />
                <GlassSurface
                  settings={settings}
                  refractionMode={enhanced ? "off" : "auto"}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-[inherit] bg-white motion-safe:transition-opacity motion-safe:duration-100"
                  style={{ opacity: held || position > 0 ? 0.08 : 0.96 }}
                />
                <Power
                  aria-hidden="true"
                  strokeWidth={2.5}
                  className="relative size-[38%] text-[#ef2826] drop-shadow-[0_0_1px_#fff9] forced-colors:text-[ButtonText]"
                />
              </div>
            </div>
          </div>
        </div>
        <div aria-live="polite" className="sr-only">
          {complete ? "Power off preview complete." : ""}
        </div>
        {complete && (
          <button
            type="button"
            ref={replay}
            aria-label="Replay power slider"
            onClick={() => {
              playGlassSound("tap")
              returnToStart()
              input.current?.focus({ preventScroll: true })
            }}
            className="absolute top-full left-1/2 mt-4 inline-flex -translate-x-1/2 cursor-pointer items-center gap-1.5 rounded-full bg-black/35 px-3 py-1.5 text-sm font-medium text-white focus-visible:outline-2"
          >
            <RotateCcw size={14} aria-hidden="true" />
            Replay
          </button>
        )}
      </div>
    </section>
  )
}

"use client"

import {
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  Minus,
  Plus,
  RotateCcw,
  Search,
} from "lucide-react"
import Image from "next/image"
import { useId, useRef, useState, type ReactElement } from "react"
import { playGlassSound } from "@/lib/glass-sound"
import { GlassSurface } from "@/registry/effects/glass/glass-link"
import { monoIcons } from "@/registry/icons/mono/mono-icons"

const stage =
  "grid min-h-72 min-w-0 place-items-center rounded-3xl bg-[#191919] px-5 py-9 text-white shadow-(--site-ring)"
const press =
  "cursor-pointer rounded-full outline-offset-4 focus-visible:outline-2 disabled:cursor-default disabled:opacity-30 motion-safe:transition-[scale,color,background-color] motion-safe:duration-300 motion-safe:ease-[cubic-bezier(.22,.9,.24,1.18)] motion-safe:enabled:hover:scale-[1.035] motion-safe:enabled:active:scale-[.92]"

function Lens({ radius = 20 }: { radius?: number }): ReactElement {
  return (
    <GlassSurface
      aria-hidden="true"
      settings={{
        radius,
        depth: 10,
        frost: 1,
        dispersion: 70,
        refraction: 82,
        tint: "#ffffff",
        fillOpacity: 9,
      }}
      className="pointer-events-none absolute inset-0 min-h-0"
    />
  )
}

const curves = [
  { name: "Drift", points: [0.22, 0.65, 0.36, 1] },
  { name: "Snap", points: [0.16, 1, 0.18, 1] },
  { name: "Lift", points: [0.65, -0.25, 0.22, 1.22] },
] as const

function MotionCurve(): ReactElement {
  const [index, setIndex] = useState(0)
  const group = useId()
  const bead = useRef<HTMLDivElement>(null)
  const { points } = curves[index]
  const [x1, y1, x2, y2] = points
  const line = `M 8 78 C ${8 + x1 * 224} ${78 - y1 * 64} ${8 + x2 * 224} ${78 - y2 * 64} 232 14`

  function play(index: number): void {
    const node = bead.current
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return
    node.getAnimations().forEach((animation) => animation.cancel())
    node.animate([{ left: "0%" }, { left: "100%" }], {
      duration: 850,
      easing: `cubic-bezier(${curves[index].points.join(",")})`,
    })
  }

  return (
    <section aria-label="Motion curve preview" className={stage}>
      <div className="w-full max-w-64">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium">Motion curve</h3>
          <button
            type="button"
            aria-label="Replay easing"
            title="Replay easing"
            className={`${press} grid size-8 place-items-center bg-white/8 hover:bg-white/15`}
            onClick={() => {
              playGlassSound("tap")
              play(index)
            }}
          >
            <RotateCcw size={14} aria-hidden="true" />
          </button>
        </div>
        <div className="relative my-3">
          <svg
            viewBox="0 0 240 90"
            className="block w-full"
            role="img"
            aria-label={`${curves[index].name} cubic Bézier curve, ${points.join(", ")}`}
          >
            <path
              d="M8 14H232 M8 46H232 M8 78H232 M8 14V78 M64 14V78 M120 14V78 M176 14V78 M232 14V78"
              fill="none"
              stroke="currentColor"
              strokeOpacity=".09"
              strokeDasharray="2 4"
            />
            <path
              d={line}
              fill="none"
              stroke="#8fe1c1"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="8" cy="78" r="3" fill="#8fe1c1" />
            <circle cx="232" cy="14" r="3" fill="#8fe1c1" />
          </svg>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-2 inset-y-0"
          >
            <div
              ref={bead}
              className="absolute inset-y-0 left-full w-5 -translate-x-1/2"
            >
              <Lens radius={10} />
            </div>
          </div>
        </div>
        <fieldset className="relative grid grid-cols-3 rounded-full bg-[#252525]">
          <legend className="sr-only">Easing curve</legend>
          <div
            aria-hidden="true"
            style={{ transform: `translateX(${index * 100}%)` }}
            className="pointer-events-none absolute inset-y-0 left-0 w-1/3 motion-safe:transition-transform motion-safe:duration-400 motion-safe:ease-[cubic-bezier(.2,.9,.23,1.15)]"
          >
            <Lens />
          </div>
          {curves.map((curve, i) => (
            <label
              key={curve.name}
              className="relative cursor-pointer rounded-full py-2 text-center text-xs text-white/60 has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2"
            >
              <input
                className="sr-only"
                type="radio"
                name={group}
                checked={i === index}
                onChange={() => {
                  setIndex(i)
                  playGlassSound("tick")
                  play(i)
                }}
              />
              {curve.name}
            </label>
          ))}
        </fieldset>
      </div>
    </section>
  )
}

const afterglow = ["#21315e", "#4357a8", "#8279c9", "#c799bf", "#f1c3a5"]

function PaletteBookmark(): ReactElement {
  const [saved, setSaved] = useState(false)
  const bookmark = useRef<HTMLButtonElement>(null)

  function changeSaved(next: boolean): void {
    setSaved(next)
    playGlassSound(next ? "confirm" : "off")
  }

  return (
    <section aria-label="Palette collection preview" className={stage}>
      <div className="relative w-full max-w-64">
        <div className="relative overflow-hidden rounded-[20px] bg-[#242424] ring-1 ring-white/8 ring-inset">
          <ul aria-label="Afterglow color swatches" className="flex h-24">
            {afterglow.map((hex) => (
              <li
                key={hex}
                title={hex}
                className="flex-1"
                style={{ backgroundColor: hex }}
              >
                <span className="sr-only">{hex}</span>
              </li>
            ))}
          </ul>
          <div className="absolute top-2.5 right-2.5 size-9">
            <Lens />
            <button
              type="button"
              ref={bookmark}
              aria-label="Save Afterglow palette"
              aria-pressed={saved}
              onClick={() => changeSaved(!saved)}
              className={`${press} relative grid size-full place-items-center text-zinc-900 hover:bg-white/20`}
            >
              <Bookmark
                size={17}
                aria-hidden="true"
                className="[[aria-pressed=true]_&]:fill-current"
              />
            </button>
          </div>
          <div className="flex items-baseline justify-between gap-2 px-4 py-3">
            <h3 className="font-medium tracking-tight">Afterglow</h3>
            <span className="font-mono text-[11px] text-white/55">
              5 colors
            </span>
          </div>
        </div>
        <div
          data-visible={saved}
          className="absolute inset-x-0 top-full mx-auto mt-3 flex h-8 w-max items-center justify-center gap-2 rounded-full bg-white/6 px-3 text-xs opacity-0 data-[visible=true]:opacity-100 motion-safe:translate-y-1 motion-safe:scale-95 motion-safe:transition-[opacity,translate,scale] motion-safe:duration-300 motion-safe:ease-[cubic-bezier(.18,.9,.2,1.12)] motion-safe:data-[visible=true]:translate-y-0 motion-safe:data-[visible=true]:scale-100"
        >
          <span
            role="status"
            className="inline-flex items-center gap-1.5 text-white/70"
          >
            {saved && (
              <>
                <Check
                  aria-hidden="true"
                  size={13}
                  className="text-emerald-300"
                />{" "}
                Saved to swatches
              </>
            )}
          </span>
          {saved && (
            <button
              type="button"
              className={`${press} px-2 py-1 font-medium hover:bg-white/10`}
              onClick={() => {
                changeSaved(false)
                bookmark.current?.focus()
              }}
            >
              Undo
            </button>
          )}
        </div>
      </div>
    </section>
  )
}

function IconFinder(): ReactElement {
  const [query, setQuery] = useState("")
  const [page, setPage] = useState(0)
  const matches = monoIcons.filter((icon) =>
    icon.label.toLowerCase().includes(query.trim().toLowerCase())
  )
  const start = page * 3
  const visible = matches.slice(start, start + 3)

  function changePage(next: number): void {
    setPage(next)
    playGlassSound("tick")
  }

  return (
    <section aria-label="Mono icon finder preview" className={stage}>
      <div className="w-full max-w-64">
        <h3 className="mb-3 text-sm font-medium">Mono icons</h3>
        <label className="relative flex h-10 items-center gap-2 rounded-full px-3 has-focus-visible:outline-2 has-focus-visible:outline-offset-2">
          <Lens />
          <Search
            size={15}
            aria-hidden="true"
            className="relative shrink-0 text-white/65"
          />
          <input
            type="search"
            aria-label="Search Mono icons"
            placeholder="Find an icon"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setPage(0)
            }}
            className="relative min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-white/55"
          />
        </label>
        <div className="mt-2 grid min-h-17 grid-cols-3 gap-1.5">
          {visible.map((icon) => (
            <a
              key={icon.name}
              href={icon.href}
              download={`mono-${icon.name}.svg`}
              aria-label={`Download ${icon.label} SVG`}
              onClick={() => playGlassSound("confirm")}
              className="group relative flex min-w-0 flex-col items-center justify-center gap-1 rounded-xl bg-white/5 px-1 text-white/75 outline-offset-2 hover:bg-white/10 focus-visible:outline-2 motion-safe:transition-[scale,background-color] motion-safe:duration-200 motion-safe:ease-[cubic-bezier(.2,.85,.22,1.15)] motion-safe:active:scale-95"
            >
              <Image
                unoptimized
                src={icon.href}
                width={26}
                height={26}
                alt=""
              />
              <span className="max-w-full truncate text-[11px]">
                {icon.label}
              </span>
              <Download
                aria-hidden="true"
                size={11}
                className="absolute top-1.5 right-1.5 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
              />
            </a>
          ))}
          {!matches.length && (
            <p className="col-span-3 self-center text-center text-xs text-white/65">
              No matching icons
            </p>
          )}
        </div>
        <div className="mt-2 flex items-center text-xs text-white/55">
          <span aria-live="polite" className="flex-1 tabular-nums">
            {matches.length > 0 &&
              `${start + 1}–${start + visible.length} of ${matches.length}`}
          </span>
          <button
            type="button"
            aria-label="Previous icons"
            disabled={!page}
            onClick={() => changePage(page - 1)}
            className={`${press} grid size-8 place-items-center hover:bg-white/10`}
          >
            <ChevronLeft size={15} />
          </button>
          <button
            type="button"
            aria-label="Next icons"
            disabled={start + 3 >= matches.length}
            onClick={() => changePage(page + 1)}
            className={`${press} grid size-8 place-items-center hover:bg-white/10`}
          >
            <ChevronRight size={15} />
          </button>
        </div>
      </div>
    </section>
  )
}

const typeSizes = [32, 40, 48, 56, 64, 72, 80] as const

function TypeSpecimen(): ReactElement {
  const [index, setIndex] = useState(3)
  function changeSize(next: number): void {
    setIndex(next)
    playGlassSound("tick")
  }
  return (
    <section aria-label="Type specimen preview" className={stage}>
      <div className="w-full max-w-64">
        <h3 className="text-sm font-medium">Type specimen</h3>
        <div className="relative my-3 grid h-28 items-center overflow-hidden text-center">
          <span
            aria-label="Type sample, Ag"
            style={{ fontSize: typeSizes[index] }}
            className="relative font-serif leading-[1.2] tracking-tight text-[#e9dbbf] motion-safe:transition-[font-size] motion-safe:duration-300 motion-safe:ease-[cubic-bezier(.2,.85,.22,1.12)]"
          >
            <span
              aria-hidden="true"
              className="relative inline-block size-0 align-baseline"
            >
              <span className="absolute inset-x-[-18rem] bottom-[.66em] border-t border-dashed border-[#c5b497]/20" />
              <span className="absolute inset-x-[-18rem] top-0 border-t border-dashed border-[#c5b497]/55" />
            </span>
            <span className="relative">Ag</span>
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xs text-white/65">Font size</span>
          <div
            role="group"
            aria-label="Font size"
            className="relative isolate flex items-center rounded-full"
          >
            <Lens />
            <button
              type="button"
              aria-label="Decrease font size"
              disabled={!index}
              onClick={() => changeSize(index - 1)}
              className={`${press} relative grid size-9 place-items-center enabled:hover:bg-white/10`}
            >
              <Minus size={14} />
            </button>
            <output className="relative w-12 text-center font-mono text-xs tabular-nums">
              {typeSizes[index]} px
            </output>
            <button
              type="button"
              aria-label="Increase font size"
              disabled={index === typeSizes.length - 1}
              onClick={() => changeSize(index + 1)}
              className={`${press} relative grid size-9 place-items-center enabled:hover:bg-white/10`}
            >
              <Plus size={14} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export function GlassGallery(): ReactElement {
  return (
    <div className="grid min-w-0 gap-4 md:grid-cols-2">
      <MotionCurve />
      <PaletteBookmark />
      <IconFinder />
      <TypeSpecimen />
    </div>
  )
}

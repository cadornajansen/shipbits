"use client"

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type PointerEvent,
  type ReactElement,
} from "react"
import { Check, ChevronDown, Pipette } from "lucide-react"
import { Button } from "../../../components/ui/button"
import { Input } from "../../../components/ui/input"
import { RadioGroup, RadioGroupItem } from "../../../components/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
} from "../../../components/ui/select"
import { Slider } from "../../../components/ui/slider"
import { useVisibleMediaMotion } from "../../../lib/collection-media"

type Color = { hue: number; saturation: number; value: number }
type Format = "Hex" | "RGB" | "HSV"
type Dropper = new () => { open: () => Promise<{ sRGBHex: string }> }
type PickerProps = {
  width?: number
  speed?: number
  demo?: boolean
  defaultColor?: string
  onColorChange?: (hex: string) => void
}

const palettes = {
  "Last Colors": [
    "#407EF4",
    "#FF7316",
    "#8F4DF2",
    "#B65AF2",
    "#F0484D",
    "#14B887",
    "#EBAE13",
    "#E63A93",
    "#F49B17",
    "#11AEE6",
    "#1BB288",
    "#8BC916",
    "#0BC1C9",
    "#05AF73",
    "#F1275B",
    "#DF41DE",
  ],
  Pastels: [
    "#B3CEFF",
    "#FFD3B0",
    "#D6BAFF",
    "#E8BCFA",
    "#FFAFAF",
    "#A4ECD4",
    "#FFE6A4",
    "#FFACCC",
    "#FFCF95",
    "#ABE5F6",
    "#A3D6C5",
    "#CFEE9D",
    "#9FEEED",
    "#BAF5BC",
    "#FFADBD",
    "#FCC0F7",
  ],
  Grayscale: Array.from(
    { length: 16 },
    (_, i) =>
      "#" + (255 - 17 * i).toString(16).padStart(2, "0").repeat(3).toUpperCase()
  ),
}
const sampleColors = ["#1080E6", "#914CEF", "#EF5E89", "#F99941", "#27B78B"]
const clip = (value: number) => Math.max(0, Math.min(100, value))
const byte = (value: number) =>
  Math.round(value).toString(16).padStart(2, "0").toUpperCase()

function fromRGB(
  red: number,
  green: number,
  blue: number,
  previousHue = 0
): Color {
  const max = Math.max(red, green, blue)
  const delta = max - Math.min(red, green, blue)
  // A neutral swatch has no hue. Keep the slider in place until saturation returns.
  let hue = previousHue
  if (delta) {
    const offset =
      max === red
        ? (green - blue) / delta
        : max === green
          ? 2 + (blue - red) / delta
          : 4 + (red - green) / delta
    hue = (offset * 60 + 360) % 360
  }
  return {
    hue,
    saturation: max ? (100 * delta) / max : 0,
    value: (max * 100) / 255,
  }
}

function toRGB({ hue, saturation, value }: Color): number[] {
  return [5, 3, 1].map((offset) => {
    const k = (hue / 60 + offset) % 6
    return Math.round(
      (value / 100) *
        (1 - (saturation / 100) * Math.max(0, Math.min(1, k, 4 - k))) *
        255
    )
  })
}

function hex(color: Color): string {
  return "#" + toRGB(color).map(byte).join("")
}

function parse(
  text: string,
  format: Format = "Hex",
  previousHue = 0
): Color | null {
  if (format === "Hex") {
    const digits = text.trim().replace(/^#/, "")
    if (!/^(?:[\da-f]{3}|[\da-f]{6})$/i.test(digits)) return null
    const code = parseInt(
      digits.length === 3 ? digits.replace(/./g, "$&$&") : digits,
      16
    )
    return fromRGB(code >> 16, (code >> 8) & 255, code & 255, previousHue)
  }
  if (!/^\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}$/.test(text.trim())) return null
  const [a, b, c] = text.split(",").map(Number)
  if (format === "RGB")
    return Math.max(a, b, c) <= 255 ? fromRGB(a, b, c, previousHue) : null
  return a <= 360 && b <= 100 && c <= 100
    ? { hue: a, saturation: b, value: c }
    : null
}

const field =
  "h-[10.5cqw]! min-w-0 rounded-full border border-black/10 bg-white! text-[4.1cqw]! font-medium text-[#414144] shadow-[inset_0_0_0_.5px_#0000000b,0_1px_2px_#00000005] focus-visible:ring-2 focus-visible:ring-blue-400/50"

function Choice<T extends string>({
  label,
  value,
  choices,
  change,
  demo,
}: {
  label: string
  value: T
  choices: T[]
  change: (value: T) => void
  demo: boolean
}): ReactElement {
  const host = useRef<HTMLElement | null>(null)
  const style =
    field +
    " flex w-full items-center justify-between gap-0.5 px-[4cqw] py-0 hover:bg-neutral-50! [&_svg]:size-[4.5cqw] [&_svg]:text-neutral-500"
  if (demo)
    return (
      <span className={style}>
        {value}
        <ChevronDown />
      </span>
    )
  return (
    <Select
      value={value}
      onValueChange={(next) => {
        if (next !== null) change(next)
      }}
    >
      <SelectTrigger
        ref={(trigger) => {
          host.current =
            trigger?.closest("dialog") ?? trigger?.ownerDocument.body ?? null
        }}
        aria-label={label}
        className={style}
      >
        {value}
      </SelectTrigger>
      <SelectContent
        container={host}
        align="start"
        alignItemWithTrigger={false}
        sideOffset={6}
        className="rounded-2xl bg-white text-neutral-800 shadow-lg ring-black/10 [--accent-foreground:#171717] motion-reduce:animate-none!"
      >
        <SelectGroup>
          {choices.map((choice) => (
            <SelectItem
              key={choice}
              value={choice}
              className="h-8 rounded-xl pl-3 text-[13px] focus:bg-black/5 focus:text-neutral-950"
            >
              {choice}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}

function Editor({
  label,
  value,
  commit,
  demo,
}: {
  label: string
  value: string
  commit: (text: string) => boolean
  demo: boolean
}): ReactElement {
  const [draft, setDraft] = useState<string | null>(null)
  const [invalid, setInvalid] = useState(false)
  const style =
    field + " grid place-items-center px-[1cqw] text-center tabular-nums"
  if (demo) return <span className={style}>{value}</span>
  return (
    <Input
      aria-label={label}
      aria-invalid={invalid}
      className={style}
      value={draft ?? value}
      onFocus={(event) => event.currentTarget.select()}
      onChange={(event) => {
        setDraft(event.currentTarget.value)
        setInvalid(false)
      }}
      onBlur={() => {
        if (draft !== null) commit(draft)
        setDraft(null)
        setInvalid(false)
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && draft !== null) {
          event.preventDefault()
          event.stopPropagation()
          setDraft(null)
          setInvalid(false)
        }
        if (event.key === "Enter") {
          event.preventDefault()
          if (draft === null) return
          const valid = commit(draft)
          setInvalid(!valid)
          if (valid) setDraft(null)
        }
      }}
    />
  )
}

const rainbow = "linear-gradient(to right,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)"
const checker =
  "repeating-conic-gradient(#c1c4c9 0 25%,#fff 0 50%) 0 0 / 2.25cqw 2.25cqw"
const trackStyle =
  "absolute inset-x-0 top-1/2 h-[3.5cqw] -translate-y-1/2 rounded-full shadow-[inset_0_1px_2px_#0002]"
const thumbStyle =
  "size-[5.3cqw]! rounded-full border-[.8cqw] border-white shadow-[0_1px_4px_#0003]"

function Channel({
  label,
  background,
  tint,
  value,
  max,
  change,
  commit,
  demo,
  duration,
}: {
  label: string
  background: string
  tint: string
  value: number
  max: number
  change: (n: number) => void
  commit?: (n: number) => void
  demo: boolean
  duration: number
}): ReactElement {
  return (
    <div className="relative flex h-[8cqw] w-full items-center">
      <div className={trackStyle} style={{ background }} />
      {demo ? (
        <div
          className={
            thumbStyle +
            " absolute -translate-x-1/2 transition-[left,background-color] ease-in-out"
          }
          style={{
            left: `${(100 * value) / max}%`,
            backgroundColor: tint,
            transitionDuration: `${duration}s`,
          }}
        />
      ) : (
        <Slider
          max={max}
          value={[value]}
          step={1}
          thumbAlignment="center"
          thumbLabel={label}
          className="relative cursor-pointer [&_[data-slot=slider-range]]:bg-transparent [&_[data-slot=slider-thumb]]:size-[5.3cqw] [&_[data-slot=slider-thumb]]:border-[.8cqw] [&_[data-slot=slider-thumb]]:border-white [&_[data-slot=slider-thumb]]:bg-[var(--picker-tint)] [&_[data-slot=slider-thumb]]:shadow-[0_1px_4px_#0003] [&_[data-slot=slider-thumb]]:ring-blue-400/40 [&_[data-slot=slider-track]]:bg-transparent [&>div]:h-[8cqw]"
          style={{ "--picker-tint": tint } as React.CSSProperties}
          onValueChange={(next) => change(Array.isArray(next) ? next[0] : next)}
          onValueCommitted={(next) =>
            commit?.(Array.isArray(next) ? next[0] : next)
          }
        />
      )}
    </div>
  )
}

function subscribe(): () => void {
  return () => {}
}

export function ColorPicker({
  width = 296,
  speed = 1,
  demo = false,
  defaultColor = sampleColors[0],
  onColorChange,
}: PickerProps): ReactElement {
  const root = useRef<HTMLDivElement>(null)
  const [selection, setSelection] = useState<Color>(
    () => parse(defaultColor) ?? parse(sampleColors[0])!
  )
  const [format, setFormat] = useState<Format>("Hex")
  const [palette, setPalette] = useState<keyof typeof palettes>("Last Colors")
  const [recent, setRecent] = useState(palettes["Last Colors"])
  const [opacity, setOpacity] = useState(100)
  const [step, setStep] = useState(0)
  const playing = useVisibleMediaMotion(root)
  const rate = Math.max(0.5, Math.min(2, speed))
  const color = demo && playing ? parse(sampleColors[step])! : selection
  const { saturation, value, hue } = color
  const code = hex(color)
  const duration = demo && playing ? 0.73 / rate : 0
  const tint = `hsl(${hue} 100% 50%)`
  const display =
    format === "Hex"
      ? code
      : format === "RGB"
        ? toRGB(color).join(",")
        : [hue, saturation, value].map(Math.round).join(",")
  const swatches = palette === "Last Colors" ? recent : palettes[palette]
  const supported = useSyncExternalStore(
    subscribe,
    () => "EyeDropper" in window,
    () => false
  )

  useEffect(() => {
    if (!demo || !playing) return
    const timer = window.setInterval(
      () => setStep((i) => (i + 1) % sampleColors.length),
      1900 / rate
    )
    return () => window.clearInterval(timer)
  }, [demo, playing, rate])

  function remember(next: Color): void {
    const rgb = hex(next)
    setRecent((previous) =>
      [rgb, ...previous.filter((v) => v !== rgb)].slice(0, 16)
    )
  }
  function choose(next: Color, save = false, alpha = opacity): void {
    setSelection(next)
    setOpacity(alpha)
    onColorChange?.(hex(next) + (alpha < 100 ? byte((255 * alpha) / 100) : ""))
    if (save) remember(next)
  }
  function move(event: PointerEvent<HTMLElement>, save = false): void {
    const bounds = event.currentTarget.getBoundingClientRect()
    // Keep the thumb inside the rounded field, including at pure white and black.
    const inset = bounds.width * 0.05
    choose(
      {
        hue,
        saturation: clip(
          (100 * (event.clientX - bounds.left - inset)) /
            (bounds.width - 2 * inset)
        ),
        value: clip(
          100 -
            (100 * (event.clientY - bounds.top - inset)) /
              (bounds.height - 2 * inset)
        ),
      },
      save
    )
  }
  async function sample(): Promise<void> {
    const { EyeDropper } = window as Window & { EyeDropper?: Dropper }
    if (!EyeDropper) return
    try {
      const result = await new EyeDropper().open()
      const next = parse(result.sRGBHex, "Hex", hue)
      if (next) choose(next, true)
    } catch {
      // The native picker rejects the operation when dismissed with Escape.
    }
  }

  const area =
    "relative block h-[47cqw] w-full touch-none cursor-crosshair rounded-[7.2cqw] p-0 shadow-[inset_0_0_0_1px_#00000006] focus-visible:ring-blue-500"
  const gradient = {
    backgroundColor: tint,
    backgroundImage:
      "linear-gradient(transparent 4.5cqw,#000 calc(100% - 4.5cqw)),linear-gradient(to right,#fff 5%,transparent 95%)",
    transitionDuration: `${duration}s`,
  }
  const cursor = (
    <span
      aria-hidden
      className={
        thumbStyle +
        " pointer-events-none absolute -translate-1/2 transition-[left,top] ease-in-out"
      }
      style={{
        left: `${5 + 0.9 * saturation}%`,
        top: `${4.5 + 38 * (1 - value / 100)}cqw`,
        backgroundColor: code,
        transitionDuration: `${duration}s`,
      }}
    />
  )
  const pipette = <Pipette className="size-[7.5cqw]!" strokeWidth={2.25} />
  const square =
    "size-[5.5cqw] rounded-[1.35cqw] border border-black/15 shadow-[inset_0_0_0_.5px_#0001]"
  const grid = "grid grid-cols-8 justify-items-center gap-x-[2cqw] gap-y-[5cqw]"
  return (
    <div
      ref={root}
      className="@container max-w-full"
      style={{ width }}
      aria-hidden={demo || undefined}
    >
      <div className="flex flex-col gap-[3.4cqw] rounded-[9cqw] bg-white p-[5cqw] text-[#414144] shadow-[0_8px_28px_#0002,inset_0_0_0_1px_#0001]">
        {demo ? (
          <div
            className={area + " transition-colors ease-in-out"}
            style={gradient}
          >
            {cursor}
          </div>
        ) : (
          <Button
            type="button"
            className={area}
            style={gradient}
            aria-label={`Saturation ${Math.round(saturation)}%, brightness ${Math.round(value)}%. Use arrow keys to adjust.`}
            onPointerDown={(event) => {
              if (!event.isPrimary || event.button !== 0) return
              event.currentTarget.setPointerCapture(event.pointerId)
              move(event)
            }}
            onPointerMove={(event) => {
              if (event.currentTarget.hasPointerCapture(event.pointerId))
                move(event)
            }}
            onPointerUp={(event) => {
              if (event.currentTarget.hasPointerCapture(event.pointerId))
                move(event, true)
            }}
            onKeyDown={(event) => {
              const delta = event.shiftKey ? 10 : 1
              const dx =
                event.key === "ArrowLeft"
                  ? -delta
                  : event.key === "ArrowRight"
                    ? delta
                    : 0
              const dy =
                event.key === "ArrowUp"
                  ? delta
                  : event.key === "ArrowDown"
                    ? -delta
                    : 0
              if (!dx && !dy) return
              event.preventDefault()
              choose({
                hue,
                saturation: clip(saturation + dx),
                value: clip(value + dy),
              })
            }}
            onKeyUp={(event) => {
              if (event.key.startsWith("Arrow")) remember(color)
            }}
          >
            {cursor}
          </Button>
        )}
        <div className="flex items-center gap-[5cqw] pr-[3.5cqw] pl-[1.8cqw] text-neutral-500">
          {demo ? (
            <span className="grid size-[10cqw] shrink-0 place-items-center">
              {pipette}
            </span>
          ) : (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Pick a screen color"
              disabled={!supported}
              title={
                supported
                  ? "Pick a screen color"
                  : "Screen sampling is unavailable in this browser"
              }
              className="size-[10cqw] rounded-full hover:bg-black/5! hover:text-neutral-950 focus-visible:ring-blue-400/50"
              onClick={sample}
            >
              {pipette}
            </Button>
          )}
          <div className="min-w-0 grow">
            <Channel
              label="Hue"
              background={rainbow}
              tint={tint}
              duration={duration}
              demo={demo}
              value={hue}
              max={360}
              change={(hue) => choose({ ...color, hue })}
              commit={(hue) => remember({ ...color, hue })}
            />
            <Channel
              label="Opacity"
              background={`linear-gradient(to right, transparent, ${code}),${checker}`}
              tint={code}
              duration={duration}
              demo={demo}
              value={opacity}
              max={100}
              change={(alpha) => choose(color, false, alpha)}
            />
          </div>
        </div>
        <div className="grid grid-cols-[1fr_1.22fr_.76fr] gap-[2.7cqw]">
          <Choice
            demo={demo}
            label="Color format"
            choices={["Hex", "RGB", "HSV"]}
            value={format}
            change={setFormat}
          />
          <Editor
            demo={demo}
            label={format + " color"}
            value={display}
            commit={(text) => {
              const next = parse(text, format, hue)
              if (!next) return false
              choose(next, true)
              return true
            }}
          />
          <Editor
            demo={demo}
            label="Opacity percentage"
            value={opacity + "%"}
            commit={(text) => {
              if (!/^\d{1,3}%?$/.test(text.trim())) return false
              const next = parseInt(text, 10)
              if (next > 100) return false
              choose(color, false, next)
              return true
            }}
          />
        </div>
        <Choice
          demo={demo}
          label="Color palette"
          value={palette}
          choices={["Last Colors", "Pastels", "Grayscale"]}
          change={setPalette}
        />
        <div className="px-[1cqw] py-[2.9cqw]">
          {demo ? (
            <div className={grid}>
              {swatches.map((swatch) => (
                <span
                  key={swatch}
                  className={square}
                  style={{ backgroundColor: swatch }}
                />
              ))}
            </div>
          ) : (
            <RadioGroup
              aria-label="Swatches"
              value={code}
              className={grid}
              onValueChange={(next: string) =>
                choose(parse(next, "Hex", hue)!, palette !== "Last Colors")
              }
            >
              {swatches.map((swatch) => (
                <RadioGroupItem
                  key={swatch}
                  value={swatch}
                  aria-label={swatch}
                  className={
                    square +
                    " cursor-pointer after:-inset-[2.3cqw] focus-visible:ring-blue-400/50 motion-safe:transition-transform motion-safe:hover:scale-110"
                  }
                  style={{ backgroundColor: swatch }}
                >
                  <Check
                    strokeWidth={3.5}
                    className="size-[75%] text-white drop-shadow-[0_1px_1px_#0008]"
                  />
                </RadioGroupItem>
              ))}
            </RadioGroup>
          )}
        </div>
      </div>
    </div>
  )
}

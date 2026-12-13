"use client"

import { useEffect, useRef, useState, type ReactElement } from "react"
import { motion, useReducedMotion } from "motion/react"
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  Check,
  CircleAlert,
  CloudUpload,
  Headphones,
  Images,
  LoaderCircle,
  Mail,
  MapPin,
  Plus,
  Radio,
  Star,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import { cn } from "@/lib/utils"

type DemoProps = { before: boolean; step: number; slow?: boolean }

const shell =
  "w-full max-w-[304px] rounded-[26px] bg-[#252525] p-4 text-white shadow-[inset_0_1px_1px_#ffffff0f,0_8px_24px_#0003]"
const action =
  "h-10 rounded-full bg-white text-black shadow-none hover:bg-[#eee] motion-safe:active:scale-[.97]"
const dock = [
  { name: "Mail", Icon: Mail, color: "from-[#6ecbff] to-[#0671ee]" },
  { name: "Photos", Icon: Images, color: "from-[#ffb679] to-[#fe5c41]" },
  { name: "Radio", Icon: Radio, color: "from-[#b491ff] to-[#6a40ee]" },
  { name: "Places", Icon: MapPin, color: "from-[#5ce2aa] to-[#08a26d]" },
  { name: "Music", Icon: Headphones, color: "from-[#ff90b0] to-[#ef2354]" },
]

export function StableTarget({ before, step }: DemoProps): ReactElement {
  const [selected, setSelected] = useState(2)
  const [hover, setHover] = useState<number | null>(null)
  const active = hover ?? (step === 1 ? 1 : step === 2 ? 3 : selected)
  return (
    <div className="@container w-full max-w-[296px] text-center">
      <p aria-live="polite" className="mb-7 text-sm font-medium text-white/85">
        {dock[active].name}
      </p>
      <div className="flex rounded-[25px] bg-[#2b2b2b] p-2 shadow-[inset_0_1px_0_#ffffff17,0_8px_20px_#0004]">
        {dock.map(({ name, Icon, color }, index) => {
          const lift = active === index ? "-translate-y-[23%] scale-[1.22]" : ""
          return (
            <Button
              key={name}
              variant="ghost"
              aria-label={name}
              aria-pressed={selected === index}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setHover(index)
              }}
              onPointerLeave={() => setHover(null)}
              onFocus={() => setHover(index)}
              onBlur={() => setHover(null)}
              onClick={() => setSelected(index)}
              className={cn(
                "relative aspect-square h-auto min-w-0 flex-1 rounded-[14px] border-0 p-[1.6%] hover:bg-transparent! focus-visible:ring-white active:translate-none! motion-safe:transition-transform motion-safe:duration-200 motion-reduce:transition-none",
                before && lift
              )}
            >
              <span
                className={cn(
                  "pointer-events-none grid aspect-square w-full place-items-center rounded-[30%] bg-linear-to-b text-white shadow-[inset_0_1px_1px_#ffffff70,inset_0_-1px_1px_#0003,0_3px_5px_#0004] motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-(--site-ease)",
                  color,
                  !before && lift
                )}
              >
                <Icon aria-hidden className="size-[8cqw] drop-shadow-sm" />
              </span>
              <span
                aria-hidden
                className={cn(
                  "absolute bottom-0 size-1 rounded-full bg-white",
                  selected !== index && "opacity-0"
                )}
              />
            </Button>
          )
        })}
      </div>
    </div>
  )
}

const prints = [
  {
    name: "Sunset",
    sky: "from-[#ff986d] to-[#ffdb99]",
    hill: "#be533c",
    land: "#63323f",
  },
  {
    name: "Alpine",
    sky: "from-[#83afff] to-[#ffdcdb]",
    hill: "#8584c3",
    land: "#373969",
  },
  {
    name: "Lagoon",
    sky: "from-[#2ecacd] to-[#fdedac]",
    hill: "#21988a",
    land: "#035161",
  },
] as const

function Print({ index }: { index: number }): ReactElement {
  const { sky, hill, land } = prints[index]
  return (
    <svg
      aria-hidden
      viewBox="0 0 80 80"
      className={cn("size-full bg-linear-to-b", sky)}
    >
      <circle cx={[54, 27, 48][index]} cy={24} r="12" fill="#fff6d2" />
      <path
        d={
          [
            "M0 44Q19 24 42 41T80 42V80H0Z",
            "M0 51L19 29 29 41 50 12 80 52V80H0Z",
            "M0 54Q28 35 38 44T80 22V80H0Z",
          ][index]
        }
        fill={hill}
      />
      {index === 1 && (
        <path d="M36 31L50 12 63 29 51 21 54 27 46 24Z" fill="white" />
      )}
      <path d="M0 40Q22 61 46 56T80 43V80H0Z" fill={land} />
      <path d="M0 71Q23 55 52 65L80 73V80H0Z" fill="#0003" />
    </svg>
  )
}

export function Reachable({ before, step }: DemoProps): ReactElement {
  const [open, setOpen] = useState<number | null>(null)
  const [photos, setPhotos] = useState<(number | null)[]>([
    0,
    null,
    1,
    null,
    null,
  ])
  return (
    <div className={cn(shell, "bg-linear-to-br from-[#323439] to-[#222329]")}>
      <div className="mb-5 flex items-center justify-between">
        <h3 className="font-semibold tracking-tight">June 2026</h3>
        <span className="flex items-center gap-1.5 text-xs text-white/65">
          <Camera size={15} aria-hidden />
          {photos.filter((photo) => photo !== null).length +
            (step === 2 ? 1 : 0)}{" "}
          prints
        </span>
      </div>
      <div className="grid grid-cols-5 gap-1">
        {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day, index) => {
          const photo = step === 2 && index === 3 ? 2 : photos[index]
          const date = index + 8
          function assign(value: number | null): void {
            setPhotos(photos.map((entry, i) => (i === index ? value : entry)))
            setOpen(null)
          }
          return (
            <div key={day} className="flex flex-col items-center gap-2">
              <span className="text-xs text-white/65">{day}</span>
              <Popover
                open={open === index}
                onOpenChange={(next) => setOpen(next ? index : null)}
              >
                <PopoverTrigger
                  render={<Button variant="ghost" />}
                  aria-label={`${photo === null ? "Add" : "Change"} print for June ${date}`}
                  className={cn(
                    "group/day relative aspect-square h-auto w-full rounded-xl border-0 p-0 text-white hover:bg-white/10! focus-visible:ring-white motion-reduce:transition-none",
                    !before && photo === null && "bg-white/[.06]"
                  )}
                >
                  {photo !== null ? (
                    <span
                      key={photo}
                      className={cn(
                        "size-full overflow-hidden rounded-[11px] shadow-md ring-1 ring-white/20 motion-safe:animate-in motion-safe:transition-transform motion-safe:duration-200 motion-safe:zoom-in-90 motion-safe:group-hover/day:rotate-0",
                        index % 2 ? "rotate-6" : "-rotate-6"
                      )}
                    >
                      <Print index={photo} />
                    </span>
                  ) : (
                    <>
                      <span
                        className={cn(
                          "group-hover/day:opacity-0 motion-safe:transition-opacity",
                          !before && "group-focus-visible/day:opacity-0",
                          step === 1 && index === 3 && "opacity-0"
                        )}
                      >
                        {date}
                      </span>
                      <Plus
                        aria-hidden
                        className={cn(
                          "absolute size-4 text-sky-200 opacity-0 group-hover/day:opacity-100 motion-safe:transition-transform",
                          !before &&
                            "translate-x-2 -translate-y-2.5 scale-[.65] opacity-100 group-hover/day:translate-none group-hover/day:scale-110 group-focus-visible/day:translate-none group-focus-visible/day:scale-110",
                          step === 1 &&
                            index === 3 &&
                            "translate-none! scale-110! opacity-100"
                        )}
                      />
                    </>
                  )}
                </PopoverTrigger>
                <PopoverContent
                  sideOffset={8}
                  className="w-[208px] rounded-2xl bg-[#333] p-3 text-white ring-white/10"
                >
                  <PopoverTitle className="text-xs">June {date}</PopoverTitle>
                  <div className="flex gap-2">
                    {prints.map(({ name }, i) => (
                      <Button
                        key={name}
                        aria-label={`Choose ${name}`}
                        className="aspect-square h-auto min-w-0 flex-1 overflow-hidden rounded-xl p-0 motion-safe:hover:scale-105"
                        onClick={() => assign(i)}
                      >
                        <Print index={i} />
                      </Button>
                    ))}
                  </div>
                  {photo !== null && (
                    <Button onClick={() => assign(null)}>Remove print</Button>
                  )}
                </PopoverContent>
              </Popover>
            </div>
          )
        })}
      </div>
    </div>
  )
}

const trips = [
  {
    destination: "Kyoto",
    code: "KIX",
    tint: "bg-[radial-gradient(ellipse_at_20%_15%,#ffae64,transparent_70%),linear-gradient(130deg,#fc5c3b,#a32935_75%,#541032)]",
  },
  {
    destination: "Paris",
    code: "CDG",
    tint: "bg-[radial-gradient(ellipse_at_20%_95%,#a849ee,transparent_58%),linear-gradient(140deg,#d3a8ff,#6755de_40%,#342478)]",
  },
  {
    destination: "Cebu",
    code: "CEB",
    tint: "bg-[radial-gradient(ellipse_at_70%_10%,#8be498,transparent_70%),linear-gradient(140deg,#0bcab9,#006455_70%,#083341)]",
  },
]

export function Boundaries({ before, step }: DemoProps): ReactElement {
  const [order, setOrder] = useState([0, 1, 2])
  const [active, setActive] = useState(1)
  const [drag, setDrag] = useState<number | null>(null)
  const pointer = useRef({ x: 0, id: -1 })
  const reduced = useReducedMotion()
  const slot = order.indexOf(active)
  const offset = drag ?? (step === 1 ? -0.33 : step === 2 ? 1 : 0)
  const over = Math.max(0, Math.min(2, slot + offset))
  const target = Math.round(over)
  const arranged = order.filter((id) => id !== active)
  arranged.splice(target, 0, active)

  function move(to: number): void {
    if (to < 0 || to > 2) return
    const next = [...order]
    next.splice(slot, 1)
    next.splice(to, 0, active)
    setOrder(next)
  }

  function release(): void {
    pointer.current.id = -1
    setDrag(null)
  }

  return (
    <div className="w-full max-w-[298px]">
      <div className="relative aspect-[2.3]">
        {trips.map(({ destination, code, tint }, id) => {
          const held = active === id
          const lifted = held && (drag !== null || step === 1)
          const x = held
            ? before
              ? slot + offset
              : over + (slot + offset - over) * 0.13
            : arranged.indexOf(id)
          return (
            <motion.div
              key={code}
              initial={false}
              className={cn("absolute inset-y-0 w-1/3 px-1", held && "z-10")}
              animate={{
                x: `${100 * x}%`,
                y: lifted ? -12 : held ? -4 : 0,
                rotate: lifted && !before ? offset * 3 : 0,
              }}
              transition={
                reduced || (lifted && drag !== null)
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 360, damping: 28 }
              }
            >
              <Button
                aria-label={destination}
                aria-pressed={held}
                className={cn(
                  "size-full cursor-grab touch-pan-y flex-col justify-between gap-1 rounded-[18px] p-2 text-white shadow-[inset_0_1px_0_#fff4,0_8px_16px_#0004] active:cursor-grabbing",
                  tint,
                  held &&
                    "ring-2 ring-white/90 ring-offset-2 ring-offset-[#181818]"
                )}
                onPointerDown={(event) => {
                  if (event.button !== 0 || !event.isPrimary) return
                  event.currentTarget.focus({ preventScroll: true })
                  event.currentTarget.setPointerCapture(event.pointerId)
                  pointer.current = { x: event.clientX, id: event.pointerId }
                  setActive(id)
                  setDrag(0)
                }}
                onPointerMove={(event) => {
                  if (event.pointerId !== pointer.current.id) return
                  const dx =
                    (event.clientX - pointer.current.x) /
                    (event.currentTarget.offsetWidth + 8)
                  setDrag(Math.max(-slot - 0.35, Math.min(2 - slot + 0.35, dx)))
                }}
                onPointerUp={(event) => {
                  if (event.pointerId === pointer.current.id) {
                    move(target)
                    release()
                  }
                }}
                onLostPointerCapture={release}
                onPointerCancel={release}
                onClick={() => setActive(id)}
                onKeyDown={(event) => {
                  if (event.key === "Escape" && drag !== null) {
                    event.preventDefault()
                    event.stopPropagation()
                    release()
                  }
                  if (
                    held &&
                    (event.key === "ArrowLeft" || event.key === "ArrowRight")
                  ) {
                    event.preventDefault()
                    move(slot + (event.key === "ArrowLeft" ? -1 : 1))
                  }
                }}
              >
                <span className="mt-1 text-[10px] font-medium tracking-[.15em] uppercase">
                  {code}
                </span>
                <MapPin aria-hidden className="size-6 drop-shadow-sm" />
                <span className="mb-1 text-sm font-semibold tracking-tight">
                  {destination}
                </span>
              </Button>
            </motion.div>
          )
        })}
      </div>
      <div className="mt-5 flex items-center justify-center gap-4">
        {!before && (
          <Button
            size="icon"
            aria-label="Move left"
            onClick={() => move(slot - 1)}
            disabled={slot === 0}
            className="bg-white/10 text-white"
          >
            <ArrowLeft aria-hidden />
          </Button>
        )}
        <p
          className="min-w-[84px] text-center text-[13px] text-white/75 tabular-nums"
          role="status"
        >
          {trips[active].destination} · {arranged.indexOf(active) + 1}/3
        </p>
        {!before && (
          <Button
            size="icon"
            aria-label="Move right"
            onClick={() => move(slot + 1)}
            disabled={slot === 2}
            className="bg-white/10 text-white"
          >
            <ArrowRight aria-hidden />
          </Button>
        )}
      </div>
    </div>
  )
}

export function Acknowledge({ before, step }: DemoProps): ReactElement {
  const [starred, setStarred] = useState(false)
  const [saving, setSaving] = useState(false)
  const pending = saving || step === 1
  const saved = starred || step === 2
  const highlighted = saved || (pending && !before)
  const reduced = useReducedMotion()
  useEffect(() => {
    if (!saving) return
    const timer = window.setTimeout(() => {
      setStarred((value) => !value)
      setSaving(false)
    }, 950)
    return () => window.clearTimeout(timer)
  }, [saving])
  return (
    <Button
      aria-label="Star"
      aria-pressed={saved}
      aria-disabled={saving}
      onClick={() => {
        if (!saving) setSaving(true)
      }}
      className="h-16 gap-3 rounded-[22px] bg-[#272727] px-5 text-[16px] font-semibold tracking-tight text-white shadow-[inset_0_1px_1px_#ffffff12,0_4px_10px_#0003] hover:bg-[#303030] aria-pressed:bg-[#322c1c]"
    >
      <motion.span
        className="relative"
        initial={false}
        animate={{
          rotate: highlighted ? 0 : -12,
          scale: highlighted ? 1.1 : 1,
        }}
        transition={
          reduced
            ? { duration: 0 }
            : { type: "spring", stiffness: 450, damping: 14 }
        }
      >
        <Star
          aria-hidden
          className={cn(
            "size-6 text-white/65",
            highlighted &&
              "fill-[#ffcf47] text-[#ffe699] drop-shadow-[0_1px_7px_#ffa80855]"
          )}
        />
        {!before &&
          saved &&
          !pending &&
          !reduced &&
          Array.from({ length: 8 }, (_, i) => (
            <motion.span
              aria-hidden
              key={i}
              className="absolute top-1/2 left-1/2 size-1 rounded-full bg-[#ffd650]"
              initial={{ x: 0, y: 0 }}
              animate={{
                x: Math.cos((i * Math.PI) / 4) * 32,
                y: Math.sin((i * Math.PI) / 4) * 32,
                opacity: [1, 1, 0],
                scale: [0.8, 1, 0.25],
              }}
              transition={{ duration: 0.48, ease: "easeOut" }}
            />
          ))}
      </motion.span>
      <span role="status" className="min-w-[84px]">
        {pending && !before
          ? starred
            ? "Removing…"
            : "Saving…"
          : saved
            ? "Starred"
            : "Star"}
      </span>
      <span className="rounded-[10px] bg-white/10 px-2.5 py-1 text-sm font-medium text-white/80 tabular-nums">
        {saved ? 249 : 248}
      </span>
    </Button>
  )
}

type Upload = "Instant" | "Slow" | "Interrupted"
export function Progress({ before, step }: DemoProps): ReactElement {
  const [mode, setMode] = useState<Upload | null>(null)
  const [chunks, setChunks] = useState(0)
  const count = step === 1 ? 8 : step === 2 ? 20 : chunks
  const failed = mode === "Interrupted" && count === 12
  const complete = count === 20
  const pending = !complete && !failed && (mode !== null || step === 1)
  useEffect(() => {
    if (!mode || !pending) return
    const timer = window.setTimeout(() => setChunks((n) => n + 1), 120)
    return () => window.clearTimeout(timer)
  }, [mode, pending, chunks])
  function start(next: Upload): void {
    setMode(next)
    setChunks(next === "Instant" ? 20 : 0)
  }
  return (
    <div className={cn(shell, "grid gap-4")}>
      <div className="flex items-center gap-3">
        <span className="size-12 overflow-hidden rounded-xl">
          <Print index={1} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold">Alpine.png</p>
          <p role="status" className="mt-0.5 text-[12px] text-white/65">
            {failed
              ? before
                ? "Error"
                : "Upload interrupted"
              : complete
                ? "Uploaded"
                : pending
                  ? "Uploading…"
                  : "4 MB · Ready"}
          </p>
        </div>
        {pending && before ? (
          <LoaderCircle
            aria-hidden
            className="size-5 motion-safe:animate-spin"
          />
        ) : complete ? (
          <Check aria-hidden className="size-5 text-emerald-300" />
        ) : failed ? (
          <Button onClick={() => start("Slow")} className="px-3">
            Retry
          </Button>
        ) : pending ? (
          <span className="text-sm text-sky-300 tabular-nums">
            {count * 5}%
          </span>
        ) : (
          <CloudUpload aria-hidden className="size-5 text-white/70" />
        )}
      </div>
      <div
        className="flex gap-0.5"
        role="progressbar"
        aria-label="Upload"
        aria-valuenow={before && pending ? undefined : count * 5}
      >
        {Array.from({ length: 20 }, (_, i) => (
          <span
            key={i}
            className={cn(
              "h-4 flex-1 rounded-[3px] bg-white/10 motion-safe:transition-colors",
              i < count &&
                (!before || complete) &&
                (failed
                  ? "bg-orange-300"
                  : complete
                    ? "bg-emerald-300"
                    : "bg-sky-400")
            )}
          />
        ))}
      </div>
      <div className="flex gap-1.5">
        {(["Instant", "Slow", "Interrupted"] as const).map((next) => (
          <Button
            key={next}
            className={cn(
              "flex-1 px-1.5 text-xs shadow-none",
              mode === next
                ? "bg-white text-black hover:bg-white"
                : "bg-white/10 text-white hover:bg-white/15"
            )}
            onClick={() => start(next)}
          >
            {next}
          </Button>
        ))}
      </div>
    </div>
  )
}

type Result = "Success" | "Failure" | "Retried"
export function Outcome({ before, step }: DemoProps): ReactElement {
  const [result, setResult] = useState<Result | null>(null)
  const reduced = useReducedMotion()
  const outcome = step === 1 ? "Failure" : step === 2 ? "Success" : result
  const failed = outcome === "Failure"
  const confirmed = !before && result !== null
  useEffect(() => {
    if (!before || !result) return
    const timer = window.setTimeout(() => setResult(null), 650)
    return () => window.clearTimeout(timer)
  }, [before, result])
  return (
    <div className={cn(shell, "flex flex-col items-center gap-3")}>
      <motion.span
        key={outcome}
        aria-hidden
        initial={reduced || !outcome ? false : { scale: 0.75, opacity: 0.65 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 360, damping: 19 }}
        className={cn(
          "grid size-12 place-items-center rounded-full bg-linear-to-br text-lg font-bold shadow-[inset_0_1px_0_#fff5]",
          !outcome
            ? "from-purple-300 to-pink-400 text-purple-950"
            : failed
              ? "from-[#ffd097] to-[#ff8a7a] text-[#6d0f09]"
              : "from-emerald-200 to-green-400 text-green-950"
        )}
      >
        {!outcome ? "AM" : failed ? <CircleAlert /> : <Check strokeWidth={3} />}
      </motion.span>
      <div role="status" className="text-center">
        <p className="text-[13px] font-medium text-white/80">
          {!outcome
            ? "Transfer to Aya Mori"
            : before
              ? outcome
              : failed
                ? "Transfer failed"
                : "Sent to Aya Mori"}
        </p>
        <p className="my-1 text-[32px] leading-none font-semibold tracking-[-.05em]">
          $64.00
        </p>
        <p className="text-xs text-white/65">
          {!outcome || before
            ? "Demo transfer"
            : failed
              ? "Connection lost. No money moved."
              : "Delivered · Receipt #1248"}
        </p>
      </div>
      <div className="flex w-full gap-2">
        {/* Keep the pressed button mounted so keyboard focus survives retry and reset. */}
        {(!confirmed || result !== "Success") && (
          <Button
            className={cn(
              "h-10 flex-1 bg-white/10 text-white",
              confirmed && action
            )}
            onClick={() =>
              setResult(!confirmed ? "Failure" : failed ? "Retried" : null)
            }
          >
            {!confirmed ? "Failure" : failed ? "Retry" : "Done"}
          </Button>
        )}
        {(!confirmed || result === "Success") && (
          <Button
            className={cn(action, "flex-1")}
            onClick={() => setResult(confirmed ? null : "Success")}
          >
            {confirmed ? "Done" : "Success"}
          </Button>
        )}
      </div>
    </div>
  )
}

"use client"

import { useId, useRef, useState, type ReactElement } from "react"
import {
  ArrowDown,
  ArrowUp,
  Check,
  ChevronDown,
  Cloud,
  CloudSun,
  Copy,
  Disc3,
  MapPin,
  Minus,
  Package,
  Plane,
  Plus,
  Search,
  Sun,
  Truck,
  X,
} from "lucide-react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"

type DemoProps = {
  before: boolean
  step: number
  slow?: boolean
}

const panel =
  "w-full max-w-[310px] rounded-[26px] bg-[#252525] text-white shadow-[0_10px_26px_#0003,inset_0_1px_1px_#ffffff12]"
const field =
  "h-10 border-none px-0 text-sm text-white shadow-none focus-visible:ring-0 dark:bg-transparent"
const settle = [0.22, 1, 0.36, 1] as const

function useSpeed(slow = false): number {
  return useReducedMotion() ? 0 : slow ? 4 : 1
}

// Capture the visible example on the same event that stops the lesson timer.
function useExample<T>(step: number, initial: T, example: T) {
  const [manual, setManual] = useState(initial)
  function takeOver(): void {
    if (step) setManual(example)
  }
  return [
    step ? example : manual,
    setManual,
    { onPointerDownCapture: takeOver, onFocusCapture: takeOver },
  ] as const
}

const tracks = [
  {
    title: "Afterglow",
    artist: "Kite",
    time: "3:16",
    art: "bg-[radial-gradient(circle_at_75%_30%,#fff3a2,#ff8953_36%,#991d59_83%)]",
  },
  {
    title: "Slow tide",
    artist: "Nami",
    time: "2:55",
    art: "bg-[radial-gradient(circle_at_18%_78%,#b0f5ff,#408ee6_46%,#413195_80%)]",
  },
  {
    title: "Orbit",
    artist: "Linnea",
    time: "4:02",
    art: "bg-[radial-gradient(ellipse_at_55%_110%,#344014,#96cd58_55%,#ffedba)]",
  },
]

export function RepeatKeys({ before, step, slow }: DemoProps): ReactElement {
  const [query, setQuery] = useState("")
  const [index, setIndex, takeOver] = useExample(step, 0, step % tracks.length)
  const results = tracks.filter((item) =>
    (item.title + " " + item.artist)
      .toLowerCase()
      .includes(query.toLowerCase().trim())
  )
  const speed = useSpeed(slow)
  const id = useId()

  function move(direction: number): void {
    if (results.length)
      setIndex((index + direction + results.length) % results.length)
  }

  return (
    <div
      {...takeOver}
      className={cn(panel, "p-2")}
      onKeyDown={(event) => {
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
          event.preventDefault()
          move(event.key === "ArrowDown" ? 1 : -1)
        }
      }}
    >
      <div className="mb-1 flex items-center gap-2 rounded-[18px] px-2 focus-within:ring-1 focus-within:ring-white/60">
        <Search className="size-4 shrink-0 text-white/60" aria-hidden />
        <Input
          role="combobox"
          aria-label="Search tracks"
          placeholder="Search tracks"
          aria-expanded={true}
          aria-controls={id}
          aria-activedescendant={results.length ? id + "-" + index : undefined}
          autoComplete="off"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value)
            setIndex(0)
          }}
          className={field}
        />
        {[-1, 1].map((dir) => (
          <Button
            key={dir}
            aria-label={dir < 0 ? "Previous track" : "Next track"}
            size="icon-sm"
            className="rounded-lg bg-white/[.07] hover:bg-white/15"
            onClick={() => move(dir)}
          >
            {dir < 0 ? <ArrowUp aria-hidden /> : <ArrowDown aria-hidden />}
          </Button>
        ))}
      </div>
      <div
        id={id}
        role="listbox"
        aria-label="Tracks"
        className="relative min-h-[162px]"
      >
        {!!results.length && (
          <motion.div
            aria-hidden
            className="absolute inset-x-0 h-[54px] rounded-[17px] bg-white/[.095] shadow-[inset_0_1px_0_#ffffff0a]"
            animate={{ y: index * 54 }}
            initial={false}
            transition={{
              duration: before ? 0.42 * speed : 0,
              ease: "easeInOut",
            }}
          />
        )}
        {results.map(({ title, artist, art, time }, i) => (
          <Button
            role="option"
            key={title}
            id={id + "-" + i}
            tabIndex={-1}
            aria-selected={index === i}
            onClick={() => setIndex(i)}
            className="relative h-[54px] w-full justify-start gap-3 rounded-[17px] bg-transparent px-2 text-left text-white shadow-none hover:bg-white/5"
          >
            <span
              className={cn(
                "grid size-9 place-items-center rounded-[10px] shadow-sm",
                art
              )}
            >
              <Disc3 aria-hidden className="size-5 -rotate-12 text-black/70" />
            </span>
            <span className="grid text-sm leading-[1.35]">
              {title}
              <span className="text-xs font-normal text-white/65">
                {artist}
              </span>
            </span>
            <span className="mr-1 ml-auto text-xs text-white/65 tabular-nums">
              {time}
            </span>
          </Button>
        ))}
        {!results.length && (
          <p
            role="status"
            className="grid h-[162px] place-items-center text-sm text-white/65"
          >
            No tracks found
          </p>
        )}
      </div>
    </div>
  )
}

const phases = [
  { name: "Enter", curve: [0.18, 0.82, 0.22, 1], duration: 180 },
  { name: "Travel", curve: [0.54, 0, 0.28, 1], duration: 320 },
  { name: "Exit", curve: [0.55, 0, 0.85, 0.45], duration: 150 },
] as const

export function Timing({ before, step, slow }: DemoProps): ReactElement {
  const [tab, setTab, takeOver] = useExample(step, 1, [1, 0, 2, 1][step])
  const speed = useSpeed(slow)
  const phase = phases[tab]
  const duration = before ? 430 : phase.duration
  const seconds = (duration * speed) / 1000
  const ease = before ? ([0.33, 0.33, 0.67, 0.67] as const) : phase.curve
  const [x1, y1, x2, y2] = ease
  const path = `M10 92 C${10 + 240 * x1} ${92 - 80 * y1} ${10 + 240 * x2} ${92 - 80 * y2} 250 12`

  return (
    <div {...takeOver} className={cn(panel, "p-3")}>
      <Tabs
        value={tab}
        onValueChange={(value) => setTab(Number(value))}
        className="gap-3"
      >
        <TabsList
          aria-label="Motion phase"
          activateOnFocus
          className="relative w-full rounded-full bg-[#191919] p-1 group-data-horizontal/tabs:h-10"
        >
          <motion.span
            aria-hidden
            className="absolute inset-y-1 left-1 w-[calc((100%-8px)/3)] rounded-full bg-[#464646] shadow-sm"
            initial={false}
            animate={{ x: tab * 100 + "%" }}
            transition={{ duration: seconds, ease }}
          />
          {phases.map(({ name }, i) => (
            <TabsTrigger
              key={name}
              value={i}
              className="h-8 rounded-full border-0 bg-transparent! p-0 text-[13px] text-white/65! shadow-none! motion-reduce:transition-none data-active:text-white!"
            >
              {name}
            </TabsTrigger>
          ))}
        </TabsList>
        {phases.map(({ name }, i) => (
          <TabsContent value={i} key={name} className="px-1.5 pb-1">
            <div className="flex items-baseline justify-between">
              <span className="text-[23px] font-semibold tracking-[-.045em] tabular-nums">
                {duration}{" "}
                <span className="text-sm font-medium text-white/60">ms</span>
              </span>
              <span className="text-xs font-medium text-sky-200">
                {before
                  ? "Linear"
                  : ["Ease out", "Ease in-out", "Ease in"][tab]}
              </span>
            </div>
            <svg className="mt-2 w-full" viewBox="0 0 260 104" aria-hidden>
              {Array.from({ length: 9 }, (_, x) => (
                <path key={x} d={`M${10 + x * 30} 12 v80`} stroke="#ffffff16" />
              ))}
              {Array.from({ length: 5 }, (_, y) => (
                <path
                  key={y}
                  d={`M10 ${12 + y * 20} h240`}
                  stroke="#ffffff16"
                />
              ))}
              <path
                d={path}
                stroke="#82d5ff"
                strokeWidth="2.5"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="10" cy="92" r="4" fill="#82d5ff" />
              <motion.g
                initial={{ x: 0 }}
                animate={{ x: 240 }}
                transition={{ duration: seconds, ease: "linear" }}
              >
                <motion.circle
                  cx={10}
                  r={6}
                  initial={{ cy: 92 }}
                  animate={{ cy: 12 }}
                  transition={{ duration: seconds, ease }}
                  fill="white"
                  stroke="#82d5ff44"
                  strokeWidth={7}
                  paintOrder="stroke"
                />
              </motion.g>
            </svg>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}

const places = [
  {
    city: "Lisbon",
    country: "Portugal",
    Icon: Sun,
    tint: "text-amber-200",
    temp: 24,
  },
  {
    city: "Tokyo",
    country: "Japan",
    Icon: CloudSun,
    tint: "text-sky-200",
    temp: 18,
  },
  {
    city: "Bergen",
    country: "Norway",
    Icon: Cloud,
    tint: "text-slate-300",
    temp: 9,
  },
]

export function Continuity({ before, step, slow }: DemoProps): ReactElement {
  const [open, setOpen, takeOver] = useExample(
    step,
    false,
    step === 1 || step === 3
  )
  const [query, setQuery] = useState("")
  const [city, setCity] = useState("")
  const input = useRef<HTMLInputElement>(null)
  const speed = useSpeed(slow)
  const matches = places.filter((item) =>
    item.city.toLowerCase().includes(query.toLowerCase().trim())
  )
  function close(selected?: string): void {
    if (selected) setCity(selected)
    setQuery("")
    input.current?.focus({ preventScroll: true })
    setOpen(false)
  }

  return (
    <motion.div
      {...takeOver}
      initial={false}
      animate={{ width: open ? "100%" : "76%", borderRadius: open ? 24 : 29 }}
      transition={{ duration: before ? 0 : 0.3 * speed, ease: settle }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.stopPropagation()
          close()
        }
      }}
      className={cn(
        panel,
        "overflow-hidden px-2 focus-within:ring-2 focus-within:ring-white/60"
      )}
    >
      <div className="flex h-[54px] items-center gap-2 px-2">
        <Search className="size-5 shrink-0 text-white/70" aria-hidden />
        <Input
          ref={input}
          aria-label="Find a city"
          placeholder={city || "Find a city"}
          autoComplete="off"
          className={field}
          value={query}
          onFocus={() => setOpen(true)}
          onClick={() => setOpen(true)}
          onChange={(event) => {
            setQuery(event.target.value)
            setOpen(true)
          }}
          onKeyDown={(event) => {
            if (event.key !== "Enter") return
            if (!open) setOpen(true)
            else if (matches.length) close(matches[0].city)
          }}
        />
        {open && (
          <Button
            aria-label="Close city search"
            size="icon-sm"
            className="rounded-full bg-white/10 shadow-none hover:bg-white/20"
            onClick={() => close()}
          >
            <X aria-hidden />
          </Button>
        )}
      </div>
      <motion.div
        initial={false}
        inert={!open}
        animate={{ height: open ? 164 : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: before ? 0 : 0.3 * speed, ease: settle }}
        className="overflow-hidden"
      >
        <div className="mx-2 mb-1 h-px bg-white/10" />
        {matches.map(({ city: name, country, Icon, temp, tint }) => (
          <Button
            className="h-[50px] w-full justify-start gap-3 rounded-[16px] bg-transparent px-2.5 text-white shadow-none hover:bg-white/10"
            key={name}
            onClick={() => close(name)}
          >
            <Icon className={cn("size-5", tint)} aria-hidden />
            <span className="grid text-left text-sm leading-[1.35]">
              {name}
              <span className="text-xs font-normal text-white/65">
                {country}
              </span>
            </span>
            <span className="ml-auto text-lg tracking-tight">{temp}°</span>
          </Button>
        ))}
        {!matches.length && (
          <p
            role="status"
            className="grid h-28 place-items-center text-sm text-white/65"
          >
            City not found
          </p>
        )}
      </motion.div>
    </motion.div>
  )
}

type Width = { value: number; direction: number }

export function LiveValue({ before, step, slow }: DemoProps): ReactElement {
  const [{ value, direction }, setWidth, takeOver] = useExample<Width>(
    step,
    { value: 99, direction: 1 },
    { value: step === 3 ? 99 : 100, direction: step === 3 ? -1 : 1 }
  )
  const [copyStatus, setCopyStatus] = useState("")
  const speed = useSpeed(slow)
  const copied = copyStatus === "Copied" || step === 2
  function adjust(delta: number): void {
    setCopyStatus("")
    setWidth({ value: value + delta, direction: delta })
  }
  async function copy(): Promise<void> {
    try {
      await navigator.clipboard.writeText(value + "px")
      setCopyStatus("Copied")
    } catch {
      setCopyStatus("Copy failed")
    }
  }
  return (
    <div
      {...takeOver}
      className={cn(panel, "max-w-[264px] overflow-hidden px-4 py-4")}
    >
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-white/70">Width</span>
        <span className="mr-2 ml-auto text-xs text-white/65" role="status">
          {copyStatus}
        </span>
        <Button
          size="icon-sm"
          className="relative rounded-full bg-white/10 shadow-none hover:bg-white/15"
          aria-label="Copy width"
          onClick={copy}
        >
          <AnimatePresence initial={false}>
            <motion.span
              key={String(copied)}
              className="absolute"
              initial={{ opacity: 0, filter: "blur(3px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, filter: "blur(3px)" }}
              transition={{ duration: before ? 0 : 0.14 * speed }}
            >
              {copied ? (
                <Check className="text-emerald-300" aria-hidden />
              ) : (
                <Copy aria-hidden />
              )}
            </motion.span>
          </AnimatePresence>
        </Button>
      </div>
      <div className="my-3 flex items-center justify-between gap-1">
        {[-1, 1].map((dir) => (
          <Button
            key={dir}
            size="icon"
            aria-label={dir < 0 ? "Decrease width" : "Increase width"}
            disabled={dir < 0 ? value <= 1 : value >= 999}
            className={cn(
              "rounded-full bg-white/10 text-white shadow-none hover:bg-white/20 motion-safe:active:scale-95",
              dir > 0 ? "order-last" : ""
            )}
            onClick={() => adjust(dir)}
          >
            {dir < 0 ? <Minus aria-hidden /> : <Plus aria-hidden />}
          </Button>
        ))}
        <span className="sr-only" aria-live={step ? "off" : "polite"}>
          {value} pixels
        </span>
        <div
          aria-hidden
          className="flex items-center overflow-hidden text-[42px] leading-[1.2] font-semibold tracking-[-.045em] tabular-nums"
        >
          {before
            ? value
            : value
                .toString()
                .padStart(3)
                .split("")
                .map((digit, index) => (
                  <span
                    key={index}
                    className="relative inline-block h-[1.2em] w-[.6em] overflow-hidden"
                  >
                    <AnimatePresence initial={false} custom={direction}>
                      <motion.span
                        key={digit}
                        className="absolute inset-0 text-center"
                        custom={direction}
                        initial={{ y: direction * 90 + "%", opacity: 0 }}
                        animate={{ y: "0%", opacity: 1 }}
                        variants={{
                          out: (dir: number) => ({
                            y: -dir * 90 + "%",
                            opacity: 0,
                          }),
                        }}
                        exit="out"
                        transition={{ duration: 0.28 * speed, ease: settle }}
                      >
                        {digit}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                ))}
          <span className="mb-[6px] ml-1 self-end text-base font-medium tracking-tight text-white/65">
            px
          </span>
        </div>
      </div>
      <div aria-hidden className="relative h-9 overflow-hidden mask-x-from-60%">
        <motion.div
          className="absolute inset-0 bg-[linear-gradient(90deg,#ffffff60_0_2px,transparent_2px),linear-gradient(90deg,#ffffff50_0_2px,transparent_2px)] [background-size:50px_24px,10px_12px] bg-repeat-x"
          initial={false}
          animate={{
            backgroundPosition: `calc(50% + ${24 + (100 - value) * 10}px) bottom,calc(50% + ${4 + (100 - value) * 10}px) bottom`,
          }}
          transition={{ duration: before ? 0 : 0.28 * speed, ease: settle }}
        />
        <div className="absolute bottom-0 left-1/2 h-full w-1 -translate-x-1/2 rounded-full bg-emerald-300" />
      </div>
    </div>
  )
}

const messages = [
  {
    from: "Mika",
    body: "Love the new cover",
    art: "bg-linear-to-br from-orange-200 via-rose-400 to-violet-500",
  },
  {
    from: "Arlo",
    body: "Shared the moodboard",
    art: "bg-linear-to-tr from-indigo-400 via-blue-600 to-cyan-200",
  },
  {
    from: "Ren",
    body: "Let’s ship it!",
    art: "bg-linear-to-br from-lime-100 via-teal-400 to-sky-700",
  },
]
export function Choreography({ before, step, slow }: DemoProps): ReactElement {
  const [count, setCount, takeOver] = useExample(step, 3, step === 2 ? 30 : 3)
  const [read, setRead] = useState<number[]>([])
  const speed = useSpeed(slow)
  const groups = [3, 30]
  return (
    <div {...takeOver} className="w-full max-w-[292px]">
      <Tabs value={count} onValueChange={(value) => setCount(Number(value))}>
        <div className="flex items-center justify-between px-2">
          <span className="text-sm font-medium tracking-tight text-white/90">
            Inbox
          </span>
          <TabsList
            aria-label="Updates"
            activateOnFocus
            className="rounded-full bg-white/[.06]"
          >
            {groups.map((n) => (
              <TabsTrigger
                key={n}
                value={n}
                aria-label={n + " updates"}
                className="h-7 rounded-full border-0 px-3 text-[13px] tabular-nums data-active:bg-white/15!"
              >
                {n}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
        {groups.map((n) => (
          <TabsContent key={n} value={n}>
            <div className="grid h-[208px] [scrollbar-width:none] content-start gap-2 overflow-y-auto rounded-[19px] px-0.5 py-0.5">
              {Array.from({ length: n }, (_, i) => {
                const { from, body, art } = messages[i % 3]
                const seen = read.includes(i)
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0.45, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.25 * speed,
                      delay:
                        (before ? i * 0.09 : Math.min(i, 3) * 0.045) * speed,
                      ease: settle,
                    }}
                  >
                    <Button
                      aria-pressed={seen}
                      onClick={() =>
                        setRead((current) =>
                          seen
                            ? current.filter((v) => v !== i)
                            : [...current, i]
                        )
                      }
                      className="h-[62px] w-full justify-start gap-2.5 rounded-[18px] bg-[#292929] px-3 text-left shadow-[inset_0_1px_1px_#ffffff08] hover:bg-[#313131] focus-visible:ring-inset aria-pressed:bg-[#222]"
                    >
                      <span
                        className={cn(
                          "size-8 shrink-0 rounded-full shadow-[inset_1px_1px_3px_#ffffff26]",
                          art,
                          seen && "saturate-0"
                        )}
                      />
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-1 text-sm text-white">
                          {from}
                          {!seen && (
                            <span className="size-1.5 rounded-full bg-sky-400" />
                          )}
                          <span className="ml-auto text-xs font-normal text-white/55">
                            {i ? i * 2 + "m" : "now"}
                          </span>
                        </span>
                        <span className="block truncate text-[13px] font-normal text-white/65">
                          {body}
                        </span>
                      </span>
                    </Button>
                  </motion.div>
                )
              })}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}

export function Weight({ before, step, slow }: DemoProps): ReactElement {
  const [held, setHeld] = useState(false)
  const lifted = held || step === 1
  const speed = useSpeed(slow)
  return (
    <Button
      aria-label="Lift paper ticket"
      aria-pressed={lifted}
      className="relative h-[157px] w-full max-w-[244px] touch-pan-y rounded-[22px] bg-transparent p-0 shadow-none hover:bg-transparent focus-visible:outline-offset-8 aria-pressed:bg-transparent"
      onPointerDown={(e) => {
        if (e.button === 0) {
          e.currentTarget.setPointerCapture(e.pointerId)
          setHeld(true)
        }
      }}
      onLostPointerCapture={() => setHeld(false)}
      onPointerUp={() => setHeld(false)}
      onPointerCancel={() => setHeld(false)}
      onBlur={() => setHeld(false)}
      onKeyDown={(e) => {
        if (e.key === " " || e.key === "Enter") setHeld(true)
      }}
      onKeyUp={() => setHeld(false)}
    >
      <motion.span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[21px] bg-black blur-md"
        initial={false}
        animate={
          lifted && !before
            ? { scale: 1.06, opacity: 0.42, y: 17 }
            : { scale: 0.96, opacity: 0.48, y: 6 }
        }
        transition={{ duration: 0.25 * speed }}
      />
      <motion.span
        initial={false}
        animate={
          lifted
            ? {
                rotate: before ? -9 : -4,
                y: before ? -22 : -15,
                scale: before ? 1.1 : [1, 0.975, 1.035],
              }
            : { rotate: 0, y: 0, scale: 1 }
        }
        transition={
          speed
            ? {
                type: "spring",
                duration: (before ? 0.64 : 0.38) * speed,
                bounce: before ? 0.68 : 0.18,
                ...(!before &&
                  lifted && {
                    scale: {
                      type: "tween",
                      duration: 0.26 * speed,
                      times: [0, 0.24, 1],
                      ease: settle,
                    },
                  }),
              }
            : { duration: 0 }
        }
        className={cn(
          "pointer-events-none relative flex size-full flex-col overflow-hidden rounded-[21px] bg-[#ff7739] p-4 text-left text-[#29140a] shadow-[inset_0_1px_1px_#fffa]",
          lifted && "brightness-110"
        )}
      >
        <span className="absolute inset-0 bg-[radial-gradient(ellipse_at_92%_90%,#ffe195,transparent_68%),radial-gradient(ellipse_at_0%_100%,#f33734,transparent_70%)]" />
        <span className="absolute inset-0 bg-[radial-gradient(#471e1133_0.6px,transparent_0.8px)] bg-size-[3px_3px]" />
        <span className="relative flex items-center justify-between text-[11px] font-bold tracking-[.09em] uppercase">
          <span>Boarding pass</span>
          <span>04A</span>
        </span>
        <span className="relative flex flex-1 items-center justify-between text-[40px] font-semibold tracking-[-.066em]">
          SFO <Plane className="size-6 rotate-45 fill-current" aria-hidden />{" "}
          NRT
        </span>
        <span className="relative flex items-center justify-between border-t border-dashed border-black/45 pt-2">
          <span className="text-xs font-semibold">Gate 12 · 09:40</span>
          <span
            aria-hidden
            className="h-5 w-16 bg-[repeating-linear-gradient(90deg,#2a160b_0_3px,transparent_3px_4px,#2a160b_4px_5px,transparent_5px_7px,#2a160b_7px_9px,transparent_9px_11px)]"
          />
        </span>
      </motion.span>
    </Button>
  )
}

export function Interrupt({ before, step, slow }: DemoProps): ReactElement {
  const [open, setOpen, takeOver] = useExample(step, true, step !== 1)
  const [changed, setChanged] = useState(false)
  const speed = useSpeed(slow)
  const id = useId()
  const transition = { duration: (before ? 0.48 : 0.32) * speed, ease: settle }
  return (
    <div {...takeOver} className="h-[212px] w-full max-w-[300px]">
      <div className={cn(panel, "overflow-hidden p-2")}>
        <Button
          aria-expanded={open}
          aria-controls={id}
          className="h-[68px] w-full justify-start gap-3 rounded-[20px] bg-transparent px-2 text-left shadow-none hover:bg-white/[.055] aria-expanded:bg-transparent"
          onClick={() => {
            setChanged(true)
            setOpen(!open)
          }}
        >
          <span className="grid size-11 place-items-center rounded-[15px] bg-amber-300/15 text-amber-300">
            <Package className="size-6" aria-hidden />
          </span>
          <span className="grid text-[15px] font-semibold tracking-tight text-white">
            In transit
            <span className="text-[13px] font-normal tracking-normal text-white/65">
              Arriving Friday
            </span>
          </span>
          <motion.span
            className="mr-1 ml-auto"
            initial={false}
            animate={{ rotate: open ? 180 : 0 }}
            transition={transition}
          >
            <ChevronDown aria-hidden />
          </motion.span>
        </Button>
        <motion.div
          id={id}
          key={before ? String(open) : "details"}
          aria-hidden={!open}
          className="overflow-hidden"
          initial={
            before && (changed || step)
              ? { height: open ? 0 : 124, opacity: open ? 0 : 1 }
              : false
          }
          animate={{ height: open ? 124 : 0, opacity: open ? 1 : 0 }}
          transition={transition}
        >
          <div className="mx-3 grid gap-3 border-t border-white/10 pt-3">
            {["Label created", "Out for delivery", "Delivered"].map(
              (label, i) => (
                <div
                  key={label}
                  className={cn(
                    "flex items-center gap-3 text-[13px]",
                    i === 2 && "text-white/55"
                  )}
                >
                  <span
                    className={cn(
                      "relative grid size-6 place-items-center rounded-full",
                      i === 0
                        ? "bg-white/10"
                        : i === 1
                          ? "bg-amber-300 text-black"
                          : "border border-white/15"
                    )}
                  >
                    {i === 0 ? (
                      <Check size={13} />
                    ) : i === 1 ? (
                      <Truck size={14} />
                    ) : (
                      <MapPin size={13} />
                    )}
                  </span>
                  {label}
                  <span className="ml-auto text-xs text-white/55">
                    {["Wed", "Today", "Fri"][i]}
                  </span>
                </div>
              )
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

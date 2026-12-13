"use client"

import { useState, type ReactElement } from "react"
import {
  ArrowLeftRight,
  Bookmark,
  Check,
  ChevronDown,
  Eye,
  MoveHorizontal,
  Pencil,
  Search,
  Sparkles,
  Undo2,
  X,
} from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"

type DemoProps = { before: boolean; step: number; slow?: boolean }
const panel =
  "w-full max-w-[302px] rounded-[26px] bg-[#252525] p-3 text-white shadow-[0_8px_24px_#0002,inset_0_1px_0_#ffffff0d]"
const press =
  "motion-safe:transition-[scale,background-color] motion-safe:active:scale-[.97]"
const reveal =
  "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-1 motion-safe:duration-200 motion-safe:ease-out"

const permissions = [
  { value: "Can view", label: "Can view", Icon: Eye },
  { value: "Can edit", label: "Can edit", Icon: Pencil },
]

export function Familiar({ before, step }: DemoProps): ReactElement {
  const [permission, setPermission] = useState("Can view")
  const [shared, setShared] = useState(false)
  const current = step === 1 ? "Can edit" : permission
  const editing = current === "Can edit"

  function takeOver(): void {
    if (step) setPermission(current)
  }

  return (
    <div
      className={panel}
      onPointerDownCapture={takeOver}
      onFocusCapture={takeOver}
    >
      <div className="relative isolate flex h-[96px] items-end overflow-hidden rounded-[17px] bg-linear-to-b from-[#af79da] via-[#f19983] to-[#ffd573] p-3.5">
        <svg
          viewBox="0 0 276 96"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden
          className="absolute inset-0 -z-10 size-full"
        >
          <circle
            cx="199"
            cy="38"
            r="23"
            fill="#fff1af"
            className={cn(
              "motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-(--site-ease)",
              editing || shared ? "-translate-y-1" : "translate-y-2"
            )}
          />
          <path
            fill="#b14768"
            d="M0 27 31 39 71 33 89 38 123 35 148 43 180 54 217 48 247 31 276 27V96H0Z"
          />
          <path
            fill="#7b365c"
            d="M0 55 32 47 64 56 85 44 118 51 146 45 183 61 214 57 244 45 256 47 276 40V96H0Z"
          />
          <path
            fill="#432942"
            d="M0 27 Q36 53 91 56 Q167 62 185 82 L276 57 V96H0Z"
          />
          <path
            fill="#291b2e"
            d="M0 61 41 69 99 68 161 86 197 80 228 68 252 62 276 49V96H0Z"
          />
          <path
            d="m126 19 4 2 4-2m4 7 3 1 3-1m-34-2 2 1 2-1"
            stroke="#632344"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
        <span className="text-xl font-semibold tracking-[-.045em] drop-shadow-md">
          Field notes
        </span>
      </div>
      <div className="flex items-center gap-2 px-1 py-3 text-[13px] font-medium">
        <span
          aria-hidden
          className="grid size-8 place-items-center rounded-full bg-linear-to-br from-[#ffd7a4] to-[#f796a7] text-xs font-bold text-[#622e46]"
        >
          M
        </span>
        <span className="flex-1">Mila</span>
        <Select
          items={permissions}
          value={current}
          onValueChange={(value) => {
            if (value) setPermission(value)
          }}
          disabled={shared}
        >
          <SelectTrigger
            aria-label="Mila’s access"
            className={cn(
              "group/select rounded-full border-0 px-3 text-[13px] focus-visible:ring-white/60 data-[size=default]:h-9",
              before
                ? "px-0 text-white/75 dark:bg-transparent dark:hover:bg-transparent [&>svg]:hidden"
                : "dark:bg-white/[.075] dark:hover:bg-white/15"
            )}
          >
            <SelectValue>
              <span key={current} className={reveal}>
                {current}
              </span>
            </SelectValue>
          </SelectTrigger>
          <SelectContent
            align="end"
            sideOffset={6}
            alignItemWithTrigger={false}
            className="rounded-[16px] bg-[#323232] text-white shadow-xl ring-white/10 duration-150 ease-out motion-reduce:animate-none!"
          >
            <SelectGroup className="grid gap-0.5 p-1.5">
              {permissions.map(({ value, Icon }) => (
                <SelectItem
                  key={value}
                  value={value}
                  className="h-10 rounded-[11px] pl-2.5 text-sm data-highlighted:bg-white/10"
                >
                  <Icon aria-hidden />
                  {value}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
      <Button
        className={cn(
          "h-10 w-full bg-white font-semibold text-black hover:bg-[#ededed]",
          press
        )}
        onClick={() => setShared(!shared)}
      >
        {shared ? (
          <>
            <Check aria-hidden data-icon="inline-start" /> Shared · Undo
          </>
        ) : (
          "Share project"
        )}
      </Button>
    </div>
  )
}

const spaces = [
  {
    title: "Photos",
    detail: "Duplicates",
    used: 314,
    free: 31,
    color: "bg-[#46c8ff]",
  },
  {
    title: "Apps",
    detail: "Unused apps",
    used: 226,
    free: 38,
    color: "bg-[#b798ff]",
  },
]

export function Disclosure({ before, step }: DemoProps): ReactElement {
  const [open, setOpen] = useState<number | null>(null)
  const [cleared, setCleared] = useState<number[]>([])
  const reduced = useReducedMotion()
  const active = step === 1 ? 0 : step === 2 ? 1 : open
  const used = spaces.map(
    ({ used, free }, i) => used - (cleared.includes(i) ? free : 0)
  )
  const total = used.reduce((sum, amount) => sum + amount, 0)

  function takeOver(): void {
    if (step) setOpen(active)
  }

  return (
    <div
      className={cn(panel, "p-2 tabular-nums")}
      onPointerDownCapture={takeOver}
      onFocusCapture={takeOver}
    >
      <div className="px-2.5 pt-2 pb-3">
        <p className="text-[13px] font-medium text-white/65">Storage</p>
        <p
          className="flex items-baseline gap-1.5 font-medium tracking-tight"
          role="status"
        >
          <span
            key={total}
            className={cn(reveal, "text-[34px] leading-10 tracking-[-.05em]")}
          >
            {(total / 10).toFixed(1)}
          </span>
          GB <span className="text-xs text-white/65">of 64 GB</span>
        </p>
        <div
          aria-hidden
          className="mt-2.5 flex h-3 gap-0.5 rounded-full bg-white/10"
        >
          {spaces.map(({ title, color }, i) => (
            <span
              key={title}
              className={cn(
                color,
                "rounded-full motion-safe:transition-[width,opacity] motion-safe:duration-300 motion-safe:ease-(--site-ease)",
                active !== null && active !== i && !before && "opacity-35"
              )}
              style={{ width: (used[i] / 640) * 100 + "%" }}
            />
          ))}
        </div>
      </div>
      {spaces.map(({ title, detail, free, color }, i) => {
        const expanded = before || active === i
        const done = cleared.includes(i)
        const label = (
          <>
            <span className={cn("size-2.5 rounded-full", color)} />
            {title}
            <span className="ml-auto text-white/65">
              {(used[i] / 10).toFixed(1)} GB
            </span>
          </>
        )
        const row =
          "flex h-10 w-full items-center justify-start gap-2.5 rounded-[16px] px-3 text-[13px] font-medium text-white"
        return (
          <div
            key={title}
            className={cn(
              "rounded-[18px] motion-safe:transition-colors",
              expanded && "bg-white/[.055]",
              before && i > 0 && "mt-1"
            )}
          >
            {before ? (
              <div className={row}>{label}</div>
            ) : (
              <Button
                aria-expanded={expanded}
                className={cn(
                  row,
                  "bg-transparent shadow-none hover:bg-white/[.04] aria-expanded:bg-transparent"
                )}
                onClick={() => setOpen(expanded ? null : i)}
              >
                {label}
                <ChevronDown
                  aria-hidden
                  className={cn(
                    "text-white/55 motion-safe:transition-transform",
                    expanded && "rotate-180"
                  )}
                />
              </Button>
            )}
            <motion.div
              inert={!expanded}
              initial={false}
              animate={{
                height: expanded ? "auto" : 0,
                opacity: expanded ? 1 : 0,
              }}
              transition={{
                duration: reduced ? 0 : 0.24,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="overflow-hidden"
            >
              <div className="flex items-center justify-between gap-1 pr-2 pb-2 pl-3 text-xs text-white/80">
                {detail}
                <Button
                  className={cn(
                    "h-8 rounded-full bg-white/[.12] px-3 text-xs text-white hover:bg-white/20",
                    press,
                    done &&
                      "bg-emerald-300 text-emerald-950 hover:bg-emerald-200"
                  )}
                  onClick={() =>
                    setCleared(
                      done
                        ? cleared.filter((index) => index !== i)
                        : [...cleared, i]
                    )
                  }
                >
                  {done ? (
                    <>
                      <Undo2 aria-hidden data-icon="inline-start" /> Undo
                    </>
                  ) : (
                    "Free " + (free / 10).toFixed(1) + " GB"
                  )}
                </Button>
              </div>
            </motion.div>
          </div>
        )
      })}
    </div>
  )
}

const periods = ["Monthly", "Yearly"] as const

export function Priority({ before, step }: DemoProps): ReactElement {
  const [period, setPeriod] = useState("Monthly")
  const [choice, setChoice] = useState("")
  const current = step === 1 ? "Yearly" : period
  const annual = current === "Yearly"
  const mutedAction =
    "bg-white/[.08] text-white/90 shadow-none hover:bg-white/15"

  function takeOver(): void {
    if (step) setPeriod(current)
  }

  return (
    <div
      className={panel}
      onPointerDownCapture={takeOver}
      onFocusCapture={takeOver}
    >
      <Tabs
        value={current}
        onValueChange={(value) => {
          setPeriod(String(value))
          setChoice("")
        }}
      >
        <TabsList
          activateOnFocus
          aria-label="Billing period"
          className="relative w-full rounded-full bg-black/30 p-1 group-data-horizontal/tabs:h-10"
        >
          <span
            aria-hidden
            className={cn(
              "absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-[#454545] shadow-sm motion-safe:transition-transform motion-safe:duration-250 motion-safe:ease-(--site-ease)",
              annual && "translate-x-full"
            )}
          />
          {periods.map((value) => (
            <TabsTrigger
              key={value}
              value={value}
              className="rounded-full border-none bg-transparent! text-[13px] text-white/65! shadow-none! motion-reduce:transition-none data-active:text-white!"
            >
              {value}
            </TabsTrigger>
          ))}
        </TabsList>
        {periods.map((value) => (
          <TabsContent value={value} key={value} className="px-2 pt-2 pb-4">
            <div
              className={cn(
                "flex items-center gap-1.5 font-semibold",
                before ? "text-sm font-medium text-white/80" : "text-base"
              )}
            >
              <Sparkles
                aria-hidden
                size={17}
                className={
                  before ? "text-white/80" : "fill-[#c1fdad] text-[#c1fdad]"
                }
              />
              Studio Pro
              {annual && (
                <span
                  className={cn(
                    reveal,
                    "ml-auto text-xs font-medium",
                    before ? "text-white/80" : "text-[#c1fdad]"
                  )}
                >
                  Save 20%
                </span>
              )}
            </div>
            <p className="mt-2 mb-1 flex h-12 items-baseline gap-1.5 text-sm text-white/70">
              <span
                className={cn(
                  reveal,
                  before
                    ? "text-sm leading-[48px]"
                    : "text-[42px] leading-[48px] font-semibold tracking-[-.055em] text-white"
                )}
              >
                {annual ? "$16" : "$20"}
              </span>{" "}
              / month
            </p>
            <p className="text-[13px] text-white/70">
              {annual ? "$192 billed yearly" : "$20 billed monthly"}
            </p>
          </TabsContent>
        ))}
      </Tabs>
      <div className="flex gap-2">
        {["Keep Free", "Upgrade"].map((action, i) => (
          <Button
            key={action}
            aria-pressed={choice === action}
            onClick={() => setChoice(choice === action ? "" : action)}
            className={cn(
              press,
              "h-10 flex-1 px-1 text-[13px] aria-pressed:bg-white/20 aria-pressed:text-white",
              before || !i
                ? mutedAction
                : "bg-[#c1fdad] font-semibold text-[#112308] hover:bg-[#d5ffc8]"
            )}
          >
            {choice === action ? (
              <>
                <Check aria-hidden data-icon="inline-start" />
                Undo
              </>
            ) : (
              action
            )}
          </Button>
        ))}
      </div>
    </div>
  )
}

const books = [
  {
    title: "A field guide to the coast of Japan",
    cover: "bg-linear-to-b from-[#296aba] via-[#ffdbb5] to-[#7aa7bc]",
  },
  {
    title: "Night trains",
    cover: "bg-linear-to-br from-[#de886d] via-[#983466] to-[#39284d]",
  },
]

export function Reflow({ before, step }: DemoProps): ReactElement {
  const [narrow, setNarrow] = useState(false)
  const [query, setQuery] = useState("")
  const [saved, setSaved] = useState<string[]>([])
  const compact = step === 1 || step === 2 || narrow
  const search = step === 2 ? "coast" : query
  const results = books.filter(({ title }) =>
    title.toLowerCase().includes(search.trim().toLowerCase())
  )

  function takeOver(): void {
    if (step) {
      setNarrow(compact)
      setQuery(search)
    }
  }

  return (
    <div
      className={cn(
        panel,
        "motion-safe:transition-[max-width] motion-safe:duration-300 motion-safe:ease-(--site-ease)",
        compact && "max-w-[218px]"
      )}
      onPointerDownCapture={takeOver}
      onFocusCapture={takeOver}
    >
      <div className="mb-2.5 flex items-center justify-between pl-1.5">
        <span className="text-[15px] font-semibold tracking-tight">
          Reading list
        </span>
        <Button
          size="sm"
          className="h-8 rounded-full bg-white/[.08] text-xs hover:bg-white/15"
          onClick={() => setNarrow(!compact)}
        >
          {compact ? (
            <MoveHorizontal aria-hidden data-icon="inline-start" />
          ) : (
            <ArrowLeftRight aria-hidden data-icon="inline-start" />
          )}
          {compact ? "Widen" : "Narrow"}
        </Button>
      </div>
      <div className="relative">
        <Search
          aria-hidden
          size={15}
          className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-white/50"
        />
        <Input
          aria-label="Search reading list"
          placeholder="Search books"
          value={search}
          onChange={(event) => setQuery(event.currentTarget.value)}
          className="h-10 rounded-full border-white/5 pr-8 pl-9 text-[13px] placeholder:text-white/55 focus-visible:ring-white/50 md:text-[13px] dark:bg-black/30"
        />
        {search && (
          <Button
            size="icon-sm"
            className="absolute top-1/2 right-1.5 -translate-y-1/2 rounded-full bg-white/[.08] shadow-none hover:bg-white/15"
            aria-label="Clear book search"
            onClick={() => setQuery("")}
          >
            <X aria-hidden />
          </Button>
        )}
      </div>
      <div
        className={cn(
          "mt-2 grid grid-cols-1 content-start",
          !before && "min-h-32"
        )}
      >
        {results.map(({ title, cover }) => {
          const marked = saved.includes(title)
          return (
            <div
              key={title}
              className={cn(
                reveal,
                "flex items-center gap-2 pl-1.5",
                before ? "h-14" : "min-h-16"
              )}
            >
              <div
                aria-hidden
                className={cn(
                  "relative isolate flex h-[43px] w-8 shrink-0 items-end overflow-hidden rounded-[4px] shadow-[inset_2px_0_2px_#0003,0_3px_6px_#0004]",
                  cover
                )}
              >
                <div className="absolute top-2 right-1.5 size-3 rounded-full bg-[#ffdfac]" />
                <div className="absolute inset-x-0 bottom-0 h-6 bg-black/40 [clip-path:polygon(0_25%,80%_80%,100%_0,100%_100%,0_100%)]" />
                <div className="absolute inset-x-0 bottom-0 h-4 bg-black/50 [clip-path:polygon(0_35%,24%_70%,100%_8%,100%_100%,0_100%)]" />
              </div>
              <span
                className={cn(
                  "min-w-0 flex-1 text-[13px] leading-4 font-medium tracking-[-.01em]",
                  before && "truncate"
                )}
              >
                {title}
              </span>
              <Button
                aria-pressed={marked}
                aria-label={"Bookmark " + title}
                size="icon"
                onClick={() =>
                  setSaved(
                    marked
                      ? saved.filter((entry) => entry !== title)
                      : [...saved, title]
                  )
                }
                className={cn(
                  press,
                  "bg-transparent text-white/65 shadow-none hover:bg-white/10 hover:text-white aria-pressed:bg-transparent aria-pressed:text-[#ffd085]"
                )}
              >
                <Bookmark
                  key={String(marked)}
                  className={cn(
                    marked &&
                      "fill-current motion-safe:animate-in motion-safe:duration-200 motion-safe:zoom-in-75"
                  )}
                  aria-hidden
                />
              </Button>
            </div>
          )
        })}
        {!results.length && (
          <p role="status" className="py-4 text-center text-sm text-white/65">
            No books found
          </p>
        )}
      </div>
    </div>
  )
}

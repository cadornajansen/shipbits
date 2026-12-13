"use client"

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactElement,
} from "react"
import { AnimatePresence, motion } from "motion/react"
import { ChevronLeft, ChevronRight, Plus, X } from "lucide-react"
import { Button } from "../../../components/ui/button"
import { Input } from "../../../components/ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
} from "../../../components/ui/select"
import { useVisibleMediaMotion } from "../../../lib/collection-media"

const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
]
const examples: Record<string, string> = {
  "2026-4-3": "orbit",
  "2026-4-7": "snow",
  "2026-4-17": "record",
  "2026-4-19": "notes",
  "2026-4-22": "earth",
  "2026-4-28": "studio",
}
const ease = [0.2, 0.85, 0.22, 1] as const
const themes = {
  Iris: { accent: "#5aa8ff", light: "#7166db", tint: "#af508d" },
  Ocean: { accent: "#67e1ff", light: "#318eff", tint: "#00bbb8" },
  Mint: { accent: "#67edb6", light: "#2ac993", tint: "#219ac0" },
  Sunset: { accent: "#ffad63", light: "#ff7b3a", tint: "#e24574" },
  Rose: { accent: "#ff8cb1", light: "#f3558b", tint: "#ab4cd8" },
}

function LightPools({
  pace,
  glow,
}: {
  pace: number
  glow: number
}): ReactElement {
  const moving = pace > 0 && glow > 0
  const still = { x: "0%", y: "0%", scaleX: 1, scaleY: 1, rotate: 0 }
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
      style={{ opacity: Math.min(100, Math.max(0, glow)) / 100 }}
    >
      <motion.span
        className="absolute -bottom-[50%] left-[6%] h-[95%] w-[130%] bg-[radial-gradient(closest-side,var(--calendar-light),transparent)]"
        initial={still}
        animate={
          moving
            ? {
                x: ["0%", "-19%", "7%", "0%"],
                y: ["0%", "-9%", "3%", "0%"],
                scaleX: [1, 0.85, 1.19, 1],
                scaleY: [1, 1.28, 1.08, 1],
                rotate: [0, -13, 9, 0],
              }
            : still
        }
        transition={
          moving
            ? { duration: 19 / pace, repeat: Infinity, ease: "easeInOut" }
            : { duration: 0 }
        }
      />
      <motion.span
        className="absolute -bottom-[53%] -left-[42%] h-[91%] w-[112%] bg-[radial-gradient(closest-side,var(--calendar-tint),transparent)] opacity-45"
        initial={still}
        animate={
          moving
            ? {
                x: ["0%", "36%", "9%", "0%"],
                y: ["0%", "2%", "-13%", "0%"],
                scaleX: [1, 1.2, 0.93, 1],
                scaleY: [1, 0.94, 1.19, 1],
                rotate: [0, 16, -10, 0],
              }
            : still
        }
        transition={
          moving
            ? { duration: 23 / pace, repeat: Infinity, ease: "easeInOut" }
            : { duration: 0 }
        }
      />
    </div>
  )
}

// Tiny, self-contained prints keep the gallery usable without a photo service.
function Print({ source }: { source: string }): ReactElement {
  if (source.startsWith("data:")) {
    return (
      <span
        className="block size-full bg-cover bg-center"
        style={{ backgroundImage: `url("${source}")` }}
      />
    )
  }
  return (
    <svg
      className="block size-full bg-[#111]"
      viewBox="0 0 96 96"
      aria-hidden
      fill="white"
      fontSize="9"
      fontWeight="600"
    >
      {source === "snow" && (
        <>
          <rect width="96" height="96" fill="#c5cef6" />
          <circle cx="72" cy="27" r="16" fill="#fcdfbe" />
          <path fill="#eff7ff" d="M0 49 29 29 39 40 59 16 96 47V96H0Z" />
          <path
            fill="#8495c9"
            d="M59 16 54 44 62 37 72 52 57 51 38 63 20 60 0 67V50L30 31 19 48 38 42Z"
          />
          <path fill="#52669f" d="M59 16 96 47V67L83 53 79 54Z" />
          <path fill="#b8c6ec" d="m0 78 96-21v35L0 96Z" />
          <text x="8" y="18" fontSize="10" letterSpacing="2.5">
            ALPINE
          </text>
          <circle cx="50" cy="63" r="4" fill="#121633" />
          <path
            d="M46 67 36 84 44 78 45 94H55L56 78 63 83 54 67Z"
            fill="#121633"
          />
        </>
      )}
      {source === "orbit" && (
        <>
          <circle cx="49" cy="51" r="25" fill="#ff9a7d" />
          <circle cx="40" cy="45" r="19" fill="#ffccae" />
          <text x="10" y="18" fontSize="8">
            Sunday Sessions
          </text>
          <g transform="rotate(20 48 48)">
            <rect x="5" y="39" width="86" height="19" fill="#6050b7" />
            <text x="8" y="53" fontSize="12" letterSpacing=".8">
              HAPPINESS
            </text>
          </g>
        </>
      )}
      {source === "record" && (
        <>
          <rect width="96" height="96" fill="#525be9" />
          <text x="8" y="15">
            Side A
          </text>
          <g transform="rotate(-22 48 48)">
            <circle
              cx="67"
              cy="63"
              r="35"
              fill="#191929"
              stroke="#f0ece4"
              strokeWidth="3"
            />
            <circle cx="67" cy="63" r="13" fill="#59d8ff" />
            <rect x="5" y="26" width="57" height="57" fill="#fa9d36" />
            <path fill="#ec3657" d="M5 39 62 79V48L5 30Z" />
            <text x="10" y="62" fontSize="19" fontWeight="900">
              POP
            </text>
          </g>
        </>
      )}
      {source === "notes" && (
        <>
          <rect width="96" height="96" fill="#e6ded0" />
          {[
            "#fe8099",
            "#fbaacb",
            "#b8f078",
            "#eaf06c",
            "#95acff",
            "#ff956f",
          ].map((color, i) => (
            <g
              key={color}
              transform={`translate(${(i % 3) * 33 + 1} ${i < 3 ? 10 : 50}) rotate(${i % 2 ? 14 : -15} 15 15)`}
            >
              <rect width="31" height="34" fill="#352d453b" y="3" />
              <rect width="31" height="33" fill={color} />
              <text
                x="15"
                y="20"
                textAnchor="middle"
                fontSize="8"
                fill="#372a3d"
              >
                {["IDEA", "DES", "PLAN", "✳", "GO!", "UX"][i]}
              </text>
            </g>
          ))}
        </>
      )}
      {source === "earth" && (
        <>
          <rect width="96" height="96" fill="#fdfef9" />
          <text x="9" y="19" fontSize="15" fill="#71962a">
            Earth
          </text>
          <text x="9" y="35" fontSize="15" fill="#1c2c1a">
            Day
          </text>
          <circle cx="65" cy="65" r="30" fill="#82c8dd" />
          <path
            d="M35 64Q40 35 68 35L69 47 62 53 48 51 51 60 63 67 57 81 49 72ZM92 78Q88 89 74 93L69 80 80 71 76 58 85 51 95 62Z"
            fill="#438040"
          />
          <circle cx="56" cy="54" r="21" fill="#fff" opacity=".19" />
        </>
      )}
      {source === "studio" && (
        <>
          <path d="M0 75 96 28V96H0Z" fill="#383059" />
          <text x="9" y="17">
            Mobile studio
          </text>
          <g transform="rotate(-36 48 48)">
            <rect x="19" y="21" width="31" height="61" rx="5" fill="#f9faf7" />
            <rect x="53" y="40" width="31" height="61" rx="5" fill="#ccd5ff" />
            <path fill="#201c45" d="M23 25H46V52H23ZM57 46H80V73H57Z" />
            <circle cx="69" cy="60" r="8" fill="#af8ffd" />
          </g>
        </>
      )}
    </svg>
  )
}

// Keep a bounded preview in memory and release the full-size local file.
async function localPhoto(file: File): Promise<string> {
  const url = URL.createObjectURL(file)
  try {
    const image = new Image()
    image.src = url
    await image.decode()
    const canvas = document.createElement("canvas")
    const edge = Math.min(image.width, image.height)
    canvas.width = canvas.height = Math.min(768, edge)
    const ctx = canvas.getContext("2d")
    if (!ctx || !edge) throw new Error("Invalid image")
    ctx.drawImage(
      image,
      (image.width - edge) / 2,
      (image.height - edge) / 2,
      edge,
      edge,
      0,
      0,
      canvas.width,
      canvas.height
    )
    return canvas.toDataURL("image/webp", 0.88)
  } finally {
    URL.revokeObjectURL(url)
  }
}

export function PhotoCalendar({
  width = 344,
  speed = 1,
  demo = false,
  theme = "Iris",
  spacing = 4,
  glow = 60,
  drift = 1,
}: {
  width?: number
  speed?: number
  demo?: boolean
  theme?: keyof typeof themes
  spacing?: number
  glow?: number
  drift?: number
}): ReactElement {
  const root = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const menuContainer = useRef<HTMLElement | null>(null)
  const selected = useRef("")
  const returnFocus = useRef<HTMLElement | null>(null)
  const [month, setMonth] = useState(2026 * 12 + 3)
  const [photos, setPhotos] = useState(examples)
  const [preview, setPreview] = useState<number | null>(null)
  const [error, setError] = useState(false)
  const [hover, setHover] = useState<number | null>(null)
  const [step, setStep] = useState(0)
  const playing = useVisibleMediaMotion(root)
  const rate = Math.max(0.5, Math.min(2, speed))
  const duration = playing ? 0.28 / rate : 0
  const pace = playing ? rate * Math.min(2, Math.max(0, drift)) : 0
  const gap = Math.min(10, Math.max(0, spacing))
  const colors = themes[theme]
  const year = Math.floor(month / 12)
  const index = month - year * 12
  const title = `${months[index]} ${year}`
  const first = (new Date(Date.UTC(year, index, 1)).getUTCDay() + 6) % 7
  const count = new Date(Date.UTC(year, index + 1, 0)).getUTCDate()
  const weeks = Math.ceil((first + count) / 7)
  const key = (day: number) => `${year}-${index + 1}-${day}`
  const current = demo && playing ? step : 0

  useEffect(() => {
    if (!playing || !demo) return
    const timer = window.setInterval(
      () => setStep((i) => (i + 1) % 8),
      800 / rate
    )
    return () => window.clearInterval(timer)
  }, [demo, playing, rate])

  function choose(day: number): void {
    setError(false)
    selected.current = key(day)
    input.current?.click()
  }

  function close(): void {
    setPreview(null)
    setError(false)
    requestAnimationFrame(() =>
      returnFocus.current?.focus({ preventScroll: true })
    )
  }

  function dayCell(day: number): ReactElement {
    const photo =
      day === 14 && current >= 2 && current < 7
        ? "record"
        : day === 26 && current >= 5
          ? "snow"
          : photos[key(day)]
    const add =
      !photo &&
      (demo
        ? (day === 14 && current === 1) || (day === 26 && current === 4)
        : hover === day)
    const angle = photo ? [-6, 4, 0, -4, 5][day % 5] : 0
    const body = (
      <AnimatePresence initial={false}>
        <motion.span
          key={photo ? "photo" : add ? "add" : "number"}
          className={
            photo
              ? "absolute inset-0 m-auto aspect-square max-h-full w-[min(10.7cqw,100%)] overflow-hidden rounded-[20%] shadow-[0_2px_7px_#0005]"
              : "absolute inset-0 grid place-items-center"
          }
          initial={{ opacity: 0, scale: 0.52, rotate: add ? -45 : 0 }}
          animate={{ opacity: 1, scale: 1, rotate: angle }}
          exit={{ opacity: 0, scale: 0.52, rotate: add ? 35 : 0 }}
          transition={{ duration, ease }}
        >
          {photo ? (
            <Print source={photo} />
          ) : add ? (
            <span className="grid size-[9cqw] place-items-center rounded-full bg-[var(--calendar-accent)] text-[#081420] shadow-[0_3px_16px_color-mix(in_srgb,var(--calendar-accent)_25%,transparent)]">
              <Plus className="size-[5cqw]!" strokeWidth={2.5} />
            </span>
          ) : (
            day
          )}
        </motion.span>
      </AnimatePresence>
    )
    const style =
      "relative block size-full rounded-[24%] border-0 p-0 text-[4.65cqw] leading-none font-medium text-white"
    return demo ? (
      <span key={day} className={style}>
        {body}
      </span>
    ) : (
      <Button
        key={day}
        type="button"
        variant="ghost"
        className={
          style +
          " hover:bg-transparent focus-visible:ring-[var(--calendar-accent)] active:scale-90 motion-reduce:transition-none dark:hover:bg-transparent"
        }
        aria-label={`${photo ? "View" : "Add"} photo for ${months[index]} ${day}, ${year}`}
        onPointerEnter={() => setHover(day)}
        onPointerLeave={() => setHover(null)}
        onFocus={(e) => {
          if (e.currentTarget.matches(":focus-visible")) setHover(day)
        }}
        onBlur={() => setHover(null)}
        onClick={(e) => {
          if (photo) {
            returnFocus.current = e.currentTarget
            setError(false)
            setPreview(day)
          } else choose(day)
        }}
      >
        {body}
      </Button>
    )
  }

  const arrowStyle =
    "size-[10cqw] rounded-full border-0 p-0 text-[color:var(--calendar-accent)] hover:bg-white/10 dark:hover:bg-white/10 motion-reduce:transition-none"
  return (
    <div
      ref={root}
      aria-hidden={demo || undefined}
      style={
        {
          width,
          "--calendar-accent": colors.accent,
          "--calendar-light": colors.light,
          "--calendar-tint": colors.tint,
          "--calendar-gap": `${gap}px`,
        } as CSSProperties
      }
      className="@container max-w-full select-none"
    >
      <div className="relative overflow-hidden rounded-[5.3cqw] bg-[linear-gradient(145deg,#a3a3a3,transparent_31%,#ffffff0a_60%,var(--calendar-light))] p-px text-white shadow-[0_5px_22px_#0003]">
        <div className="relative rounded-[5cqw] bg-[linear-gradient(130deg,#181818,#090909_52%,#111116)] p-[5cqw] pb-[7.5cqw]">
          <LightPools key={pace} pace={pace} glow={glow} />
          <div className="relative flex flex-col" inert={preview !== null}>
            <div className="flex h-[8cqw] items-center justify-between">
              {demo ? (
                <span className="flex items-center gap-1 text-[4.35cqw] font-medium">
                  {title}
                  <ChevronRight className="size-[4.2cqw] text-[color:var(--calendar-accent)]" />
                </span>
              ) : (
                <Select
                  value={String(index)}
                  onValueChange={(value) => {
                    if (value !== null) setMonth(year * 12 + Number(value))
                  }}
                >
                  <SelectTrigger
                    ref={(trigger) => {
                      // A native modal makes menus mounted outside it inert.
                      menuContainer.current =
                        trigger?.closest("dialog") ??
                        trigger?.ownerDocument.body ??
                        null
                    }}
                    aria-label={`Choose month, ${title}`}
                    className="h-[9cqw]! gap-[1cqw] border-0 bg-transparent! p-0 text-[4.35cqw] font-medium [&_svg]:size-[4.4cqw] [&_svg]:-rotate-90 [&_svg]:text-[color:var(--calendar-accent)] aria-expanded:[&_svg]:rotate-0 motion-safe:[&_svg]:transition-transform"
                  >
                    {title}
                  </SelectTrigger>
                  <SelectContent
                    container={menuContainer}
                    align="start"
                    alignItemWithTrigger={false}
                    sideOffset={6}
                    className="max-h-[min(15rem,var(--available-height))] rounded-2xl bg-[#212121] text-white ring-white/10 motion-reduce:animate-none!"
                  >
                    <SelectGroup>
                      {months.map((name, i) => (
                        <SelectItem
                          key={name}
                          value={String(i)}
                          className="h-8 rounded-xl pl-3 text-[13px] focus:bg-white/10 focus:text-white"
                        >
                          {name}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              )}
              <span className="-mr-[2cqw] flex gap-[3cqw]">
                {[-1, 1].map((offset) => {
                  const Icon = offset < 0 ? ChevronLeft : ChevronRight
                  const icon = (
                    <Icon className="size-[6.4cqw]!" strokeWidth={2.4} />
                  )
                  return demo ? (
                    <span
                      key={offset}
                      className={arrowStyle + " grid place-items-center"}
                    >
                      {icon}
                    </span>
                  ) : (
                    <Button
                      key={offset}
                      type="button"
                      variant="ghost"
                      className={arrowStyle}
                      aria-label={offset < 0 ? "Previous month" : "Next month"}
                      onClick={() => {
                        setMonth(month + offset)
                        setError(false)
                        setHover(null)
                      }}
                    >
                      {icon}
                    </Button>
                  )
                })}
              </span>
            </div>
            <div className="mt-[3.6cqw] grid grid-cols-7 gap-x-[var(--calendar-gap)] text-center text-[3.25cqw] leading-[1.5] font-normal text-white/47 uppercase">
              {weekdays.map((day) => (
                <span key={day}>{day}</span>
              ))}
            </div>
            {/* Keep this wrapper mounted so five-week months can ease into six. */}
            <div
              className="mt-[3cqw] ease-[cubic-bezier(.22,1,.36,1)] motion-safe:transition-[height]"
              style={{
                height: `calc(${weeks * 11.65}cqw + ${(weeks - 1) * gap}px)`,
                transitionDuration: `${duration * 1.5}s`,
              }}
            >
              <motion.div
                key={month}
                initial={playing ? { opacity: 0, y: 5 } : false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration, ease }}
                className="grid h-full auto-rows-fr grid-cols-7 place-items-center gap-[var(--calendar-gap)]"
              >
                {Array.from({ length: first }, (_, i) => (
                  <span key={-i} />
                ))}
                {Array.from({ length: count }, (_, i) => dayCell(i + 1))}
              </motion.div>
            </div>
          </div>
          {!demo && (
            <Input
              ref={input}
              type="file"
              accept="image/*"
              aria-label="Choose a photo"
              className="hidden"
              onChange={async (e) => {
                const file = e.currentTarget.files?.[0]
                if (!file) return
                const date = selected.current
                e.currentTarget.value = ""
                try {
                  const src = await localPhoto(file)
                  setPhotos((previous) => ({ ...previous, [date]: src }))
                  if (preview !== null) close()
                } catch {
                  setError(true)
                }
              }}
            />
          )}
          {preview !== null && (
            <motion.div
              className="absolute inset-0 grid grid-rows-[auto_minmax(0,1fr)_auto] place-items-center gap-[3cqw] rounded-[5cqw] bg-[#101015] p-[5cqw]"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration, ease }}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  e.preventDefault()
                  e.stopPropagation()
                  close()
                }
              }}
            >
              <div className="flex w-full items-center justify-between text-[4.3cqw] font-medium">
                {months[index]} {preview}, {year}
                <Button
                  type="button"
                  size="icon-sm"
                  aria-label="Close photo"
                  autoFocus
                  onClick={close}
                >
                  <X />
                </Button>
              </div>
              <span className="aspect-square h-full max-h-[58cqw] overflow-hidden rounded-[10%]">
                <Print source={photos[key(preview)]} />
              </span>
              <div className="flex gap-2">
                <Button type="button" size="sm" onClick={() => choose(preview)}>
                  Replace
                </Button>
                <Button
                  type="button"
                  size="sm"
                  className="text-red-300"
                  onClick={() => {
                    const next = { ...photos }
                    delete next[key(preview)]
                    setPhotos(next)
                    close()
                  }}
                >
                  Remove
                </Button>
              </div>
            </motion.div>
          )}
          {error && (
            <span
              role="alert"
              className="pointer-events-none absolute inset-x-0 bottom-[1%] text-center text-[3.4cqw] text-rose-300"
            >
              Choose a valid image.
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

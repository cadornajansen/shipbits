"use client"

import { useEffect, useRef, useState, type ReactElement } from "react"
import { ArrowRight, ArrowRightLeft } from "lucide-react"
import { animate, motion } from "motion/react"
import { Button } from "../../../components/ui/button"
import { Slider } from "../../../components/ui/slider"
import { useVisibleMediaMotion } from "../../../lib/collection-media"

// An 11-row departure board. Each one-unit stroke cap lights one LED.
const glyphs = {
  Y: [
    "100000001",
    "100000001",
    "010000010",
    "001000100",
    "000101000",
    "000010000",
    "000010000",
    "000010000",
    "000010000",
    "000010000",
    "000010000",
  ],
  Z: [
    "11111111",
    "00000001",
    "00000010",
    "00000100",
    "00000100",
    "00001000",
    "00010000",
    "00100000",
    "01000000",
    "10000000",
    "11111111",
  ],
  H: [
    "100000001",
    "100000001",
    "100000001",
    "100000001",
    "100000001",
    "111111111",
    "100000001",
    "100000001",
    "100000001",
    "100000001",
    "100000001",
  ],
  N: [
    "100000001",
    "110000001",
    "101000001",
    "100100001",
    "100010001",
    "100001001",
    "100000101",
    "100000011",
    "100000001",
    "100000001",
    "100000001",
  ],
  D: [
    "111111000",
    "100000100",
    "100000010",
    "100000001",
    "100000001",
    "100000001",
    "100000001",
    "100000001",
    "100000010",
    "100000100",
    "111111000",
  ],
}

function lights(code: (keyof typeof glyphs)[]): string {
  let path = ""
  code.forEach((letter, i) => {
    glyphs[letter].forEach((row, y) => {
      for (let x = 0; x < row.length; x++) {
        if (row[x] === "1") path += `M${10 * i + x + 0.5} ${y + 0.5}h.001`
      }
    })
  })
  return path
}

const display = { YYZ: lights(["Y", "Y", "Z"]), HND: lights(["H", "N", "D"]) }
const duration = 14 * 60
const departure = 11 * 60 + 15
const offset = 13 * 60
const initialMinute = 419
const padded = (n: number): string => String(n).padStart(2, "0")

function time(minutes: number): string {
  const hour = Math.floor(minutes / 60) % 24
  return `${hour % 12 || 12}:${padded(minutes % 60)} ${hour >= 12 ? "PM" : "AM"}`
}

function Airport({
  code,
  minutes,
}: {
  code: keyof typeof display
  minutes: number
}): ReactElement {
  const origin = code === "YYZ"
  return (
    <div
      className={`absolute top-[14.8%] ${origin ? "left-[6.7%]" : "left-[35.55%]"}`}
    >
      <svg
        viewBox={origin ? "0 0 28 11" : "0 0 29 11"}
        className="h-[6.25cqw] overflow-visible"
        aria-label={code}
        role="img"
      >
        <path
          d={display[code]}
          stroke="white"
          strokeWidth="1.03"
          strokeLinecap="round"
        />
      </svg>
      <div className="mt-[2.45cqw] text-[4cqw] font-semibold tracking-[-.035em]">
        {origin ? "Toronto" : "Tokyo"}
      </div>
      <div className="mt-[1.85cqw] text-[2.92cqw] font-bold text-white/45">
        {minutes >= 1440 ? "TUE" : "MON"}, {time(minutes)}
      </div>
    </div>
  )
}

export function FlightTracker({
  width = 420,
  speed = 1,
  demo = false,
}: {
  width?: number
  speed?: number
  demo?: boolean
}): ReactElement {
  const root = useRef<HTMLDivElement>(null)
  const playing = useVisibleMediaMotion(root)
  const [elapsed, setElapsed] = useState(initialMinute)
  const [tokyo, setTokyo] = useState(true)
  const rate = Math.min(2, Math.max(0.5, speed))

  useEffect(() => {
    if (!playing) return
    if (!demo) {
      const tick = window.setInterval(
        () => setElapsed((n) => Math.min(duration, n + 1)),
        60000 / rate
      )
      return () => window.clearInterval(tick)
    }
    const loop = animate(
      initialMinute,
      [initialMinute, initialMinute, 655, 655, initialMinute],
      {
        duration: 9 / rate,
        times: [0, 0.17, 0.61, 0.79, 1],
        ease: "easeInOut",
        onUpdate: (n) => setElapsed(Math.round(n)),
        repeat: Infinity,
      }
    )
    return () => loop.stop()
  }, [playing, demo, rate])

  // The two clocks, countdown, and progress all use the same simulated minute.
  const remaining = duration - elapsed
  const dinner = 573 - elapsed
  const meal =
    remaining === 0
      ? "LANDED"
      : remaining <= 45
        ? "DESCENDING"
        : dinner <= 0
          ? "DINNER SERVED"
          : `DINNER IN ${Math.floor(dinner / 60)}:${padded(dinner % 60)}H`
  const zoneStyle =
    "absolute top-[12%] right-[6.5%] flex size-[6cqw] items-center justify-center rounded-full border-0 bg-[#2a2a2a] p-0 text-white shadow-[0_1cqw_1.4cqw_#0005]"
  const icon = (
    <motion.span
      className="block"
      animate={{ rotate: tokyo ? 0 : 180 }}
      transition={{
        duration: playing ? 0.36 / rate : 0,
        ease: [0.18, 0.72, 0.25, 1],
      }}
    >
      <ArrowRightLeft className="size-[3.25cqw]!" strokeWidth={3} />
    </motion.span>
  )
  return (
    <div
      ref={root}
      style={{ width }}
      aria-hidden={demo || undefined}
      className="@container relative isolate aspect-1018/477 max-w-full overflow-hidden rounded-[7%/15%] bg-[#101012] font-sans leading-none text-white tabular-nums shadow-[0_16px_30px_-10px_#0008] select-none"
    >
      <div
        aria-hidden
        className="absolute inset-0 rounded-[inherit] bg-[radial-gradient(ellipse_at_10%_9%,#abbd785e,transparent_22%),linear-gradient(126deg,#272828,#111113_66%,#0d0d10)] shadow-[inset_0_0_1.4cqw_#adb9c151,inset_0_-1.15cqw_2.2cqw_#353d4985,inset_0_.25cqw_.55cqw_#ffffff14]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(circle,#ffffff36_.26cqw,transparent_.38cqw)] [mask-image:radial-gradient(ellipse_42%_83%_at_17%_8%,black,transparent_84%)] [background-size:1.97cqw_1.97cqw]"
      />
      <Airport code="YYZ" minutes={departure + elapsed} />
      <ArrowRight
        aria-hidden
        className="absolute top-[15.1%] left-[26.4%] size-[6cqw] text-[#ff9f0b] drop-shadow-[0_0_1.3cqw_#ff9d00aa]"
        strokeWidth={2.2}
      />
      <Airport code="HND" minutes={departure + offset + elapsed} />

      <div className="absolute top-[11%] right-[5.15%] h-[46.4%] w-[35.4%] rounded-[3.65cqw] border-[.4cqw] border-white/5 bg-[radial-gradient(ellipse_at_43%_81%,#bc690924,transparent_55%),#101011ab] pt-[3.4cqw] pl-[3cqw] text-[2.95cqw] font-bold tracking-[-.025em] whitespace-nowrap shadow-[0_1cqw_5cqw_-2cqw_#ff920022]">
        <motion.div
          key={String(tokyo)}
          initial={playing ? { opacity: 0, y: 4 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: playing ? 0.28 / rate : 0 }}
        >
          <div className="text-[3.45cqw] tracking-[-.035em]">
            ETA {time(departure + duration + (tokyo ? offset : 0))}
          </div>
          <div className="mt-[1.9cqw] text-white/45">
            {tokyo ? "Tokyo" : "Toronto"} Time
          </div>
        </motion.div>
        <div className="mt-[2.45cqw] text-[#ff9d0a] [text-shadow:0_0_2cqw_#ff900066]">
          {meal}
        </div>
        {demo ? (
          <span className={zoneStyle}>{icon}</span>
        ) : (
          <Button
            variant="ghost"
            type="button"
            aria-label={`Show arrival in ${tokyo ? "Toronto" : "Tokyo"} time`}
            className={
              zoneStyle +
              " hover:bg-white/20 active:scale-90 dark:hover:bg-white/20"
            }
            onClick={() => setTokyo((v) => !v)}
          >
            {icon}
          </Button>
        )}
      </div>

      <div className="absolute right-[5.1%] bottom-[11%] left-[5.4%] h-[22.8%] rounded-full bg-[#19191b] shadow-[inset_0_.6cqw_1.7cqw_#000b,inset_0_-.7cqw_.9cqw_#ffffff21] has-focus-visible:ring-2 has-focus-visible:ring-white">
        <div className="absolute inset-[8%_1%]">
          <div
            className="absolute inset-y-0 flex min-w-[8.5cqw] items-center justify-end rounded-full bg-[linear-gradient(105deg,#f2f67c,#edff39_22%,#bcef20_67%,#88c209)] pr-[2.45cqw] shadow-[inset_.4cqw_.7cqw_1cqw_#fff5,inset_0_0_1.9cqw_#142b0899,0_0_.55cqw_#131617,1cqw_-.25cqw_2cqw_#affe2066,0_0_4.6cqw_#98ff1e66] motion-safe:transition-[width] motion-safe:duration-100 motion-safe:ease-linear"
            style={{ width: `${(elapsed / duration) * 100}%` }}
          >
            <svg
              aria-hidden
              viewBox="0 0 44 36"
              className="h-[3.5cqw] fill-white drop-shadow-[0_0_1cqw_#47630061]"
            >
              <path d="M1 8h4l6 7h8L12 1h5l13 14h9q4 0 4 3t-4 3h-9L17 35h-5l7-14h-8l-6 7H1l2-10Z" />
            </svg>
          </div>
          <div
            className={`absolute inset-y-0 flex items-center text-[3cqw] font-bold tracking-[-.025em] ${elapsed / duration > 0.78 ? "left-[5%] text-black/65" : "right-[4%] text-white/40"}`}
          >
            -{Math.floor(remaining / 60)}H {padded(remaining % 60)}M
          </div>
          {!demo && (
            <Slider
              thumbLabel="Minutes into flight"
              value={[elapsed]}
              min={0}
              max={duration}
              step={1}
              onValueChange={(value) =>
                setElapsed(Array.isArray(value) ? value[0] : value)
              }
              className="absolute inset-0 cursor-ew-resize opacity-0 [&>div]:h-full"
            />
          )}
        </div>
      </div>
    </div>
  )
}

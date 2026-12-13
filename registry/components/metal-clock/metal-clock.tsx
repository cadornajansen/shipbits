"use client"

import { useEffect, useRef, useState, type ReactElement } from "react"
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react"
import { Button } from "../../../components/ui/button"
import { useVisibleMediaMotion } from "../../../lib/collection-media"

const zones = [
  ["Kolkata", "Asia/Kolkata"],
  ["London", "Europe/London"],
  ["Sydney", "Australia/Sydney"],
  ["Manila", "Asia/Manila"],
  ["New York", "America/New_York"],
] as const

const sampleTime = 11 * 3600 + 50 * 60 + 58

const chrome = `conic-gradient(
  from 8deg, #89959d, #38404f 13deg, #100f17 33deg, #111823 46deg,
  #566479 52deg, #e0deff 57deg, #b6d1ff 58deg, #7aace4 61deg,
  #e7effd 69deg, #fcdfbe 74deg, #cf9883 78deg, #635f67 83deg, #393c46 95deg,
  #75869a 112deg, #eff7ff 139deg, #c5d0e1 160deg, #f8fbff 174deg,
  #7e8a9f 198deg, #283143 222deg, #121521 240deg, #474e5e 250deg,
  #9aaeca 255deg, #deefff 263deg, #c5dbfa 266deg, #fff4cd 269deg,
  #aa845a 275deg, #504442 281deg, #111622 297deg, #171925 312deg,
  #8c9db6 337deg, #e1edfa 348deg, #89959d
)`

const finishes = {
  Chrome: { metal: chrome, halo: "#d6e8ff" },
  Gold: {
    metal:
      "conic-gradient(from 8deg,#f7ce78,#6f4213 22deg,#39220f 45deg,#ffdb85 58deg,#fffcec 68deg,#ebac4d 86deg,#825017 98deg,#ffe8a0 136deg,#fffce4 165deg,#bd7624 215deg,#6c400e 239deg,#ffedbd 260deg,#fff 265deg,#face65 279deg,#4a2405 315deg,#fff9d2 348deg,#f7ce78)",
    halo: "#ffd375",
  },
  Rose: {
    metal:
      "conic-gradient(from 8deg,#d89685,#703e36 22deg,#3c1923 43deg,#efac9f 58deg,#fff6ec 68deg,#fdc3ab 83deg,#904340 98deg,#efa396 128deg,#fff0e1 165deg,#bc766a 206deg,#571f25 239deg,#f7ba9d 257deg,#fff 265deg,#ffdbc5 279deg,#501f27 315deg,#ffefea 348deg,#d89685)",
    halo: "#ffab99",
  },
  Graphite: {
    metal:
      "conic-gradient(from 8deg,#54565b,#0e1117 26deg,#09090c 46deg,#565b62 62deg,#cfd3db 69deg,#67686b 75deg,#101217 96deg,#42454a 133deg,#8e949d 170deg,#282b31 203deg,#0d0f12 236deg,#828992 262deg,#cfd2d5 266deg,#41444b 277deg,#0a0a10 308deg,#80868e 348deg,#54565b)",
    halo: "#aab7ca",
  },
} as const

const marks = Array.from({ length: 60 }, (_, i) => (
  <path
    key={i}
    transform={`rotate(${i * 6} 265 265)`}
    d={i % 5 ? "M265 35v12" : "M265 34v22"}
    stroke={i % 5 ? "#d9dbdc" : "#67686f"}
    strokeWidth="4.1"
    strokeLinecap="round"
  />
))
const numerals = Array.from({ length: 12 }, (_, i) => {
  const radians = (i * Math.PI) / 6
  return (
    <text
      key={i}
      x={265 + 181 * Math.sin(radians)}
      y={278 - 181 * Math.cos(radians)}
    >
      {i || 12}
    </text>
  )
})

function Hands({ time }: { time: MotionValue<number> }): ReactElement {
  const hour = useTransform(time, (n) => n / 120)
  const minute = useTransform(time, (n) => n / 10)
  const second = useTransform(time, (n) => n * 6)
  const face =
    "absolute inset-0 size-full fill-[#262632] drop-shadow-[0_.6cqw_.65cqw_#10152633]"
  return (
    <>
      <motion.svg
        className={face}
        viewBox="0 0 530 530"
        style={{ rotate: hour }}
      >
        <path d="M257 147a8 8 0 0 1 16 0v82c0 8-5 7-5 16v20h-6v-20c0-9-5-8-5-16z" />
      </motion.svg>
      <motion.svg
        className={face}
        viewBox="0 0 530 530"
        style={{ rotate: minute }}
      >
        <path d="M258.5 98a6.5 6.5 0 0 1 13 0v128c0 7-4 7-4 13v26h-5v-26c0-6-4-6-4-13z" />
        <circle cx="265" cy="265" r="18" />
      </motion.svg>
      <motion.svg
        className="absolute inset-0 size-full fill-[#0874ed] drop-shadow-[0_.45cqw_.85cqw_#006aff66]"
        viewBox="0 0 530 530"
        style={{ rotate: second }}
      >
        <path d="M263 65a2 2 0 0 1 4 0v218c0 5 2 7 2 10v19a4 4 0 0 1-8 0v-19c0-3 2-5 2-10z" />
        <circle cx="265" cy="265" r="11" />
        <circle cx="265" cy="265" r="6" fill="#09549d" />
      </motion.svg>
    </>
  )
}

export function MetalClock({
  width = 296,
  speed = 1,
  demo = false,
  light = false,
  finish = "Chrome",
  rimWidth = 3,
  reflectivity = 75,
  glow = 40,
}: {
  width?: number
  speed?: number
  demo?: boolean
  light?: boolean
  finish?: keyof typeof finishes
  rimWidth?: number
  reflectivity?: number
  glow?: number
}): ReactElement {
  const root = useRef<HTMLDivElement>(null)
  const playing = useVisibleMediaMotion(root)
  const reduced = useReducedMotion()
  const rate = Math.min(2, Math.max(0.5, speed))
  const { metal, halo } = finishes[finish]
  const rim = Math.min(6, Math.max(1, rimWidth))
  const reflection = Math.min(100, Math.max(0, reflectivity)) / 100
  const intensity = Math.min(100, Math.max(0, glow)) / 100
  const [index, setIndex] = useState(0)
  const [city, zone] = zones[index]
  const [label, setLabel] = useState("")
  const time = useMotionValue(sampleTime)
  const glint = useSpring(0, { stiffness: 115, damping: 19 })
  const shine = useSpring(0, { stiffness: 200, damping: 25 })

  useEffect(() => {
    // Keep the gallery sample deterministic. Live time never follows the preview speed.
    if (demo) {
      if (!playing) return
      // A full 12-hour loop keeps all three hands aligned across the seam.
      const sweep = animate(time, [sampleTime, sampleTime + 43200], {
        repeat: Infinity,
        ease: "linear",
        duration: 21600 / rate,
      })
      return () => sweep.stop()
    }
    if (!playing && !reduced) return
    const dial = new Intl.DateTimeFormat("en-GB", {
      timeZone: zone,
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
    const digital = new Intl.DateTimeFormat("en-US", {
      timeZone: zone,
      hour: "numeric",
      minute: "2-digit",
    })
    let timer: number
    function sync(): void {
      const now = new Date()
      const [hour, minute] = dial.format(now).split(":").map(Number)
      const seconds = now.getSeconds() + now.getMilliseconds() / 1000
      const start = hour * 3600 + minute * 60 + seconds
      const remaining = 60 - seconds
      setLabel(digital.format(now))
      time.set(start)
      if (playing)
        animate(time, start + remaining, {
          duration: remaining,
          ease: "linear",
        })
      timer = window.setTimeout(sync, remaining * 1000 + 10)
    }
    timer = window.setTimeout(sync, 0)
    return () => {
      clearTimeout(timer)
      time.stop()
    }
  }, [demo, playing, rate, reduced, time, zone])

  const dial = (
    <span
      aria-hidden
      className="relative block aspect-square w-full rounded-full shadow-[0_3cqw_6cqw_#0004,0_.7cqw_1.5cqw_#0003]"
    >
      <span
        className="absolute inset-x-[13%] -bottom-[3%] h-[15%] rounded-[50%] blur-[6cqw]"
        style={{
          backgroundColor: halo,
          opacity: intensity * 0.66,
          boxShadow: `0 0 ${intensity * 9}cqw ${intensity * intensity * 4}cqw ${halo}`,
        }}
      />
      <span className="absolute inset-0 overflow-hidden rounded-full">
        <span
          className="absolute inset-0 rounded-full"
          style={{
            background: metal,
            filter: `contrast(${0.25 + reflection})`,
          }}
        >
          <motion.span
            className="absolute inset-0 rounded-full"
            style={{ background: metal, opacity: reflection * 0.94 }}
            animate={{ rotate: playing && reflection > 0 ? [0, 360] : 0 }}
            transition={
              playing && reflection > 0
                ? { duration: 26 / rate, ease: "linear", repeat: Infinity }
                : { duration: 0 }
            }
          />
          <span className="absolute inset-0" style={{ opacity: reflection }}>
            <motion.span
              className="absolute inset-0 rounded-full"
              style={{
                rotate: glint,
                opacity: shine,
                background: `conic-gradient(from -48deg, transparent,${halo}99 24deg,#fff 46deg,#fff4d4 49deg,transparent 90deg)`,
              }}
            />
          </span>
        </span>
        <span className="absolute inset-0 rounded-full shadow-[inset_0_.24cqw_.25cqw_#ffffffb0,inset_0_-.55cqw_.65cqw_#111828b0]" />
        <span
          className="absolute rounded-full bg-[linear-gradient(160deg,#3c414c,#fafbff_48%,#a6afbe)] shadow-[0_0_1.3cqw_#0f1421ab]"
          style={{ inset: `${rim - 0.3}%` }}
        />
        <span
          className="absolute rounded-full bg-[radial-gradient(ellipse_at_52%_61%,#edf2f8_15%,#f3f3f4_58%,#e0e0e1_100%)] shadow-[inset_0_1.45cqw_3.8cqw_#0001,inset_0_-.7cqw_1.2cqw_#fff]"
          style={{ inset: `${rim + 0.25}%` }}
        />
        <span className="absolute" style={{ inset: `${rim - 3}%` }}>
          <svg
            viewBox="0 0 530 530"
            className="absolute inset-0 size-full fill-[#292933] font-sans font-medium"
          >
            {marks}
            <g fontSize="36" textAnchor="middle" letterSpacing="-1.3">
              {numerals}
            </g>
          </svg>
          <Hands time={time} />
        </span>
      </span>
    </span>
  )
  return (
    <div
      ref={root}
      style={{ width }}
      className="@container relative max-w-full select-none"
    >
      {demo ? (
        dial
      ) : (
        <Button
          type="button"
          variant="ghost"
          className="flex h-auto w-full flex-col gap-[5cqw] rounded-full border-0 p-0 hover:bg-transparent focus-visible:ring-blue-500 active:not-aria-[haspopup]:translate-none dark:hover:bg-transparent"
          aria-label={`${city} ${label}. Switch time zone`}
          onClick={() => setIndex((i) => (i + 1) % zones.length)}
          onKeyDown={(e) => {
            if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return
            e.preventDefault()
            setIndex(
              (i) =>
                (i + zones.length + (e.key === "ArrowRight" ? 1 : -1)) %
                zones.length
            )
          }}
          onPointerMove={(event) => {
            if (!playing) return
            const box = event.currentTarget.getBoundingClientRect()
            const angle =
              (Math.atan2(
                event.clientX - box.left - box.width / 2,
                box.top + box.width / 2 - event.clientY
              ) *
                180) /
              Math.PI
            const previous = glint.get()
            glint.set(angle + 360 * Math.round((previous - angle) / 360))
            shine.set(0.85)
          }}
          onPointerLeave={() => shine.set(0)}
        >
          {dial}
          <span
            className={`text-[5cqw] leading-5 font-medium tracking-tight tabular-nums ${light ? "text-black/70" : "text-white/75"}`}
          >
            {city}
            {label && " · " + label}
          </span>
        </Button>
      )}
    </div>
  )
}

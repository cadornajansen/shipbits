"use client"

import { useEffect, useRef, useState, type ReactElement } from "react"
import { Cloud, CloudRain, Navigation, Sun } from "lucide-react"
import { motion } from "motion/react"
import { GlassCard } from "../../../components/liquid-glass/glass-card"
import { Button } from "../../../components/ui/button"
import { useVisibleMediaMotion } from "../../../lib/collection-media"

const conditions = { Cloudy: Cloud, Sunny: Sun, Showers: CloudRain }
export type Forecast = {
  city: string
  condition: keyof typeof conditions
  /** Temperatures in Celsius. */
  temperature: number
  high: number
  low: number
}

const samples: Forecast[] = [
  { city: "Istanbul", condition: "Cloudy", temperature: 16, high: 19, low: 15 },
  { city: "Manila", condition: "Sunny", temperature: 30, high: 32, low: 25 },
  { city: "Tokyo", condition: "Showers", temperature: 21, high: 23, low: 18 },
]
const colors = [
  "#ff6b3d",
  "#30d158",
  "#ff375f",
  "#ffd60a",
  "#bf5af2",
  "#0a84ff",
]

function PillRow({
  reverse,
  playing,
  speed,
}: {
  reverse: boolean
  playing: boolean
  speed: number
}): ReactElement {
  return (
    <div
      data-glass-marquee=""
      className="flex w-max"
      style={{
        animationDuration: `${(reverse ? 24 : 20) / speed}s`,
        animationDirection: reverse ? "reverse" : "normal",
        animationPlayState: playing ? "running" : "paused",
      }}
    >
      {/* The kit moves the strip by half its width. Each half includes the trailing gap. */}
      {[0, 1].map((copy) => (
        <div key={copy} className="flex shrink-0 gap-3 pr-3">
          {colors.map((color, i) => (
            <span
              key={color}
              className="aspect-2/1 h-[clamp(40px,13.3cqw,56px)] shrink-0 rounded-full"
              style={{
                backgroundColor: reverse
                  ? colors[(i + 3) % colors.length]
                  : color,
              }}
            />
          ))}
        </div>
      ))}
    </div>
  )
}

export function GlassWeather({
  width = 420,
  speed = 1,
  demo = false,
  forecasts = samples,
}: {
  width?: number
  speed?: number
  demo?: boolean
  forecasts?: readonly Forecast[]
}): ReactElement {
  const root = useRef<HTMLDivElement>(null)
  const playing = useVisibleMediaMotion(root)
  const [index, setIndex] = useState(0)
  const [fahrenheit, setFahrenheit] = useState(false)
  const rate = Math.max(0.5, Math.min(2, speed))
  const cities = forecasts.length ? forecasts : samples
  const current = index % cities.length
  const weather = cities[current]
  const Icon = conditions[weather.condition]

  useEffect(() => {
    if (!demo || !playing || cities.length === 1) return
    const timer = window.setInterval(
      () => setIndex((i) => (i + 1) % cities.length),
      4600 / rate
    )
    return () => window.clearInterval(timer)
  }, [demo, playing, rate, cities.length])

  function degrees(celsius: number): string {
    return Math.round(fahrenheit ? celsius * 1.8 + 32 : celsius) + "°"
  }

  const unit = fahrenheit ? "°F" : "°C"
  const unitStyle =
    "absolute top-[1em] right-[1em] flex h-[1.8em] min-w-[2.3em] items-center justify-center rounded-full border border-current/15 bg-current/5 px-1 text-[.82em] font-semibold text-inherit shadow-none"
  return (
    <div
      ref={root}
      style={{ width }}
      className="@container relative flex max-w-full items-center justify-center py-4"
      aria-hidden={demo || undefined}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 flex flex-col justify-center gap-3 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
      >
        <PillRow playing={playing} speed={rate} reverse={false} />
        <PillRow playing={playing} speed={rate} reverse />
      </div>
      <GlassCard
        role="group"
        aria-label="Weather"
        live={playing}
        className="relative size-[clamp(158px,48cqw,202px)] rounded-[1.75em] text-[clamp(13px,3.9cqw,16.6px)]"
      >
        <div
          aria-live={demo ? "off" : "polite"}
          className="pointer-events-none absolute inset-[1.1em]"
        >
          <motion.div
            key={weather.city}
            initial={playing ? { opacity: 0, y: 6 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: playing ? 0.34 / rate : 0,
              ease: [0.2, 0.8, 0.2, 1],
            }}
            className="flex size-full flex-col justify-between text-[.87em] leading-[1.35] font-semibold tracking-tight"
          >
            <div>
              <span className="flex max-w-[77%] items-center gap-1">
                <span className="truncate">{weather.city}</span>
                <Navigation
                  aria-hidden
                  className="size-[.8em] shrink-0 fill-current"
                />
              </span>
              <motion.span
                key={unit}
                className="mt-0.5 block text-[3.4em] leading-none font-light tracking-[-.055em]"
                initial={playing ? { opacity: 0, y: 3 } : false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: playing ? 0.25 / rate : 0 }}
              >
                {degrees(weather.temperature)}
              </motion.span>
            </div>
            <div className="text-[.94em]">
              <Icon aria-hidden className="mb-1 size-[1.4em] fill-current" />
              <p>{weather.condition}</p>
              <p className="opacity-75">
                H:{degrees(weather.high)} L:{degrees(weather.low)}
              </p>
            </div>
          </motion.div>
        </div>
        {cities.length > 1 && (
          <>
            <div
              aria-hidden
              className="absolute right-[1.15em] bottom-[1.45em] flex gap-1"
            >
              {cities.map((city, i) => (
                <span
                  key={city.city}
                  className="size-1.5 rounded-full bg-current opacity-30 data-[current=true]:opacity-100 motion-safe:transition-opacity"
                  data-current={i === current}
                />
              ))}
            </div>
            {!demo && (
              <Button
                type="button"
                aria-label={`Next city, currently ${weather.city}`}
                className="absolute inset-0 size-full cursor-pointer rounded-[inherit] bg-transparent shadow-none hover:bg-white/5"
                onClick={() => setIndex((current + 1) % cities.length)}
                onKeyDown={(event) => {
                  if (event.key !== "ArrowRight" && event.key !== "ArrowLeft")
                    return
                  event.preventDefault()
                  setIndex(
                    (current +
                      (event.key === "ArrowRight" ? 1 : -1) +
                      cities.length) %
                      cities.length
                  )
                }}
              />
            )}
          </>
        )}
        {demo ? (
          <span className={unitStyle}>{unit}</span>
        ) : (
          <Button
            type="button"
            aria-label={fahrenheit ? "Show Celsius" : "Show Fahrenheit"}
            className={
              unitStyle +
              " cursor-pointer after:absolute after:-inset-2 hover:bg-current/15"
            }
            onClick={() => setFahrenheit(!fahrenheit)}
          >
            {unit}
          </Button>
        )}
      </GlassCard>
    </div>
  )
}

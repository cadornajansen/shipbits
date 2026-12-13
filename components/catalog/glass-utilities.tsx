"use client"

import {
  Bluetooth,
  Flashlight,
  Moon,
  Plane,
  Signal,
  Sun,
  Volume1,
  Volume2,
  VolumeX,
  Wifi,
  type LucideIcon,
} from "lucide-react"
import { useState, type ReactElement } from "react"
import { playGlassSound } from "@/lib/glass-sound"
import { GlassSurface } from "@/registry/effects/glass/glass-link"

const pressMotion =
  "motion-safe:transition-[scale,background-color,color,box-shadow] motion-safe:duration-300 motion-safe:ease-[cubic-bezier(.2,.85,.25,1.2)] motion-safe:enabled:hover:scale-[1.035] motion-safe:enabled:active:scale-[.91]"

function GlassTile({ radius }: { radius: number }): ReactElement {
  return (
    <GlassSurface
      aria-hidden="true"
      settings={{
        radius,
        depth: 13,
        refraction: 92,
        dispersion: 76,
        frost: 8,
        lightIntensity: 75,
        tint: "#dadeed",
        fillOpacity: 12,
      }}
      className="pointer-events-none absolute inset-0 min-h-0"
    />
  )
}

type ToggleProps = {
  label: string
  icon: LucideIcon
  active: boolean
  volume: number
  onClick: () => void
  color: string
  disabled?: boolean
}

function RadioToggle({
  label,
  icon: Icon,
  active,
  volume,
  onClick,
  color,
  disabled,
}: ToggleProps): ReactElement {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={active}
      title={label}
      disabled={disabled}
      onClick={() => {
        playGlassSound(active ? "off" : "on", volume / 100)
        onClick()
      }}
      className={`relative grid size-full cursor-pointer place-items-center rounded-full text-white shadow-[inset_0_1px_0_#ffffff24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-default disabled:opacity-40 ${pressMotion} ${active ? color : "bg-white/15 hover:bg-white/25"}`}
    >
      <Icon aria-hidden="true" className="size-5 sm:size-6" strokeWidth={2.6} />
    </button>
  )
}

function Fader({
  name,
  value,
  onChange,
}: {
  name: "Brightness" | "Volume"
  value: number
  onChange: (next: number) => void
}): ReactElement {
  const brightness = name === "Brightness"
  const Icon = brightness
    ? Sun
    : value === 0
      ? VolumeX
      : value < 50
        ? Volume1
        : Volume2
  return (
    <div className="group relative row-span-2 overflow-hidden rounded-full has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-white">
      <GlassTile radius={50} />
      <div
        aria-hidden="true"
        style={{ height: `${value}%` }}
        className="pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-[#e6f7ff] to-white shadow-[0_-1px_0_#ffffffc0] motion-safe:transition-[height] motion-safe:duration-75 motion-safe:ease-out"
      />
      <Icon
        aria-hidden="true"
        strokeWidth={2.5}
        className={`pointer-events-none absolute bottom-[15%] left-1/2 size-5 -translate-x-1/2 sm:size-6 ${value < 32 ? "text-white" : brightness ? "text-[#9a6800]" : "text-[#0077a6]"}`}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-3 mx-auto w-fit rounded-full bg-black/70 px-1.5 py-0.5 text-[10px] font-semibold text-white tabular-nums opacity-0 group-focus-within:opacity-100 group-hover:opacity-100"
      >
        {value}%
      </span>
      <input
        type="range"
        aria-label={name}
        aria-valuetext={`${value}%`}
        min={0}
        max={100}
        step={1}
        value={value}
        onChange={(event) => onChange(event.currentTarget.valueAsNumber)}
        className="absolute inset-0 size-full cursor-pointer touch-none opacity-0 [direction:rtl] [writing-mode:vertical-lr] forced-colors:opacity-100"
      />
    </div>
  )
}

export function GlassUtilities(): ReactElement {
  const [wifi, setWifi] = useState(true)
  const [bluetooth, setBluetooth] = useState(true)
  const [airplane, setAirplane] = useState(false)
  const [cellular, setCellular] = useState(true)
  const [focus, setFocus] = useState(false)
  const [flashlight, setFlashlight] = useState(false)
  const [brightness, setBrightness] = useState(54)
  const [volume, setVolume] = useState(80)
  const [lastVolume, setLastVolume] = useState(80)
  function changeVolume(next: number): void {
    if (next === 0 && volume > 0) setLastVolume(volume)
    setVolume(next)
  }
  function toggleMute(): void {
    const muted = volume === 0
    playGlassSound(muted ? "on" : "off", (muted ? lastVolume : volume) / 100)
    changeVolume(muted ? lastVolume : 0)
  }
  const SoundIcon = volume === 0 ? VolumeX : Volume2
  const buttonStyle = `relative grid size-full cursor-pointer place-items-center rounded-full text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${pressMotion}`
  return (
    <section
      aria-label="Control Center preview"
      className="relative isolate grid min-h-[260px] min-w-0 place-items-center overflow-hidden rounded-3xl bg-[#191919] px-4 py-7 shadow-(--site-ring) sm:min-h-[332px]"
    >
      <div className="relative grid auto-rows-(--unit) grid-cols-[repeat(4,var(--unit))] gap-2.5 [--unit:clamp(3rem,15vw,4.25rem)] sm:gap-3">
        <div
          role="group"
          aria-label="Connectivity"
          style={{ filter: `brightness(${0.74 + brightness * 0.0048})` }}
          className="relative col-span-2 row-span-2 grid grid-cols-2 grid-rows-2 gap-2 rounded-[28px] p-2"
        >
          <GlassTile radius={28} />
          <RadioToggle
            label="Airplane mode"
            icon={Plane}
            active={airplane}
            volume={volume}
            onClick={() => setAirplane(!airplane)}
            color="bg-orange-500"
          />
          <RadioToggle
            label="Cellular data"
            icon={Signal}
            active={cellular && !airplane}
            volume={volume}
            disabled={airplane}
            onClick={() => setCellular(!cellular)}
            color="bg-[#269c62]"
          />
          <RadioToggle
            label="Wi-Fi"
            icon={Wifi}
            active={wifi}
            volume={volume}
            onClick={() => setWifi(!wifi)}
            color="bg-[#147deb]"
          />
          <RadioToggle
            label="Bluetooth"
            icon={Bluetooth}
            active={bluetooth}
            volume={volume}
            onClick={() => setBluetooth(!bluetooth)}
            color="bg-[#147deb]"
          />
        </div>
        <Fader
          name="Brightness"
          value={brightness}
          onChange={(next) => {
            setBrightness(next)
            playGlassSound("tick", volume / 100)
          }}
        />
        <Fader
          name="Volume"
          value={volume}
          onChange={(next) => {
            changeVolume(next)
            playGlassSound("tick", next / 100)
          }}
        />
        <div className="relative col-span-2 rounded-full">
          <GlassTile radius={50} />
          <button
            type="button"
            aria-label="Focus"
            aria-pressed={focus}
            onClick={() => {
              playGlassSound(focus ? "off" : "on", volume / 100)
              setFocus(!focus)
            }}
            className={`relative flex size-full cursor-pointer items-center justify-center gap-2 rounded-full text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white aria-pressed:bg-indigo-400/15 ${pressMotion}`}
          >
            <span
              className={`grid size-8 place-items-center rounded-full ${focus ? "bg-indigo-500" : "bg-white/15"}`}
            >
              <Moon aria-hidden="true" className="size-4 fill-current" />
            </span>
            Focus
          </button>
        </div>
        <div className="relative rounded-full">
          <GlassTile radius={50} />
          <button
            type="button"
            aria-label="Flashlight"
            aria-pressed={flashlight}
            title="Flashlight"
            onClick={() => {
              playGlassSound(flashlight ? "off" : "on", volume / 100)
              setFlashlight(!flashlight)
            }}
            className={`${buttonStyle} aria-pressed:bg-amber-100 aria-pressed:text-amber-900 aria-pressed:shadow-[0_0_16px_#ffe5a42e]`}
          >
            <Flashlight aria-hidden="true" className="size-5 sm:size-6" />
          </button>
        </div>
        <div className="relative rounded-full">
          <GlassTile radius={50} />
          <button
            type="button"
            aria-label="Mute"
            aria-pressed={volume === 0}
            title="Mute"
            onClick={toggleMute}
            className={`${buttonStyle} aria-pressed:bg-white/85 aria-pressed:text-zinc-900`}
          >
            <SoundIcon aria-hidden="true" className="size-5 sm:size-6" />
          </button>
        </div>
      </div>
    </section>
  )
}

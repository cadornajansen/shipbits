"use client"

import { useId, type ReactElement } from "react"

import type { GlassSettings } from "@/registry/effects/glass/glass-optics"

type GlassControlsProps = {
  settings: GlassSettings
  onChange: (settings: GlassSettings) => void
}

type NumericSetting = Exclude<keyof GlassSettings, "tint">

type RangeControl = {
  key: NumericSetting
  label: string
  min: number
  max: number
  step?: number
  unit: "°" | "%" | "px"
}

type ControlGroup = {
  title: string
  controls: RangeControl[]
}

const controlGroups: ControlGroup[] = [
  {
    title: "Light",
    controls: [
      { key: "lightAngle", label: "Angle", min: -180, max: 180, unit: "°" },
      {
        key: "lightIntensity",
        label: "Intensity",
        min: 0,
        max: 100,
        unit: "%",
      },
      { key: "splay", label: "Splay", min: 0, max: 100, unit: "%" },
    ],
  },
  {
    title: "Optics",
    controls: [
      { key: "refraction", label: "Refraction", min: 0, max: 100, unit: "%" },
      { key: "depth", label: "Depth", min: 0, max: 30, step: 0.5, unit: "px" },
      { key: "dispersion", label: "Dispersion", min: 0, max: 100, unit: "%" },
      { key: "frost", label: "Frost", min: 0, max: 20, step: 0.5, unit: "px" },
    ],
  },
  {
    title: "Surface",
    controls: [
      { key: "radius", label: "Corner radius", min: 0, max: 30, unit: "px" },
      {
        key: "fillOpacity",
        label: "Tint opacity",
        min: 0,
        max: 100,
        unit: "%",
      },
    ],
  },
]

export function GlassControls({
  settings,
  onChange,
}: GlassControlsProps): ReactElement {
  const id = useId()

  return (
    <div>
      {controlGroups.map((group) => (
        <section
          key={group.title}
          aria-labelledby={`${id}-${group.title}`}
          className="border-t border-white/[.055] px-4 py-4"
        >
          <h3
            id={`${id}-${group.title}`}
            className="mb-3 text-xs font-medium text-[#d1d1d1]"
          >
            {group.title}
          </h3>
          <div className="space-y-2">
            {group.controls.map((control) => {
              const value = settings[control.key]
              const inputId = `${id}-${control.key}`
              const progress =
                ((value - control.min) / (control.max - control.min)) * 100
              return (
                <div
                  key={control.key}
                  className="group relative rounded-[7px] bg-[#252525] text-xs has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-[#a9c9ff] forced-colors:border"
                >
                  <span
                    aria-hidden="true"
                    style={{ width: `${progress}%` }}
                    className="pointer-events-none absolute inset-y-0 left-0 rounded-[7px] bg-[#353535] shadow-[inset_0_0_0_1px_#ffffff06] group-hover:bg-[#393939] group-active:bg-[#414141] motion-safe:transition-[width,background-color] motion-safe:duration-100 motion-safe:ease-[cubic-bezier(.22,1,.36,1)] forced-colors:hidden"
                  />
                  <div className="pointer-events-none relative flex h-8 items-center justify-between gap-2 px-3 select-none">
                    <label htmlFor={inputId}>{control.label}</label>
                    <output
                      htmlFor={inputId}
                      aria-live="off"
                      className="text-[#e1e1e1] tabular-nums"
                    >
                      {value}
                      {control.unit}
                    </output>
                  </div>
                  <input
                    id={inputId}
                    type="range"
                    min={control.min}
                    max={control.max}
                    step={control.step ?? 1}
                    value={value}
                    aria-valuetext={`${value}${control.unit}`}
                    onChange={(event) =>
                      onChange({
                        ...settings,
                        [control.key]: event.currentTarget.valueAsNumber,
                      })
                    }
                    className="absolute inset-0 m-0 h-full w-full cursor-ew-resize opacity-0 forced-colors:static forced-colors:block forced-colors:h-4 forced-colors:opacity-100"
                  />
                </div>
              )
            })}
            {group.title === "Surface" && (
              <div className="relative flex h-8 items-center justify-between gap-3 rounded-[7px] bg-[#252525] px-3 text-xs has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-[#a9c9ff]">
                <label htmlFor={`${id}-tint`}>Tint color</label>
                <div className="flex items-center gap-2">
                  <output
                    htmlFor={`${id}-tint`}
                    aria-live="off"
                    className="text-[#c4c4c4] uppercase tabular-nums"
                  >
                    {settings.tint}
                  </output>
                  <span
                    aria-hidden="true"
                    className="size-3.5 rounded-full border border-white/25"
                    style={{ backgroundColor: settings.tint }}
                  />
                  <input
                    id={`${id}-tint`}
                    type="color"
                    value={settings.tint}
                    onChange={(event) =>
                      onChange({ ...settings, tint: event.currentTarget.value })
                    }
                    className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                  />
                </div>
              </div>
            )}
          </div>
        </section>
      ))}
    </div>
  )
}

"use client"

import { Popover } from "@base-ui/react/popover"
import { Check, ChevronDown, X } from "lucide-react"
import {
  useId,
  useRef,
  useState,
  type FormEvent,
  type ReactElement,
} from "react"

import { Button } from "@/components/ui/button"
import { playGlassSound } from "@/lib/glass-sound"
import {
  defaultGlassSettings,
  normalizeGlassSettings,
  type GlassSettings,
} from "@/registry/effects/glass/glass-optics"

type GlassPreset = { name: string; settings: GlassSettings }

const storageKey = "shipbits.glass.presets.v1"
const builtIns: GlassPreset[] = [
  { name: "Original", settings: { ...defaultGlassSettings } },
  {
    name: "Clear",
    settings: {
      ...defaultGlassSettings,
      frost: 0,
      fillOpacity: 5,
      refraction: 95,
      dispersion: 65,
      radius: 30,
      lightIntensity: 90,
    },
  },
  {
    name: "Frosted",
    settings: {
      ...defaultGlassSettings,
      frost: 14,
      tint: "#a8b4b1",
      fillOpacity: 28,
      refraction: 45,
      dispersion: 10,
      splay: 50,
      lightIntensity: 65,
    },
  },
]

function hasName(preset: GlassPreset, name: string): boolean {
  return preset.name.toLowerCase() === name.trim().toLowerCase()
}

function matchesSettings(first: GlassSettings, second: GlassSettings): boolean {
  return (Object.keys(defaultGlassSettings) as (keyof GlassSettings)[]).every(
    (key) => first[key] === second[key]
  )
}

function readSaved(): GlassPreset[] {
  const raw = localStorage.getItem(storageKey)
  if (!raw) return []
  let entries: unknown
  try {
    entries = JSON.parse(raw)
  } catch {
    return []
  }
  if (!Array.isArray(entries)) return []

  const saved: GlassPreset[] = []
  for (const entry of entries) {
    if (!entry || typeof entry.name !== "string" || !entry.settings) continue
    const name = entry.name.trim()
    if (
      !name ||
      name.length > 48 ||
      [...builtIns, ...saved].some((preset) => hasName(preset, name))
    )
      continue
    const settings = normalizeGlassSettings(entry.settings)
    if (
      !matchesSettings(settings, entry.settings) ||
      settings.depth > 30 ||
      settings.frost > 20 ||
      settings.radius > 30
    )
      continue
    saved.push({ name, settings })
  }
  return saved
}

export function GlassPresets({
  settings,
  onApply,
}: {
  settings: GlassSettings
  onApply: (next: GlassSettings) => void
}): ReactElement {
  const [open, setOpen] = useState(false)
  const [saved, setSaved] = useState<GlassPreset[]>([])
  const [name, setName] = useState("")
  const [lastApplied, setLastApplied] = useState("")
  const [message, setMessage] = useState("")
  const inputId = useId()
  const inputRef = useRef<HTMLInputElement>(null)
  const presets = [...builtIns, ...saved]
  const matches = presets.filter((preset) =>
    matchesSettings(preset.settings, settings)
  )
  const selected =
    matches.find((preset) => preset.name === lastApplied) ?? matches[0]
  const reserved = builtIns.some((preset) => hasName(preset, name))
  const existing = saved.find((preset) => hasName(preset, name))

  function changeOpen(next: boolean): void {
    setOpen(next)
    setMessage("")
    setName("")
    if (!next) return
    try {
      setSaved(readSaved())
    } catch {
      setMessage(
        "Browser storage is unavailable. Built-in presets are available."
      )
    }
  }

  function changeSaved(
    update: (current: GlassPreset[]) => GlassPreset[],
    success: string
  ): boolean {
    try {
      const next = update(readSaved())
      localStorage.setItem(storageKey, JSON.stringify(next))
      setSaved(next)
      setMessage(success)
      return true
    } catch {
      setMessage("Couldn't save this change in your browser.")
      return false
    }
  }

  function save(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault()
    const trimmed = name.trim()
    if (!trimmed || reserved) return
    const stored = changeSaved(
      (current) => {
        const previous = current.find((preset) => hasName(preset, trimmed))
        if (!previous) return [...current, { name: trimmed, settings }]
        return current.map((preset) =>
          preset === previous ? { ...preset, settings } : preset
        )
      },
      `Saved ${existing?.name ?? trimmed}.`
    )
    if (stored) {
      setLastApplied(existing?.name ?? trimmed)
      setName("")
      playGlassSound("confirm")
    }
  }

  return (
    <Popover.Root open={open} onOpenChange={changeOpen}>
      <Popover.Trigger
        render={<Button type="button" variant="secondary" size="sm" />}
        className="gap-1.5 rounded-full border-white/[.035] bg-[#292929] px-3 text-[#ededed] hover:bg-[#343434] aria-expanded:bg-[#343434] motion-reduce:transition-none"
      >
        Presets{" "}
        <ChevronDown aria-hidden="true" className="size-3 text-[#bdbdbd]" />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner
          align="start"
          sideOffset={7}
          collisionPadding={12}
          className="z-50"
        >
          <Popover.Popup className="w-64 max-w-(--available-width) origin-(--transform-origin) rounded-xl border border-white/[.07] bg-[#202020] p-2 text-[13px] text-[#f2f2f2] shadow-[0_12px_36px_#0005] outline-none motion-safe:transition-[opacity,transform] motion-safe:duration-150 motion-safe:ease-out motion-safe:data-ending-style:scale-95 motion-safe:data-ending-style:opacity-0 motion-safe:data-starting-style:scale-95 motion-safe:data-starting-style:opacity-0">
            <Popover.Title className="sr-only">Glass presets</Popover.Title>
            <ul className="max-h-[min(16rem,40dvh)] [scrollbar-width:none] space-y-0.5 overflow-y-auto overscroll-contain">
              {presets.map((preset, index) => (
                <li key={preset.name} className="flex items-center gap-1">
                  <button
                    type="button"
                    aria-pressed={selected?.name === preset.name}
                    onClick={() => {
                      onApply({ ...preset.settings })
                      setLastApplied(preset.name)
                      setOpen(false)
                      playGlassSound("tap")
                    }}
                    className="focus-visible:outline-inset flex h-8 min-w-0 flex-1 items-center justify-between gap-2 rounded-lg px-2.5 text-left hover:bg-white/[.055] focus-visible:outline-2 focus-visible:outline-ring"
                  >
                    <span className="truncate">{preset.name}</span>
                    {selected?.name === preset.name && (
                      <Check aria-hidden="true" className="size-3.5 shrink-0" />
                    )}
                  </button>
                  {index >= builtIns.length && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      aria-label={`Delete ${preset.name} preset`}
                      onClick={() => {
                        if (
                          changeSaved(
                            (current) =>
                              current.filter(
                                (entry) => !hasName(entry, preset.name)
                              ),
                            `Deleted ${preset.name}.`
                          )
                        ) {
                          inputRef.current?.focus()
                          playGlassSound("off")
                        }
                      }}
                      className="rounded-full text-[#a0a0a0] hover:bg-white/10 hover:text-white motion-reduce:transition-none"
                    >
                      <X aria-hidden="true" className="size-3" />
                    </Button>
                  )}
                </li>
              ))}
            </ul>
            <form
              onSubmit={save}
              className="mt-1.5 space-y-2 border-t border-white/[.06] pt-2"
            >
              <label className="sr-only" htmlFor={inputId}>
                Preset name
              </label>
              <input
                ref={inputRef}
                id={inputId}
                type="text"
                maxLength={48}
                autoComplete="off"
                placeholder="New preset name"
                value={name}
                aria-invalid={reserved || undefined}
                aria-describedby={reserved ? `${inputId}-message` : undefined}
                onChange={(event) => {
                  setName(event.currentTarget.value)
                  setMessage("")
                }}
                className="h-8 w-full rounded-lg border-0 bg-[#2a2a2a] px-2.5 text-inherit placeholder:text-[#a3a3a3] focus-visible:outline-2 focus-visible:outline-ring"
              />
              <Button
                type="submit"
                variant="secondary"
                size="sm"
                disabled={!name.trim() || reserved}
                className="rounded-full bg-[#303030] text-[#ededed] hover:bg-[#393939] motion-reduce:transition-none"
              >
                {existing ? "Update preset" : "Save preset"}
              </Button>
              <p
                role="status"
                id={`${inputId}-message`}
                className="text-xs text-[#bebebe] empty:hidden"
              >
                {reserved
                  ? "Choose a name different from a built-in preset."
                  : message}
              </p>
            </form>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  )
}

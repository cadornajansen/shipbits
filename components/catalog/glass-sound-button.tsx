"use client"

import { Volume2, VolumeX } from "lucide-react"
import { useSyncExternalStore, type ReactElement } from "react"
import {
  glassSoundEnabled,
  playGlassSound,
  setGlassSoundEnabled,
  subscribeGlassSound,
} from "@/lib/glass-sound"

export function GlassSoundButton(): ReactElement {
  const enabled = useSyncExternalStore(
    subscribeGlassSound,
    glassSoundEnabled,
    () => true
  )
  const Icon = enabled ? Volume2 : VolumeX
  return (
    <button
      type="button"
      aria-label="Interaction sounds"
      aria-pressed={enabled}
      title={enabled ? "Mute interaction sounds" : "Enable interaction sounds"}
      onClick={() => {
        setGlassSoundEnabled(!enabled)
        if (!enabled) playGlassSound("on")
      }}
      className="grid size-10 cursor-pointer place-items-center rounded-full bg-white/[0.06] text-white/65 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-safe:transition-colors"
    >
      <Icon aria-hidden="true" size={16} strokeWidth={1.75} />
    </button>
  )
}

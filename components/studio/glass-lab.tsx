"use client"

import { RotateCcw } from "lucide-react"
import { useState, type ReactNode, type ReactElement } from "react"

import { GlassScene } from "@/components/catalog/glass-scene"
import { EffectEditorActions } from "@/components/studio/effect-editor-actions"
import { GlassControls } from "@/components/studio/glass-controls"
import { GlassExamples } from "@/components/studio/glass-examples"
import { GlassPresets } from "@/components/studio/glass-presets"
import { Button } from "@/components/ui/button"
import { playGlassSound } from "@/lib/glass-sound"
import {
  defaultGlassSettings,
  type GlassSettings,
} from "@/registry/effects/glass/glass-optics"

function codeFor(settings: GlassSettings): string {
  return `import { GlassLink } from "@/components/ui/glass-link"\nimport type { GlassSettings } from "@/lib/glass-optics"\n\nconst glass = ${JSON.stringify(settings, null, 2)} satisfies GlassSettings\n\nexport function GlassExample() {\n  return (\n    <GlassLink\n      href="#experiments"\n      settings={glass}\n      className="h-[60px] w-[210px] text-lg font-normal"\n    >\n      Browse\n    </GlassLink>\n  )\n}`
}

export function GlassLab({
  installation,
}: {
  installation?: ReactNode
}): ReactElement {
  const [settings, setSettings] = useState<GlassSettings>({
    ...defaultGlassSettings,
  })

  return (
    <div className="grid items-start gap-4 min-[1200px]:grid-cols-[minmax(0,1fr)_300px] min-[1200px]:grid-rows-[auto_1fr]">
      <GlassScene settings={settings} />

      <section
        aria-label="Glass controls"
        className="min-w-0 rounded-[22px] border border-white/[.06] bg-[#1c1c1c] text-[#f4f4f4] min-[1200px]:col-start-2 min-[1200px]:row-span-2 min-[1200px]:row-start-1"
      >
        <div className="px-4 pt-4 [&_pre]:max-h-none [&_pre]:wrap-anywhere [&_pre]:whitespace-pre-wrap [&>div]:mb-0 [&>div]:border-0">
          <EffectEditorActions
            id="glass"
            code={codeFor(settings)}
            installation={installation}
          />
        </div>
        <div className="flex items-center justify-between gap-2 border-t border-white/[.055] px-4 py-3">
          <GlassPresets settings={settings} onApply={setSettings} />
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => {
              setSettings({ ...defaultGlassSettings })
              playGlassSound("tap")
            }}
            className="rounded-full text-[#b5b5b5] hover:bg-white/[.06] hover:text-white motion-reduce:transition-none"
          >
            <RotateCcw aria-hidden="true" className="size-3" />
            Reset
          </Button>
        </div>
        <GlassControls settings={settings} onChange={setSettings} />
      </section>
      <div className="min-w-0 min-[1200px]:col-start-1 min-[1200px]:row-start-2">
        <GlassExamples settings={settings} />
      </div>
    </div>
  )
}

"use client"

import { Check, ChevronDown, PanelRight } from "lucide-react"
import { useId, useState, type ReactElement } from "react"
import { CopyButton } from "@/components/site/copy-button"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { recordUsage } from "@/lib/usage-client"
import { cn } from "@/lib/utils"
import { isAnimatedCard } from "@/registry/catalog/catalog"
import { cardOptions } from "./card-options"
import type { GrainMetric } from "@/registry/components/grain-cards/metrics"
import { AI_ORB_LOOKS } from "@/registry/components/thinking-orbs/ai-orb"
import {
  leatherColors,
  type LeatherColor,
} from "@/registry/components/wallet/leather"
import type { LibraryItem } from "./library-items"
import { LibrarySelect } from "./library-select"
import type { Settings } from "./library-preview"
import { getRegistryInstallCommand } from "./registry-install-command"

const row =
  "relative flex h-[38px] w-full shrink-0 items-center justify-between gap-2 overflow-hidden rounded-[10px] bg-[#191919] px-3 text-[13px] font-medium text-[#a0a0a0] focus-within:outline-2 focus-within:outline-white/70 hover:bg-[#202020]"

function Range({
  label,
  value,
  min,
  max,
  step = 1,
  unit,
  change,
}: {
  label: string
  value: number
  min: number
  max: number
  step?: number
  unit: string
  change: (value: number) => void
}): ReactElement {
  const percent = ((value - min) / (max - min)) * 100
  return (
    <div className={row}>
      <span
        aria-hidden
        className="absolute inset-y-0 left-0 min-w-2 rounded-[10px] bg-[#292929] after:absolute after:top-1/2 after:right-1.5 after:h-3.5 after:w-0.5 after:-translate-y-1/2 after:rounded-full after:bg-white/25 motion-safe:transition-[width] motion-safe:duration-75"
        style={{ width: `${percent}%` }}
      />
      <span className="relative">{label}</span>
      <span className="relative font-semibold text-white tabular-nums">
        {value}
        {unit}
      </span>
      <Slider
        thumbLabel={label}
        min={min}
        max={max}
        step={step}
        value={[value]}
        onValueChange={(next) => change(Array.isArray(next) ? next[0] : next)}
        className="absolute inset-0 cursor-ew-resize opacity-0 [&>div]:h-full"
      />
    </div>
  )
}

const looks = AI_ORB_LOOKS.map(({ title }) => title)

function GrainControls({
  settings,
  update,
}: {
  settings: Settings
  update: (values: Partial<Settings>) => void
}): ReactElement {
  const { cards } = settings
  const [editing, setEditing] = useState(false)
  const [selectedId, setSelectedId] = useState(cards[0].id)
  const selected = cards.findIndex(({ id }) => id === selectedId)
  const card = cards[selected]
  const choices = cards.map(
    ({ label }, i) => `${i + 1} · ${label.trim() || "Untitled"}`
  )

  function edit(changes: Partial<GrainMetric>): void {
    update({
      cards: cards.map((metric) =>
        metric.id === selectedId ? { ...metric, ...changes } : metric
      ),
    })
  }

  return (
    <>
      <Button
        variant="ghost"
        aria-expanded={editing}
        onClick={() => setEditing(!editing)}
        className={row}
      >
        Edit card text
        <ChevronDown
          data-icon="inline-end"
          className={cn(
            "motion-safe:transition-transform",
            editing && "rotate-180"
          )}
        />
      </Button>
      {editing ? (
        <>
          <LibrarySelect
            label="Card"
            choices={choices}
            value={choices[selected]}
            change={(choice) =>
              setSelectedId(cards[choices.indexOf(choice)].id)
            }
          />
          {(["label", "value", "unit", "status"] as const).map((field) => (
            <label key={field} className={row}>
              <span className="capitalize">{field}</span>
              <Input
                value={card[field]}
                onChange={(event) => edit({ [field]: event.target.value })}
                className="flex-1 border-0 px-0 text-right font-semibold text-white focus-visible:ring-0 md:text-[13px] dark:bg-transparent"
              />
            </label>
          ))}
          <label className={cn(row, "h-auto flex-col items-start gap-1 py-2")}>
            Description
            <Textarea
              rows={2}
              value={card.description}
              onChange={(event) => edit({ description: event.target.value })}
              className="min-h-10 resize-none border-0 p-0 leading-5 text-white focus-visible:ring-0 md:text-[13px] dark:bg-transparent"
            />
          </label>
        </>
      ) : (
        <>
          <Range
            label="Card width"
            min={168}
            max={280}
            unit="px"
            value={settings.width}
            change={(width) => update({ width })}
          />
          <Range
            label="Corner radius"
            min={8}
            max={40}
            unit="px"
            value={settings.corner}
            change={(corner) => update({ corner })}
          />
          <Range
            label="Grain"
            min={0}
            max={35}
            unit="%"
            value={Math.round(settings.grain * 100)}
            change={(percent) => update({ grain: percent / 100 })}
          />
          <Range
            label="Speed"
            min={0.25}
            max={2}
            step={0.05}
            unit="×"
            value={settings.speed}
            change={(speed) => update({ speed })}
          />
        </>
      )}
    </>
  )
}

function LeatherPicker({
  value,
  change,
}: {
  value: LeatherColor
  change: (color: LeatherColor) => void
}): ReactElement {
  const group = useId()
  return (
    <div className="min-w-0 rounded-xl bg-[#191919] p-3">
      <div
        id={group}
        className="mb-3 text-[13px] font-medium text-muted-foreground"
      >
        Select Leather
      </div>
      <RadioGroup
        aria-labelledby={group}
        value={value}
        onValueChange={change}
        className="grid-cols-5 justify-items-center"
      >
        {(Object.keys(leatherColors) as LeatherColor[]).map((color) => (
          <RadioGroupItem
            key={color}
            value={color}
            title={color[0].toUpperCase() + color.slice(1)}
            aria-label={`${color} leather`}
            style={{ backgroundColor: leatherColors[color] }}
            className="size-auto w-full max-w-10 cursor-pointer items-center justify-center border-0 bg-[radial-gradient(ellipse_at_25%_0%,#fff3,transparent_60%,#0003)] shadow-[inset_0_1px_2px_#fff4,inset_0_-2px_3px_#0004,0_2px_4px_#0005] ring-2 ring-transparent ring-offset-2 ring-offset-card after:inset-[11%] after:rounded-full after:border after:border-dashed after:border-white/25 focus-visible:outline-2 focus-visible:outline-offset-5 focus-visible:outline-white motion-safe:transition motion-safe:duration-200 motion-safe:hover:scale-105 motion-safe:active:scale-95 data-checked:ring-white/80"
          >
            <Check
              aria-hidden
              strokeWidth={2.5}
              className="size-[52%] text-white drop-shadow-sm"
            />
          </RadioGroupItem>
        ))}
      </RadioGroup>
    </div>
  )
}

export function LibraryControls({
  item,
  settings,
  update,
  collapse,
}: {
  item: LibraryItem
  settings: Settings
  update: (values: Partial<Settings>) => void
  collapse: () => void
}): ReactElement {
  return (
    <aside
      data-library-chrome
      aria-label="Preview controls"
      className={cn(
        "flex min-w-0 flex-col gap-2.5 rounded-[22px] bg-[#0f0f0f] p-[18px] md:w-[min(292px,34%)] md:shrink-0",
        (item.id === "grain-cards" || isAnimatedCard(item.id)) &&
          "md:[scrollbar-width:thin] md:overflow-y-auto"
      )}
    >
      <div className="mb-1 flex items-start justify-between gap-2">
        <h2 className="text-[17px] leading-[22px] font-semibold tracking-tight">
          {item.title}
        </h2>
        <Button
          size="icon"
          onClick={collapse}
          aria-label="Hide controls"
          className="-m-1.5"
        >
          <PanelRight size={16} />
        </Button>
      </div>
      {item.id === "grain-cards" ? (
        <GrainControls settings={settings} update={update} />
      ) : item.id === "liquid-venom-button" ? (
        <>
          <label className={row}>
            Label
            <Input
              value={settings.label}
              onChange={(event) => update({ label: event.target.value })}
              className="flex-1 border-0 px-0 text-right font-semibold text-white focus-visible:ring-0 md:text-[13px] dark:bg-transparent"
            />
          </label>
          <Range
            label="Width"
            min={180}
            max={360}
            unit="px"
            value={settings.width}
            change={(width) => update({ width })}
          />
          <Range
            label="Strand count"
            min={4}
            max={24}
            unit=""
            value={settings.strandCount}
            change={(strandCount) => update({ strandCount })}
          />
          <Range
            label="Magnetic reach"
            min={60}
            max={180}
            unit="px"
            value={settings.reach}
            change={(reach) => update({ reach })}
          />
        </>
      ) : item.id === "thinking-orbs" ? (
        <>
          <LibrarySelect
            label="State"
            choices={looks}
            value={looks[settings.look]}
            change={(value) =>
              update({ look: looks.findIndex((title) => title === value) })
            }
          />
          <Range
            label="Speed"
            min={0.5}
            max={2}
            step={0.05}
            unit="×"
            value={settings.speed}
            change={(speed) => update({ speed })}
          />
          <Range
            label="Density"
            min={0.5}
            max={1.5}
            step={0.05}
            unit="×"
            value={settings.density}
            change={(density) => update({ density })}
          />
          <Range
            label="Tilt"
            min={-30}
            max={60}
            unit="°"
            value={settings.tilt}
            change={(tilt) => update({ tilt })}
          />
        </>
      ) : (
        <>
          {isAnimatedCard(item.id) &&
            cardOptions[item.id]?.map((control) => {
              const { key, label, initial } = control
              const value = settings.options[key] ?? initial
              function change(next: string | number): void {
                update({ options: { ...settings.options, [key]: next } })
              }
              return "choices" in control ? (
                <LibrarySelect
                  key={key}
                  label={label}
                  choices={control.choices}
                  value={String(value)}
                  change={change}
                />
              ) : (
                <Range
                  key={key}
                  label={label}
                  value={Number(value)}
                  min={control.min}
                  max={control.max}
                  step={control.step}
                  unit={control.unit}
                  change={change}
                />
              )
            })}
          {item.card && (
            <label className={row}>
              Details
              <Switch
                checked={settings.details}
                onCheckedChange={(details) => update({ details })}
              />
            </label>
          )}
          <Range
            label="Width"
            min={
              item.id === "github-star"
                ? 200
                : isAnimatedCard(item.id)
                  ? 260
                  : 220
            }
            max={
              item.id === "shimmer-cards"
                ? 320
                : item.id === "color-picker"
                  ? 352
                  : 420
            }
            unit="px"
            value={settings.width}
            change={(width) => update({ width })}
          />
          {isAnimatedCard(item.id) ? (
            <Range
              label="Speed"
              min={0.5}
              max={2}
              step={0.05}
              unit="×"
              value={settings.speed}
              change={(speed) => update({ speed })}
            />
          ) : item.id === "wallet" ? (
            <LeatherPicker
              value={settings.leather}
              change={(leather) => update({ leather })}
            />
          ) : (
            <Range
              label="Corner"
              min={0}
              max={40}
              unit="px"
              value={settings.corner}
              change={(corner) => update({ corner })}
            />
          )}
        </>
      )}
      <div className="mt-auto pt-5">
        <CopyButton
          className="h-10 w-full bg-white text-black shadow-none hover:bg-neutral-100"
          label="Copy install command"
          icon={null}
          text={getRegistryInstallCommand(item.slug)}
          onCopied={() => recordUsage("copy_command", item.slug)}
        />
      </div>
    </aside>
  )
}

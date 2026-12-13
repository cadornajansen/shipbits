import type { AnimatedCardId } from "@/registry/catalog/catalog"

// Keys are the public prop names. Only edited values are added to the snippet.
type CardOption = {
  key: string
  label: string
} & (
  | { initial: string; choices: readonly string[] }
  | { initial: number; min: number; max: number; step?: number; unit: string }
)

export const cardOptions: Partial<
  Record<AnimatedCardId, readonly CardOption[]>
> = {
  "github-star": [
    {
      key: "count",
      label: "Star count",
      initial: 1284,
      min: 0,
      max: 9999,
      unit: "",
    },
  ],
  "confetti-burst": [
    {
      key: "particles",
      label: "Pieces",
      initial: 96,
      min: 16,
      max: 220,
      unit: "",
    },
    {
      key: "spread",
      label: "Spread",
      initial: 100,
      min: 40,
      max: 125,
      unit: "%",
    },
  ],
  "file-upload": [
    {
      key: "maxFiles",
      label: "File limit",
      initial: 5,
      min: 1,
      max: 10,
      unit: "",
    },
  ],
  "goo-tabs": [
    {
      key: "stretch",
      label: "Stretch",
      initial: 60,
      min: 0,
      max: 100,
      unit: "%",
    },
  ],
  "word-roll": [
    {
      key: "stagger",
      label: "Stagger",
      initial: 28,
      min: 0,
      max: 70,
      unit: "ms",
    },
  ],
  "goo-morph": [
    {
      key: "melt",
      label: "Melt time",
      initial: 1050,
      min: 300,
      max: 1600,
      step: 10,
      unit: "ms",
    },
  ],
  "shimmer-cards": [
    {
      key: "example",
      label: "Example",
      initial: "Transfer",
      choices: ["Transfer", "Credits", "Receipt", "Document"],
    },
    {
      key: "palette",
      label: "Palette",
      initial: "Auto",
      choices: ["Auto", "Spectrum", "Ocean", "Aurora", "Sunset", "Pearl"],
    },
    {
      key: "origin",
      label: "Burst from",
      initial: "Auto",
      choices: ["Auto", "Bottom", "Top", "Left", "Right", "Center"],
    },
    {
      key: "pull",
      label: "Initial pull",
      initial: 50,
      min: 0,
      max: 100,
      unit: "%",
    },
    {
      key: "glow",
      label: "Rim glow",
      initial: 50,
      min: 0,
      max: 100,
      unit: "%",
    },
    {
      key: "burst",
      label: "Burst strength",
      initial: 65,
      min: 0,
      max: 100,
      unit: "%",
    },
    {
      key: "blur",
      label: "Lens blur",
      initial: 4,
      min: 0,
      max: 10,
      step: 0.5,
      unit: "px",
    },
    {
      key: "idleGlow",
      label: "Resting glow",
      initial: 12,
      min: 0,
      max: 60,
      unit: "%",
    },
  ],
  "boarding-pass": [
    {
      key: "squish",
      label: "Squish",
      initial: 45,
      min: 0,
      max: 100,
      unit: "%",
    },
    {
      key: "stickiness",
      label: "Stickiness",
      initial: 60,
      min: 0,
      max: 100,
      unit: "%",
    },
    {
      key: "tearDistance",
      label: "Tear distance",
      initial: 90,
      min: 50,
      max: 150,
      unit: "px",
    },
    {
      key: "recoil",
      label: "Recoil",
      initial: 40,
      min: 0,
      max: 100,
      unit: "%",
    },
  ],
  "signature-card": [
    {
      key: "smoothness",
      label: "Smoothness",
      initial: 70,
      min: 0,
      max: 100,
      unit: "%",
    },
    {
      key: "stabilization",
      label: "Stabilization",
      initial: 35,
      min: 0,
      max: 100,
      unit: "%",
    },
    {
      key: "thickness",
      label: "Thickness",
      initial: 3,
      min: 1,
      max: 8,
      step: 0.5,
      unit: "px",
    },
  ],
  "metal-clock": [
    {
      key: "finish",
      label: "Finish",
      initial: "Chrome",
      choices: ["Chrome", "Gold", "Rose", "Graphite"],
    },
    {
      key: "rimWidth",
      label: "Rim width",
      initial: 3,
      min: 1,
      max: 6,
      step: 0.25,
      unit: "%",
    },
    {
      key: "reflectivity",
      label: "Reflectivity",
      initial: 75,
      min: 0,
      max: 100,
      unit: "%",
    },
    { key: "glow", label: "Glow", initial: 40, min: 0, max: 100, unit: "%" },
  ],
  "photo-calendar": [
    {
      key: "theme",
      label: "Color",
      initial: "Iris",
      choices: ["Iris", "Ocean", "Mint", "Sunset", "Rose"],
    },
    {
      key: "spacing",
      label: "Spacing",
      initial: 4,
      min: 0,
      max: 10,
      unit: "px",
    },
    {
      key: "glow",
      label: "Gradient",
      initial: 60,
      min: 0,
      max: 100,
      unit: "%",
    },
    {
      key: "drift",
      label: "Color drift",
      initial: 1,
      min: 0,
      max: 2,
      step: 0.05,
      unit: "×",
    },
  ],
}

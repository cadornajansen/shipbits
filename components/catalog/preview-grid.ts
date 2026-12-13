// One column per demo. Reserve enough rows for the fully expanded state so
// a looping preview never moves the tiles below it.
const rows: Record<string, number> = {
  wallet: 17,
  "grain-cards": 15,
  "liquid-venom-button": 13,
  "storage-meter": 19,
  "pricing-card": 21,
  "staggered-notifications": 16,
  "cookie-crunch": 15,
  "mono-dock": 12,
  "glass-weather": 17,
  "route-map": 21,
  "boarding-pass": 16,
  "shimmer-cards": 21,
  "rolling-ruler": 15,
  "signature-card": 15,
  "flight-tracker": 16,
  "photo-calendar": 21,
  "metal-clock": 20,
  "github-star": 12,
  "search-modal": 17,
  "confetti-burst": 16,
  "file-upload": 20,
  "goo-tabs": 13,
  "motion-form": 17,
  "smooth-accordion": 18,
  "color-picker": 23,
  "word-roll": 13,
  "goo-morph": 12,
}

export function previewRowSpan(id: string): string {
  return `span ${rows[id] ?? 16}`
}

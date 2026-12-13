import { monoIcons } from "@/registry/icons/mono/mono-icons"
import { defaultMetrics, type GrainMetric } from "../components/grain-cards/metrics"
import type { LeatherColor } from "../components/wallet/leather"
import { graphiteEntry } from "./graphite"

export type MaterialId = "glass" | "distressed" | "titanium"

export const essentials = {
  "github-star": { name: "GitHubStar", width: 240 },
  "search-modal": { name: "SearchModal", width: 368 },
  "confetti-burst": { name: "ConfettiBurst", width: 330 },
  "file-upload": { name: "FileUpload", width: 300 },
  "goo-tabs": { name: "GooTabs", width: 338 },
  "motion-form": { name: "MotionForm", width: 332 },
  "smooth-accordion": { name: "SmoothAccordion", width: 348 },
  "color-picker": { name: "ColorPicker", width: 296 },
  "word-roll": { name: "WordRoll", width: 340 },
  "goo-morph": { name: "GooMorph", width: 340 },
} as const

export const animatedCards = {
  ...essentials,
  "storage-meter": { name: "StorageMeter", width: 300 },
  "pricing-card": { name: "PricingCard", width: 300 },
  "staggered-notifications": { name: "StaggeredNotifications", width: 300 },
  "cookie-crunch": { name: "CookieCrunch", width: 340 },
  "mono-dock": { name: "MonoDock", width: 280 },
  "glass-weather": { name: "GlassWeather", width: 420 },
  "route-map": { name: "RouteMap", width: 344 },
  "boarding-pass": { name: "BoardingPass", width: 344 },
  "shimmer-cards": { name: "ShimmerCards", width: 294 },
  "rolling-ruler": { name: "RollingRuler", width: 340 },
  "signature-card": { name: "SignatureCard", width: 390 },
  "flight-tracker": { name: "FlightTracker", width: 420 },
  "photo-calendar": { name: "PhotoCalendar", width: 344 },
  "metal-clock": { name: "MetalClock", width: 296 },
} as const

export type AnimatedCardId = keyof typeof animatedCards

export function isAnimatedCard(id: string): id is AnimatedCardId {
  return Object.hasOwn(animatedCards, id)
}

export type CatalogId =
  | MaterialId
  | AnimatedCardId
  | "thinking-orbs"
  | "graphite"
  | "mono-icons"
  | "wallet"
  | "liquid-venom-button"
  | "grain-cards"

export type CatalogEntry = {
  id: CatalogId
  group: "components" | "effects" | "icons"
  title: string
  description: string
  summary: string
  href: string
  preview: CatalogId
  installation: {
    kind: "source"
    files: readonly string[]
    requirements: string
    usage: string
  }
  archived?: boolean
  studio?: `/studio/${MaterialId | "thinking-orbs"}`
}

export function walletUsage(width = 320, leather: LeatherColor = "brown"): string {
  return `import { Wallet } from "@/components/ui/wallet"

export function Example() {
  return (
    <Wallet
      width={${width}}
      leather="${leather}"
      initialCards={[
        { label: "Visa", last4: "3371", finish: "dark" },
        { label: "Amex", last4: "4811", finish: "light" },
      ]}
    />
  )
}`
}

export function liquidVenomUsage(
  width = 240,
  label = "let’s collaborate",
  strandCount = 12,
  reach = 120
): string {
  return `import { LiquidVenomButton } from "@/components/ui/liquid-venom-button"

export function Example() {
  return (
    <LiquidVenomButton width={${width}} strandCount={${strandCount}} reach={${reach}}>
      {${JSON.stringify(label)}}
    </LiquidVenomButton>
  )
}`
}

export function grainCardsUsage(
  width = 220,
  corner = 22,
  grain = 0.07,
  speed = 1,
  cards: readonly GrainMetric[] = defaultMetrics
): string {
  return `import { GrainCards, type GrainMetric } from "@/components/ui/grain-cards"

const cards: GrainMetric[] = ${JSON.stringify(cards, null, 2)}

export function Example() {
  return (
    <GrainCards
      cards={cards}
      width={${width}}
      corner={${corner}}
      grain={${grain}}
      speed={${speed}}
    />
  )
}`
}

export function animatedCardUsage(
  id: AnimatedCardId,
  width: number = animatedCards[id].width,
  speed = 1,
  options: Record<string, number | string> = {}
): string {
  const { name } = animatedCards[id]
  const props = Object.entries(options).map(([key, value]) =>
    typeof value === "number" ? `${key}={${value}}` : `${key}=${JSON.stringify(value)}`
  )
  const option = props.length ? " " + props.join(" ") : ""
  return `import { ${name} } from "@/components/ui/${id}"

export function Example() {
  return <${name} width={${width}} speed={${speed}}${option} />
}`
}

const cardRequirements =
  "React 19 and Tailwind CSS 4. The registry includes the shadcn controls and installs Motion and the other dependencies."

const allEntries: readonly CatalogEntry[] = [
  {
    id: "glass",
    group: "effects",
    archived: true,
    title: "Glass",
    summary: "Light, depth, and a little frost",
    description: "A glass surface with adjustable light, depth, and frost.",
    href: "/effects/glass",
    preview: "glass",
    studio: "/studio/glass",
    installation: {
      kind: "source",
      files: ["registry/effects/glass/glass-link.tsx"],
      requirements:
        "React 19, Tailwind CSS 4, cn, class-variance-authority, @base-ui/react, and lucide-react. Keep the shared theme tokens from app/globals.css.",
      usage:
        'import { GlassLink } from "@/components/ui/glass-link"\n\nexport function Example() {\n  return <GlassLink href="/explore">Browse</GlassLink>\n}',
    },
  },
  {
    id: "distressed",
    group: "effects",
    archived: true,
    title: "Distressed",
    summary: "Texture with a rougher edge",
    description: "Grain, worn edges, and textured shapes made with SVG.",
    href: "/effects/distressed",
    preview: "distressed",
    studio: "/studio/distressed",
    installation: {
      kind: "source",
      files: ["registry/effects/distressed/distressed.tsx"],
      requirements:
        "React 19, Tailwind CSS 4, and cn. SVG filters create the texture without a canvas dependency.",
      usage:
        'import { Distressed } from "@/components/ui/distressed"\n\nexport function Example() {\n  return <Distressed shape="text" text="SHIPBITS" className="w-80" />\n}',
    },
  },
  {
    id: "titanium",
    group: "effects",
    archived: true,
    title: "Titanium",
    summary: "Brushed metal, polished edges",
    description:
      "Directional brushing, polished edges, and precise reflections.",
    href: "/effects/titanium",
    preview: "titanium",
    studio: "/studio/titanium",
    installation: {
      kind: "source",
      files: ["registry/effects/titanium/titanium.tsx"],
      requirements:
        "React 19, Tailwind CSS 4, cn, and @paper-design/shaders 0.0.81. The registry bundles the renderer and Titanium shader.",
      usage:
        'import { Titanium } from "@/components/ui/titanium"\n\nexport function Example() {\n  return <Titanium className="h-48 w-72" />\n}',
    },
  },
  graphiteEntry,
  {
    id: "thinking-orbs",
    group: "components",
    archived: true,
    title: "Thinking Orbs",
    summary: "Animated status indicators for AI interfaces",
    description:
      "Distinct dotted-sphere states for working, reasoning, searching, and coordinating.",
    href: "/library/thinking-orbs",
    preview: "thinking-orbs",
    studio: "/studio/thinking-orbs",
    installation: {
      kind: "source",
      files: ["registry/components/thinking-orbs/ai-orb.tsx"],
      requirements:
        "React 19, Tailwind CSS 4, Motion, cn, and thinking-orbs 0.3.2. Shipbits supplies the particle geometry; the MIT-licensed thinking-orbs package supplies the canvas renderer. The registry installs these dependencies.",
      usage:
        'import { AiOrb } from "@/components/ui/ai-orb"\n\nexport function Example() {\n  return (\n    <div className="flex items-center gap-6">\n      <AiOrb state="working" variant="gyro" />\n      <AiOrb state="orchestrating" />\n    </div>\n  )\n}',
    },
  },
  {
    id: "wallet",
    group: "components",
    title: "Wallet",
    summary: "A leather pocket with interactive cards",
    description:
      "Choose a leather color, open the wallet, and pull out a card to inspect it. Customize the cards with your own labels, last four digits, and light or dark finishes.",
    href: "/library/wallet",
    preview: "wallet",
    installation: {
      kind: "source",
      files: ["registry/components/wallet/wallet.tsx"],
      requirements:
        "React 19 and Tailwind CSS 4. The cards and leather are editable SVGs. The registry includes the shadcn Button and installs the required dependencies.",
      usage: walletUsage(),
    },
  },
  {
    id: "grain-cards",
    group: "components",
    title: "Grain Cards",
    summary: "Reorderable metrics with slowly shifting gradients",
    description:
      "Drag a card to change the order, or focus it and use the arrow keys. Colors drift beneath a fine layer of grain while the numbers stay sharp.",
    href: "/library/grain-cards",
    preview: "grain-cards",
    installation: {
      kind: "source",
      files: ["registry/components/grain-cards/grain-cards.tsx"],
      requirements:
        "React 19 and Tailwind CSS 4. The registry includes the shadcn Button, editable metrics, and SVG grain. It installs Motion and the other required dependencies.",
      usage: grainCardsUsage(),
    },
  },
  {
    id: "liquid-venom-button",
    group: "components",
    title: "Liquid Venom Button",
    summary: "A glossy button with elastic liquid strands",
    description:
      "Move the glove close to catch the strands. Hold still to watch them ripple, then pull away to see them snap back.",
    href: "/library/liquid-venom-button",
    preview: "liquid-venom-button",
    installation: {
      kind: "source",
      files: ["registry/components/liquid-venom-button/liquid-venom-button.tsx"],
      requirements:
        "React 19 and Tailwind CSS 4. The registry includes the shadcn Button, editable SVG artwork, and animation helpers. It installs Motion and the other required dependencies.",
      usage: liquidVenomUsage(),
    },
  },
  {
    id: "storage-meter",
    group: "components",
    title: "Storage Meter",
    summary: "A storage breakdown with rolling numbers",
    description:
      "Expand a category and free up sample storage. The total rolls down as the matching segment of the meter shrinks.",
    href: "/library/storage-meter",
    preview: "storage-meter",
    installation: {
      kind: "source",
      files: ["registry/components/storage-meter/storage-meter.tsx"],
      requirements: cardRequirements,
      usage: animatedCardUsage("storage-meter"),
    },
  },
  {
    id: "pricing-card",
    group: "components",
    title: "Pricing Card",
    summary: "A plan that expands with the billing period",
    description:
      "Switch between monthly and yearly billing to compare prices, savings, and plan benefits. The upgrade button previews the selection without taking payment.",
    href: "/library/pricing-card",
    preview: "pricing-card",
    installation: {
      kind: "source",
      files: ["registry/components/pricing-card/pricing-card.tsx"],
      requirements: cardRequirements,
      usage: animatedCardUsage("pricing-card"),
    },
  },
  {
    id: "staggered-notifications",
    group: "components",
    title: "Staggered Notifications",
    summary: "A stack of dismissible alerts with staggered motion",
    description:
      "Notifications arrive in small bursts. Hover or focus to hold the stack, then swipe a message away or select it to dismiss it.",
    href: "/library/staggered-notifications",
    preview: "staggered-notifications",
    installation: {
      kind: "source",
      files: ["registry/components/staggered-notifications/staggered-notifications.tsx"],
      requirements: cardRequirements,
      usage: animatedCardUsage("staggered-notifications"),
    },
  },
  {
    id: "cookie-crunch",
    group: "components",
    title: "Cookie Crunch",
    summary: "A cookie prompt that takes a bite on acceptance",
    description:
      "Accept to watch the cookie crumble into a confirmation, or choose No thanks for essentials only. This preview uses sample choices and saves no cookies.",
    href: "/library/cookie-crunch",
    preview: "cookie-crunch",
    installation: {
      kind: "source",
      files: ["registry/components/cookie-crunch/cookie-crunch.tsx"],
      requirements: cardRequirements,
      usage: animatedCardUsage("cookie-crunch"),
    },
  },
  {
    id: "mono-dock",
    group: "components",
    title: "Mono Dock",
    summary: "Five animated Mono tabs that grow under the pointer",
    description:
      "Move across the dock to magnify nearby tabs. Select one by touch or click, or focus the dock and use the arrow keys or numbers 1–5.",
    href: "/library/mono-dock",
    preview: "mono-dock",
    installation: {
      kind: "source",
      files: ["registry/components/mono-dock/mono-dock.tsx"],
      requirements: cardRequirements + " Supply five unique Mono icons and labels via tabs. Use onValueChange to switch your content.",
      usage: animatedCardUsage("mono-dock"),
    },
  },
  {
    id: "glass-weather",
    group: "components",
    title: "Glass Weather",
    summary: "A refractive weather widget over two moving ribbons of color",
    description:
      "Tap the glass or use the arrow keys to switch cities. Select °C or °F to convert the temperatures. The demo uses sample forecasts.",
    href: "/library/glass-weather",
    preview: "glass-weather",
    installation: {
      kind: "source",
      files: ["registry/components/glass-weather/glass-weather.tsx"],
      requirements: cardRequirements + " Includes Liquid Glass UI by Bilal Abdullah Gürşen, with a CSS fallback for browsers without WebGL2. Pass your own forecasts in Celsius.",
      usage: animatedCardUsage("glass-weather"),
    },
  },
  {
    id: "route-map",
    group: "components",
    title: "Route Map",
    summary: "Drop two pins and trace the shortest route across France",
    description:
      "Drag either pin, tap the map to change the destination, or use the arrow keys on a pin. Reverse the trip with the swap button. Distances are estimates from a simplified road network.",
    href: "/library/route-map",
    preview: "route-map",
    installation: {
      kind: "source",
      files: ["registry/components/route-map/route-map.tsx"],
      requirements: cardRequirements + " Includes a local map of France made with Natural Earth data. Dijkstra’s algorithm runs entirely in the browser.",
      usage: animatedCardUsage("route-map"),
    },
  },
  {
    id: "boarding-pass",
    group: "components",
    title: "Boarding Pass",
    summary: "A paper ticket with a stretchable, tear-off seat stub",
    description:
      "Pull the seat stub to the right. A short pull springs back and a longer one tears the perforations. Tap the ticket or press Enter to tear it or put it back together.",
    href: "/library/boarding-pass",
    preview: "boarding-pass",
    installation: {
      kind: "source",
      files: ["registry/components/boarding-pass/boarding-pass.tsx"],
      requirements: cardRequirements + " Customize the ticket with the flight prop and use onTear to respond when the stub comes off.",
      usage: animatedCardUsage("boarding-pass"),
    },
  },
  {
    id: "shimmer-cards",
    group: "components",
    title: "Shimmer Cards",
    summary: "Four animated confirmations with a moving band of light",
    description:
      "Press near either end of the button to steer the wave. Change the palette and origin, then tap Done to reverse it. These examples use sample data and make no transactions.",
    href: "/library/shimmer-cards",
    preview: "shimmer-cards",
    installation: {
      kind: "source",
      files: ["registry/components/shimmer-cards/shimmer-cards.tsx"],
      requirements: cardRequirements,
      usage: animatedCardUsage("shimmer-cards"),
    },
  },
  {
    id: "rolling-ruler",
    group: "components",
    title: "Rolling Ruler",
    summary: "A scrolling scale with fading ticks and rolling digits",
    description:
      "Drag the scale or scroll over the ticks. Select a mark or use the arrow keys to adjust the value one step at a time.",
    href: "/library/rolling-ruler",
    preview: "rolling-ruler",
    installation: {
      kind: "source",
      files: ["registry/components/rolling-ruler/rolling-ruler.tsx"],
      requirements: cardRequirements,
      usage: animatedCardUsage("rolling-ruler"),
    },
  },
  {
    id: "signature-card",
    group: "components",
    title: "Signature Card",
    summary: "Draw a signature or watch a sample write itself",
    description:
      "Draw on the pad with your finger, mouse or pen. Choose Write for a sample, then Continue to confirm. Use onSign to receive the strokes as SVG paths.",
    href: "/library/signature-card",
    preview: "signature-card",
    installation: {
      kind: "source",
      files: ["registry/components/signature-card/signature-card.tsx"],
      requirements: cardRequirements,
      usage: animatedCardUsage("signature-card"),
    },
  },
  {
    id: "flight-tracker",
    group: "components",
    title: "Flight Tracker",
    summary: "A dot-matrix flight display with a glowing progress bar",
    description:
      "Scrub the flight from Toronto to Tokyo. Switch the arrival time between the two cities. This preview uses a simulated itinerary.",
    href: "/library/flight-tracker",
    preview: "flight-tracker",
    installation: {
      kind: "source",
      files: ["registry/components/flight-tracker/flight-tracker.tsx"],
      requirements: cardRequirements,
      usage: animatedCardUsage("flight-tracker"),
    },
  },
  {
    id: "photo-calendar",
    group: "components",
    title: "Photo Calendar",
    summary: "A monthly photo diary with a picture for each day",
    description:
      "Hover over a date or focus it to reveal the plus. Choose a photo to add it, or open a photo to replace or remove it. Your photos stay in memory on this device until the calendar unmounts.",
    href: "/library/photo-calendar",
    preview: "photo-calendar",
    installation: {
      kind: "source",
      files: ["registry/components/photo-calendar/photo-calendar.tsx"],
      requirements: cardRequirements,
      usage: animatedCardUsage("photo-calendar"),
    },
  },
  {
    id: "metal-clock",
    group: "components",
    title: "Metal Clock",
    summary: "A live analog clock with a polished metal bezel",
    description:
      "Tap the clock face or use the left and right arrow keys to switch cities. Move the pointer around the bezel to shift its reflection.",
    href: "/library/metal-clock",
    preview: "metal-clock",
    installation: {
      kind: "source",
      files: ["registry/components/metal-clock/metal-clock.tsx"],
      requirements: cardRequirements,
      usage: animatedCardUsage("metal-clock"),
    },
  },
  {
    id: "github-star",
    group: "components",
    title: "Star on GitHub",
    summary: "A star button with a burst of sparks",
    description:
      "Star and unstar the example to see the count change. The preview is local. Use onStarChange to connect your own action.",
    href: "/library/github-star",
    preview: "github-star",
    installation: {
      kind: "source",
      files: ["registry/components/github-star/github-star.tsx"],
      requirements: cardRequirements,
      usage: animatedCardUsage("github-star"),
    },
  },
  {
    id: "search-modal",
    group: "components",
    title: "Search Modal",
    summary: "A search bar that opens a keyboard-friendly dialog",
    description:
      "Open the search bar or press ⌘ K or Ctrl K. Filter the results, use the arrow keys to move and Enter to select.",
    href: "/library/search-modal",
    preview: "search-modal",
    installation: {
      kind: "source",
      files: ["registry/components/search-modal/search-modal.tsx"],
      requirements: cardRequirements,
      usage: animatedCardUsage("search-modal"),
    },
  },
  {
    id: "confetti-burst",
    group: "components",
    title: "Confetti Burst",
    summary: "A completion check with tumbling confetti",
    description:
      "Finish the lesson to launch a burst of paper shapes. Tap the check to reset or let the button return on its own.",
    href: "/library/confetti-burst",
    preview: "confetti-burst",
    installation: {
      kind: "source",
      files: ["registry/components/confetti-burst/confetti-burst.tsx"],
      requirements: cardRequirements,
      usage: animatedCardUsage("confetti-burst"),
    },
  },
  {
    id: "file-upload",
    group: "components",
    title: "File Upload",
    summary: "A dark drop zone with a removable file list",
    description:
      "Drop files or browse your device. Files stay local to this preview. Use onFilesChange to connect an upload service.",
    href: "/library/file-upload",
    preview: "file-upload",
    installation: {
      kind: "source",
      files: ["registry/components/file-upload/file-upload.tsx"],
      requirements: cardRequirements,
      usage: animatedCardUsage("file-upload"),
    },
  },
  {
    id: "goo-tabs",
    group: "components",
    title: "Goo Tabs",
    summary: "A liquid selection that stretches between tabs",
    description:
      "Select a tab or move with the arrow keys. The active shape stretches across the gap and settles around the new label.",
    href: "/library/goo-tabs",
    preview: "goo-tabs",
    installation: {
      kind: "source",
      files: ["registry/components/goo-tabs/goo-tabs.tsx"],
      requirements: cardRequirements,
      usage: animatedCardUsage("goo-tabs"),
    },
  },
  {
    id: "motion-form",
    group: "components",
    title: "Motion Form",
    summary: "An invite form with inline feedback",
    description:
      "Try an incomplete email to see the error state. Choose a role and submit a valid address to preview success. No invitations are sent.",
    href: "/library/motion-form",
    preview: "motion-form",
    installation: {
      kind: "source",
      files: ["registry/components/motion-form/motion-form.tsx"],
      requirements: cardRequirements,
      usage: animatedCardUsage("motion-form"),
    },
  },
  {
    id: "smooth-accordion",
    group: "components",
    title: "Accordion",
    summary: "Expandable answers with a smooth handoff",
    description:
      "Open a question to read its answer. Opening another closes the first. Use Tab and Enter to explore the list by keyboard.",
    href: "/library/smooth-accordion",
    preview: "smooth-accordion",
    installation: {
      kind: "source",
      files: ["registry/components/smooth-accordion/smooth-accordion.tsx"],
      requirements: cardRequirements,
      usage: animatedCardUsage("smooth-accordion"),
    },
  },
  {
    id: "color-picker",
    group: "components",
    title: "Color Picker",
    summary: "A color field with hue, opacity and recent swatches",
    description:
      "Drag in the color field or enter a color value. Adjust hue and opacity, then revisit a recent swatch.",
    href: "/library/color-picker",
    preview: "color-picker",
    installation: {
      kind: "source",
      files: ["registry/components/color-picker/color-picker.tsx"],
      requirements: cardRequirements,
      usage: animatedCardUsage("color-picker"),
    },
  },
  {
    id: "word-roll",
    group: "components",
    title: "Word Roll",
    summary: "A staggered letter roll between words",
    description:
      "Click or press Enter to roll to the next word. Adjust the stagger to change the delay between letters.",
    href: "/library/word-roll",
    preview: "word-roll",
    installation: {
      kind: "source",
      files: ["registry/components/word-roll/word-roll.tsx"],
      requirements: cardRequirements,
      usage: animatedCardUsage("word-roll"),
    },
  },
  {
    id: "goo-morph",
    group: "components",
    title: "Goo Morph",
    summary: "Liquid type that melts between words",
    description:
      "Advance to the next word or let the text cycle. Adjust the melt time to change how long the letters blend.",
    href: "/library/goo-morph",
    preview: "goo-morph",
    installation: {
      kind: "source",
      files: ["registry/components/goo-morph/goo-morph.tsx"],
      requirements: cardRequirements,
      usage: animatedCardUsage("goo-morph"),
    },
  },
  {
    id: "mono-icons",
    group: "icons",
    title: "Mono icons",
    summary: `${monoIcons.length} little shapes, ready to use`,
    description: `${monoIcons.length} monochrome SVG icons. Editable layers, distinct hover animations, and static SVG downloads.`,
    href: "/icons",
    preview: "mono-icons",
    installation: {
      kind: "source",
      files: ["registry/icons/mono/mono-icon.tsx", "registry/icons/mono/animated-mono-icon.tsx"],
      requirements:
        "React 19 for the MonoIcon wrapper. Each icon stays an inline SVG with editable shapes. The standalone SVG files in public/icons/mono/ work without a framework.",
      usage:
        'import { MonoIcon } from "@/components/ui/mono-icon"\n\nexport function Example() {\n  return <MonoIcon name="home" width={24} height={24} aria-label="Home" />\n}',
    },
  },
]

// Archiving hides the website entry while the registry still builds its source.
export const catalog: readonly CatalogEntry[] = allEntries.filter(
  (entry) => !entry.archived
)

export const componentEntries = catalog.filter((entry) => entry.group === "components")
export const studioEntries = catalog.filter((entry) => entry.studio)

export function getCatalogEntry(id: string): CatalogEntry | undefined {
  return allEntries.find((entry) => entry.id === id)
}

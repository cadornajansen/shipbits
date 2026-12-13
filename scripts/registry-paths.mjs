import { existsSync, statSync } from "node:fs"
import path from "node:path"
import ts from "typescript"

// Preserve the install paths and import examples already used by consumers.
const installPaths = new Map([
  ["registry/components/github-star/github-star.tsx", "components/ui/github-star.tsx"],
  ["registry/components/search-modal/search-modal.tsx", "components/ui/search-modal.tsx"],
  ["registry/components/confetti-burst/confetti-burst.tsx", "components/ui/confetti-burst.tsx"],
  ["registry/components/file-upload/file-upload.tsx", "components/ui/file-upload.tsx"],
  ["registry/components/goo-tabs/goo-tabs.tsx", "components/ui/goo-tabs.tsx"],
  ["registry/components/motion-form/motion-form.tsx", "components/ui/motion-form.tsx"],
  ["registry/components/smooth-accordion/smooth-accordion.tsx", "components/ui/smooth-accordion.tsx"],
  ["registry/components/color-picker/color-picker.tsx", "components/ui/color-picker.tsx"],
  ["registry/components/word-roll/word-roll.tsx", "components/ui/word-roll.tsx"],
  ["registry/components/goo-morph/goo-morph.tsx", "components/ui/goo-morph.tsx"],
  ["registry/components/graphite/graphite-cards.ts", "lib/graphite-cards.ts"],
  [
    "registry/components/graphite/graphite-catalog.ts",
    "lib/graphite-catalog.ts",
  ],
  [
    "registry/components/graphite/graphite-favorites.ts",
    "lib/graphite-favorites.ts",
  ],
  ["registry/components/graphite/graphite-search.ts", "lib/graphite-search.ts"],
  ["registry/components/thinking-orbs/ai-orb.tsx", "components/ui/ai-orb.tsx"],
  ["registry/components/wallet/wallet.tsx", "components/ui/wallet.tsx"],
  ["registry/components/wallet/card-face.tsx", "components/ui/wallet/card-face.tsx"],
  ["registry/components/wallet/leather.tsx", "components/ui/wallet/leather.tsx"],
  ["registry/components/storage-meter/storage-meter.tsx", "components/ui/storage-meter.tsx"],
  ["registry/components/pricing-card/pricing-card.tsx", "components/ui/pricing-card.tsx"],
  ["registry/components/staggered-notifications/staggered-notifications.tsx", "components/ui/staggered-notifications.tsx"],
  ["registry/components/cookie-crunch/cookie-crunch.tsx", "components/ui/cookie-crunch.tsx"],
  ["registry/components/mono-dock/mono-dock.tsx", "components/ui/mono-dock.tsx"],
  ["registry/components/glass-weather/glass-weather.tsx", "components/ui/glass-weather.tsx"],
  ["registry/components/route-map/route-map.tsx", "components/ui/route-map.tsx"],
  ["registry/components/route-map/geography.ts", "components/ui/route-map/geography.ts"],
  ["registry/components/route-map/map-art.tsx", "components/ui/route-map/map-art.tsx"],
  ["registry/components/route-map/routing.ts", "components/ui/route-map/routing.ts"],
  ["registry/components/boarding-pass/boarding-pass.tsx", "components/ui/boarding-pass.tsx"],
  ["registry/components/shimmer-cards/shimmer-cards.tsx", "components/ui/shimmer-cards.tsx"],
  ["registry/components/rolling-ruler/rolling-ruler.tsx", "components/ui/rolling-ruler.tsx"],
  ["registry/components/signature-card/signature-card.tsx", "components/ui/signature-card.tsx"],
  ["registry/components/flight-tracker/flight-tracker.tsx", "components/ui/flight-tracker.tsx"],
  ["registry/components/photo-calendar/photo-calendar.tsx", "components/ui/photo-calendar.tsx"],
  ["registry/components/metal-clock/metal-clock.tsx", "components/ui/metal-clock.tsx"],
  [
    "registry/components/liquid-venom-button/liquid-venom-button.tsx",
    "components/ui/liquid-venom-button.tsx",
  ],
  [
    "registry/components/liquid-venom-button/liquid-art.tsx",
    "components/ui/liquid-venom-button/liquid-art.tsx",
  ],
  [
    "registry/components/liquid-venom-button/strands.ts",
    "components/ui/liquid-venom-button/strands.ts",
  ],
  [
    "registry/components/grain-cards/grain-cards.tsx",
    "components/ui/grain-cards.tsx",
  ],
  [
    "registry/components/grain-cards/card-face.tsx",
    "components/ui/grain-cards/card-face.tsx",
  ],
  [
    "registry/components/grain-cards/metrics.ts",
    "components/ui/grain-cards/metrics.ts",
  ],
  [
    "registry/components/grain-cards/reorder.ts",
    "components/ui/grain-cards/reorder.ts",
  ],
  [
    "registry/components/thinking-orbs/ai-orb-frames.ts",
    "lib/ai-orb-frames.ts",
  ],
  ["registry/effects/glass/glass-link.tsx", "components/ui/glass-link.tsx"],
  ["registry/effects/glass/glass-optics.ts", "lib/glass-optics.ts"],
  [
    "registry/effects/distressed/distressed.tsx",
    "components/ui/distressed.tsx",
  ],
  ["registry/effects/distressed/distressed-settings.ts", "lib/distressed.ts"],
  ["registry/effects/titanium/titanium.tsx", "components/ui/titanium.tsx"],
  [
    "registry/effects/titanium/titanium-settings.ts",
    "lib/materials/titanium.ts",
  ],
  ["registry/effects/titanium/shader.ts", "lib/shaders/titanium.ts"],
  [
    "registry/effects/shared/material-surface.tsx",
    "components/ui/material-surface.tsx",
  ],
  ["registry/effects/shared/registry.ts", "lib/materials/registry.ts"],
  ["registry/effects/shared/text-mask.ts", "lib/materials/text-mask.ts"],
  ["registry/effects/shared/types.ts", "lib/materials/types.ts"],
  [
    "registry/icons/mono/animated-mono-icon.tsx",
    "components/ui/animated-mono-icon.tsx",
  ],
  ["registry/icons/mono/mono-icon.tsx", "components/ui/mono-icon.tsx"],
  ["registry/icons/mono/mono-icons.ts", "lib/mono-icons.ts"],
  ["registry/icons/mono/mono-icon-motion.ts", "lib/mono-icon-motion.ts"],
  ["registry/icons/mono/mono-icon-playback.ts", "lib/mono-icon-playback.ts"],
])

export function installedPath(file) {
  const existing = installPaths.get(file)
  if (existing) return existing
  // Bundled helpers must not replace a consumer's own shadcn controls or utils.
  if (file.startsWith("components/"))
    return file.replace(/^components\//, "components/shipbits/")
  if (file.startsWith("lib/")) return `components/shipbits/${file}`
  if (file.startsWith("registry/components/graphite/"))
    return file.slice("registry/".length)
  if (file.startsWith("registry/"))
    return file.replace(/^registry\//, "components/shipbits/")
  return file
}

export function moduleSpecifiers(file, code) {
  const source = ts.createSourceFile(file, code, ts.ScriptTarget.Latest, true)
  const specifiers = []
  function visit(node) {
    let specifier
    if (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) {
      specifier = node.moduleSpecifier
    } else if (
      ts.isCallExpression(node) &&
      node.expression.kind === ts.SyntaxKind.ImportKeyword
    ) {
      specifier = node.arguments[0]
    } else if (
      ts.isImportTypeNode(node) &&
      ts.isLiteralTypeNode(node.argument)
    ) {
      specifier = node.argument.literal
    }
    if (specifier && ts.isStringLiteral(specifier)) specifiers.push(specifier)
    ts.forEachChild(node, visit)
  }
  visit(source)
  return specifiers
}

export function isLocalImport(name) {
  return name.startsWith("@/") || name.startsWith(".")
}

export function resolveSourceImport(from, name) {
  const base = name.startsWith("@/")
    ? name.slice(2)
    : path.posix.normalize(path.posix.join(path.posix.dirname(from), name))
  const file = [
    base,
    `${base}.ts`,
    `${base}.tsx`,
    `${base}/index.ts`,
    `${base}/index.tsx`,
  ].find((candidate) => existsSync(candidate) && statSync(candidate).isFile())
  if (!file) throw new Error(`Unresolved import ${name} in ${from}`)
  return file
}

export function installedSource(file, content) {
  const from = path.posix.dirname(installedPath(file))
  // Walk backwards so replacing one specifier leaves earlier offsets valid.
  for (const specifier of moduleSpecifiers(file, content).reverse()) {
    if (!isLocalImport(specifier.text)) continue
    const resolved = resolveSourceImport(file, specifier.text)
    const target = installedPath(resolved)
    const stem = /\.tsx?$/.test(specifier.text)
      ? target
      : target.replace(/\.tsx?$/, "")
    const relative = path.posix.relative(from, stem)
    const name = specifier.text.startsWith("@/")
      ? `@/${stem}`
      : relative.startsWith("../")
        ? relative
        : `./${relative}`
    if (name === specifier.text) continue
    const start = specifier.getStart() + 1
    const end = specifier.end - 1
    content = content.slice(0, start) + name + content.slice(end)
  }
  return content
}

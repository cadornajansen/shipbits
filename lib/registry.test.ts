import assert from "node:assert/strict"
import { readdirSync, readFileSync } from "node:fs"
import path from "node:path"
import test from "node:test"
import ts from "typescript"

type RegistryFile = { content: string; target: string }
type RegistryItem = { name: string; files: RegistryFile[]; dependencies: string[]; registryDependencies?: string[] }

function declaredIds(file: string, requiredProperty: string, idProperty = "id"): string[] {
  const tree = ts.createSourceFile(file, readFileSync(file, "utf8"), ts.ScriptTarget.Latest, true)
  const ids: string[] = []
  function visit(node: ts.Node): void {
    if (ts.isObjectLiteralExpression(node)) {
      const fields = node.properties.filter(ts.isPropertyAssignment)
      const id = fields.find((field) => field.name.getText() === idProperty)?.initializer
      if (id && ts.isStringLiteral(id) && fields.some((field) => field.name.getText() === requiredProperty)) {
        ids.push(id.text)
      }
    }
    ts.forEachChild(node, visit)
  }
  visit(tree)
  assert.ok(ids.length, `No entries found in ${file}`)
  return ids
}

const cardIds = [
  ...declaredIds("registry/components/graphite/graphite-cards.ts", "topics"),
  ...declaredIds("registry/components/graphite/property/cards.tsx", "topics"),
]
const iconNames = declaredIds("registry/icons/mono/mono-icons.ts", "figmaNodeId", "name")

function publishedItem(name: string): RegistryItem {
  return JSON.parse(readFileSync(`public/r/${name}.json`, "utf8")) as RegistryItem
}

const index = JSON.parse(readFileSync("public/r/registry.json", "utf8")) as {
  items: { name: string }[]
}
const legacyNames = JSON.parse(readFileSync("scripts/legacy-registry.json", "utf8")) as string[]
const normalizeTarget = (target: string): string => target
  .replace(/^@ui\//, "/components/ui/")
  .replace(/^@components\//, "/components/")
  .replace(/^@lib\//, "/lib/")
  .replace(/^@hooks\//, "/hooks/")

test("archived install URLs retain standalone downloads outside the active index", () => {
  const active = new Set(index.items.map(({ name }) => name))
  const downloads = readdirSync("public/r").filter((file) => file.endsWith(".json"))
  const expected = [...active, ...legacyNames].map((name) => `${name}.json`)
  assert.deepEqual(downloads.sort(), ["registry.json", ...expected].sort())
  for (const name of legacyNames) {
    assert.ok(!active.has(name), `${name} should remain archived`)
    const item = publishedItem(name)
    assert.equal(item.name, name)
    assert.ok(item.files.length > 0, name)
    for (const file of item.files) assert.ok(file.target && file.content.trim(), name)
  }
})

test("shared helpers leave host controls intact and agree across installs", () => {
  const hostPaths = new Set([
    ...readdirSync("components/ui").map((file) => `/components/ui/${file}`),
    "/lib/utils.ts",
    "/lib/collection-media.ts",
  ])
  const installed = new Map<string, string>()
  for (const { name } of index.items) {
    for (const { target, content } of publishedItem(name).files) {
      const path = normalizeTarget(target)
      assert.ok(!hostPaths.has(path), `${name} overwrites ${path}`)
      assert.ok(!content.includes("\r\n"), `${name} embeds Windows line endings in ${path}`)
      if (installed.has(path)) assert.equal(content, installed.get(path), `Conflicting versions of ${path} in ${name}`)
      installed.set(path, content)
    }
  }
})

test("every published registry item includes its local imports and dependencies", () => {
  const expected = [
    ...declaredIds("registry/catalog/catalog.ts", "installation"),
    ...declaredIds("registry/catalog/graphite.ts", "installation"),
    ...cardIds.map((id) => `graphite-${id}`),
    ...iconNames.map((name) => `mono-icon-${name}`),
  ]
  assert.equal(new Set(expected).size, expected.length, "Catalog IDs must be unique")
  assert.deepEqual(index.items.map(({ name }) => name).sort(), expected.sort())
  for (const { name } of index.items) {
    const item = publishedItem(name)
    assert.equal(item.name, name)
    const targets = new Set(item.files.map((file) => normalizeTarget(file.target)))
    for (const file of item.files.filter((entry) => /\.(ts|tsx)$/.test(entry.target))) {
      const tree = ts.createSourceFile(file.target, file.content, ts.ScriptTarget.Latest, true)
      function inspect(node: ts.Node): void {
        if ((ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) && node.moduleSpecifier && ts.isStringLiteral(node.moduleSpecifier)) {
          const specifier = node.moduleSpecifier.text
          if (specifier.startsWith("@/")) {
            const target = specifier.slice(1)
            assert.ok([...targets].some((candidate) => candidate === `${target}.ts` || candidate === `${target}.tsx` || candidate === target), `${name}: ${specifier} is missing`)
          } else if (specifier.startsWith(".")) {
            const target = path.posix.normalize(path.posix.join(path.posix.dirname(normalizeTarget(file.target)), specifier))
            assert.ok([...targets].some((candidate) => candidate === `${target}.ts` || candidate === `${target}.tsx` || candidate === target), `${name}: ${specifier} is missing`)
          } else if (specifier !== "react" && !specifier.startsWith("next/")) {
            const packageName = specifier.startsWith("@") ? specifier.split("/").slice(0, 2).join("/") : specifier.split("/")[0]
            assert.ok(item.dependencies.some((dependency) => dependency.startsWith(`${packageName}@`)), `${name}: ${packageName} is missing`)
          }
        }
        ts.forEachChild(node, inspect)
      }
      inspect(tree)
    }
  }
})

test("Wallet installs and typechecks with default and custom cards", () => {
  const { files } = publishedItem("wallet")
  assert.ok(files.some(({ target }) => target === "@components/ui/wallet.tsx"))
  const root = path.resolve("public/r/__wallet__")
  const sources = new Map<string, string>()
  for (const { target, content } of files) {
    if (!/\.tsx?$/.test(target)) continue
    assert.doesNotMatch(content, /data:image\/|<image\b|<img\b/i, "Wallet should render without raster assets")
    sources.set(path.join(root, normalizeTarget(target)), content)
  }
  sources.set(path.join(root, "example.tsx"), `
    import { Wallet } from "./components/ui/wallet"
    const defaults = <Wallet />
    const custom = <Wallet leather="blue" initialCards={[{ label: "Visa", last4: "3371", finish: "dark" }]} />
  `)
  typecheckConsumer(sources)
})

test("Liquid Venom Button installs and typechecks with animation and button props", () => {
  const { files } = publishedItem("liquid-venom-button")
  assert.ok(files.some(({ target }) => target === "@components/ui/liquid-venom-button.tsx"))
  const root = path.resolve("public/r/__liquid_venom_button__")
  const sources = new Map<string, string>()
  for (const { target, content } of files) {
    if (!/\.tsx?$/.test(target)) continue
    assert.doesNotMatch(content, /data:image\/|<image\b|<img\b/i, "Liquid Venom Button should render without raster assets")
    sources.set(path.join(root, normalizeTarget(target)), content)
  }
  sources.set(path.join(root, "example.tsx"), `
    "use client"
    import { LiquidVenomButton } from "./components/ui/liquid-venom-button"
    const defaults = <LiquidVenomButton />
    const custom = (
      <LiquidVenomButton width={260} strandCount={10} reach={140} onClick={() => {}}>
        Get in touch
      </LiquidVenomButton>
    )
    const disabled = <LiquidVenomButton disabled />
  `)
  typecheckConsumer(sources)
})

test("Grain Cards installs and typechecks with editable metrics and an order callback", () => {
  const { files } = publishedItem("grain-cards")
  assert.ok(files.some(({ target }) => target === "@components/ui/grain-cards.tsx"))
  const root = path.resolve("public/r/__grain_cards__")
  const sources = new Map<string, string>()
  for (const { target, content } of files) {
    if (!/\.tsx?$/.test(target)) continue
    assert.doesNotMatch(content, /data:image\/|<image\b|<img\b/i, "Grain Cards should render without raster assets")
    sources.set(path.join(root, normalizeTarget(target)), content)
  }
  sources.set(path.join(root, "example.tsx"), `
    "use client"
    import { GrainCards, type GrainMetric } from "./components/ui/grain-cards"
    const defaults = <GrainCards />
    const cards: GrainMetric[] = [
      { id: "uptime", label: "Uptime", value: "99.9", unit: "%", status: "Stable", description: "Over the last month", tone: "grove" },
      { id: "build", label: "Build time", value: "24", unit: "s", status: "Fast", description: "Last deployment", tone: "iris" },
    ]
    const custom = (
      <GrainCards
        cards={cards}
        width={240}
        corner={20}
        grain={0.12}
        speed={0.8}
        onReorder={(next) => { const reordered: GrainMetric[] = next }}
      />
    )
  `)
  typecheckConsumer(sources)
})

test("animated cards install independently with the same props as their previews", () => {
  const sources = new Map<string, string>()
  for (const [slug, name, ...requiredFiles] of [
    ["storage-meter", "StorageMeter"],
    ["pricing-card", "PricingCard"],
    ["staggered-notifications", "StaggeredNotifications"],
    ["cookie-crunch", "CookieCrunch"],
    ["route-map", "RouteMap", "@components/ui/route-map/geography.ts", "@components/ui/route-map/routing.ts"],
    ["boarding-pass", "BoardingPass"],
    ["github-star", "GitHubStar"],
    ["search-modal", "SearchModal"],
    ["confetti-burst", "ConfettiBurst"],
    ["file-upload", "FileUpload"],
    ["goo-tabs", "GooTabs"],
    ["motion-form", "MotionForm"],
    ["smooth-accordion", "SmoothAccordion"],
    ["color-picker", "ColorPicker"],
    ["word-roll", "WordRoll"],
    ["goo-morph", "GooMorph"],
    ["shimmer-cards", "ShimmerCards"],
    ["rolling-ruler", "RollingRuler"],
    ["signature-card", "SignatureCard"],
    ["flight-tracker", "FlightTracker"],
    ["photo-calendar", "PhotoCalendar"],
    ["metal-clock", "MetalClock"],
    ["mono-dock", "MonoDock", "@components/ui/mono-icon.tsx", "@lib/mono-icon-motion.ts"],
    [
      "glass-weather",
      "GlassWeather",
      "@components/shipbits/liquid-glass/glass-card.tsx",
      "@components/shipbits/liquid-glass/engine.ts",
      "@components/shipbits/liquid-glass/glass-layer.tsx",
      "@components/shipbits/liquid-glass/dom-snapshot.ts",
    ],
  ]) {
    // Isolated folders ensure a missing import can't resolve to a sibling card.
    const root = path.resolve("public/r", `__${slug}__`)
    const { files } = publishedItem(slug)
    for (const target of requiredFiles) {
      assert.ok(files.some((file) => file.target === target && file.content.trim()), `${slug} is missing ${target}`)
    }
    for (const { target, content } of files) {
      if (/\.tsx?$/.test(target)) {
        sources.set(path.join(root, normalizeTarget(target)), content)
      }
    }
    sources.set(path.join(root, "example.tsx"), `
      import { ${name} } from "./components/ui/${slug}"
      const preview = <${name} width={320} speed={0.95} />
      const gallery = <${name} demo />
    `)
  }
  typecheckConsumer(sources)
})

test("each Graphite card installs and typechecks as one independently usable component", () => {
  const sources = new Map<string, string>()
  const imports: string[] = []
  for (const id of cardIds) {
    const item = publishedItem(`graphite-${id}`)
    assert.equal(item.files.length, 1, id)
    assert.deepEqual(item.registryDependencies ?? [], [], id)
    const [file] = item.files
    assert.equal(file.target, `@components/graphite/cards/${id}.tsx`)
    assert.doesNotMatch(file.content, /\bfrom\s+["'](?:\.|@\/)/, `${id} imports application code`)
    const component = "Graphite" + id.split("-").map((part) => part[0].toUpperCase() + part.slice(1)).join("")
    const fileName = path.resolve("public/r", `${id}.tsx`)
    sources.set(fileName, file.content)
    imports.push(`import { ${component} } from "./${id}";\nconst card${imports.length} = <${component} />;`)
  }
  sources.set(path.resolve("public/r", "__consumer.tsx"), imports.join("\n"))

  typecheckConsumer(sources)
})

test("the complete Mono pack resolves both static and animated components", () => {
  const root = path.resolve("public/r/__mono_pack__")
  const sources = new Map<string, string>()
  for (const { target, content } of publishedItem("mono-icons").files) {
    if (/\.tsx?$/.test(target)) sources.set(path.join(root, normalizeTarget(target)), content)
  }
  sources.set(path.join(root, "example.tsx"), `
    import { MonoIcon } from "@/components/ui/mono-icon"
    import { AnimatedMonoIcon } from "@/components/ui/animated-mono-icon"
    const icon = <MonoIcon name="home" width={24} height={24} aria-label="Home" />
    const animated = <AnimatedMonoIcon name="agents" width={32} height={32} />
  `)
  typecheckConsumer(sources, root)
})

function typecheckConsumer(sources: Map<string, string>, aliasRoot?: string): void {
  // Resolve external types from node_modules while compiling the exact TSX consumers receive.
  const options: ts.CompilerOptions = {
    paths: aliasRoot ? { "@/*": [path.join(aliasRoot, "*")] } : undefined,
    strict: true, noEmit: true, skipLibCheck: true, target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler, jsx: ts.JsxEmit.ReactJSX,
  }
  const host = ts.createCompilerHost(options)
  const { readFile, fileExists } = host
  // TypeScript skips file lookups under folders that only exist in the virtual install.
  const folders = new Set([...sources.keys()].map((file) => path.dirname(file)))
  host.directoryExists = (name) => folders.has(path.normalize(name)) || ts.sys.directoryExists(name)
  host.readFile = (name) => sources.get(path.normalize(name)) ?? readFile(name)
  host.fileExists = (name) => sources.has(path.normalize(name)) || fileExists(name)
  const program = ts.createProgram([...sources.keys()], options, host)
  const diagnostics = ts.getPreEmitDiagnostics(program)
  assert.equal(diagnostics.length, 0, ts.formatDiagnostics(diagnostics, host))
}

function svgShapes(node: ts.Node): string[] {
  const shapes: string[] = []
  function visit(child: ts.Node): void {
    if (ts.isJsxOpeningElement(child) || ts.isJsxSelfClosingElement(child)) {
      const tag = child.tagName.getText()
      if (tag !== "svg" && /^[a-z]/.test(tag)) {
        const attributes = child.attributes.properties.filter(ts.isJsxAttribute)
          .flatMap(({ name, initializer }) =>
            initializer && ts.isStringLiteral(initializer) ? [`${name.getText()}=${initializer.text}`] : []
          )
        shapes.push([tag, ...attributes.sort()].join(" "))
      }
    }
    ts.forEachChild(child, visit)
  }
  visit(node)
  return shapes
}

test("each Mono item compiles independently and contains only its original icon's artwork", () => {
  const originalPath = "registry/icons/mono/mono-icon.tsx"
  const original = ts.createSourceFile(originalPath, readFileSync(originalPath, "utf8"), ts.ScriptTarget.Latest, true)
  const artwork = new Map<string, string[]>()
  function collect(node: ts.Node): void {
    if (ts.isCaseClause(node) && ts.isStringLiteral(node.expression)) {
      artwork.set(node.expression.text, svgShapes(node))
    }
    ts.forEachChild(node, collect)
  }
  collect(original)
  assert.deepEqual([...artwork.keys()].sort(), [...iconNames].sort())

  const sources = new Map<string, string>()
  const imports: string[] = []
  for (const name of iconNames) {
    const item = publishedItem(`mono-icon-${name}`)
    assert.equal(item.files.length, 1, name)
    assert.deepEqual(item.registryDependencies ?? [], [], name)
    const [file] = item.files
    assert.equal(file.target, `@components/mono-icons/${name}.tsx`)
    const tree = ts.createSourceFile(file.target, file.content, ts.ScriptTarget.Latest, true)
    assert.deepEqual(svgShapes(tree), artwork.get(name), name)
    const component = "Mono" + name.split("-").map((part) => part[0].toUpperCase() + part.slice(1)).join("") + "Icon"
    sources.set(path.resolve("public/r", `${name}.tsx`), file.content)
    imports.push(`import { ${component} } from "./${name}";\nconst icon${imports.length} = <${component} aria-label="${name}" width={32} height={32} />;`)
  }
  sources.set(path.resolve("public/r", "__consumer.tsx"), imports.join("\n"))
  typecheckConsumer(sources)
})

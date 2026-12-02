import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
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
  ...declaredIds("lib/graphite-cards.ts", "topics"),
  ...declaredIds("components/graphite/property/cards.tsx", "topics"),
]
const iconNames = declaredIds("lib/mono-icons.ts", "figmaNodeId", "name")

function publishedItem(name: string): RegistryItem {
  return JSON.parse(readFileSync(`public/r/${name}.json`, "utf8")) as RegistryItem
}

const index = JSON.parse(readFileSync("public/r/registry.json", "utf8")) as {
  items: { name: string }[]
}
const normalizeTarget = (target: string): string => target
  .replace(/^@ui\//, "/components/ui/")
  .replace(/^@components\//, "/components/")
  .replace(/^@lib\//, "/lib/")
  .replace(/^@hooks\//, "/hooks/")

test("the installable Shipbits agent contains the original brand mark", () => {
  const item = JSON.parse(readFileSync("public/r/shipbits-agent.json", "utf8")) as RegistryItem
  const mark = item.files.find((file) => file.target === "@lib/shipbits-agent-mark.ts")
  const png = readFileSync("public/brand/mark-light-512.png")
  assert.ok(mark?.content.includes(`data:image/png;base64,${png.toString("base64")}`))
})

test("every published registry item includes its local imports and dependencies", () => {
  const expected = [
    ...declaredIds("lib/catalog.ts", "installation"),
    ...declaredIds("lib/collection-additions.ts", "installation"),
    ...cardIds.map((id) => `graphite-${id}`),
    ...iconNames.map((name) => `mono-icon-${name}`),
  ]
  assert.equal(new Set(expected).size, expected.length, "Catalog IDs must be unique")
  assert.deepEqual(index.items.map(({ name }) => name).sort(), expected.sort())
  assert.ok(index.items.some(({ name }) => name === "graphite"))
  assert.ok(index.items.every(({ name }) => name !== "bento-cards" && name !== "mono-skeleton-cards"))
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

function typecheckConsumer(sources: Map<string, string>): void {
  // Resolve external types from node_modules while compiling the exact TSX consumers receive.
  const options: ts.CompilerOptions = {
    strict: true, noEmit: true, skipLibCheck: true, target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler, jsx: ts.JsxEmit.ReactJSX,
  }
  const host = ts.createCompilerHost(options)
  const { readFile, fileExists } = host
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
  const originalPath = "components/ui/mono-icon.tsx"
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

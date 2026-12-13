import { existsSync, readFileSync, writeFileSync } from "node:fs"
import ts from "typescript"
import {
  installedPath,
  isLocalImport,
  moduleSpecifiers,
  resolveSourceImport,
} from "./registry-paths.mjs"

const read = (file) => readFileSync(file, "utf8")
const value = (node) =>
  node && ts.isStringLiteral(node) ? node.text : undefined
const property = (node, key) =>
  node?.properties?.find(
    (item) =>
      ts.isPropertyAssignment(item) &&
      item.name.getText().replaceAll(/["']/g, "") === key
  )?.initializer
const packageJson = JSON.parse(read("package.json"))
const baseRegistry = JSON.parse(read("registry.json"))

const entries = []
for (const file of [
  "registry/catalog/catalog.ts",
  "registry/catalog/graphite.ts",
]) {
  const tree = ts.createSourceFile(
    file,
    read(file),
    ts.ScriptTarget.Latest,
    true
  )
  function visit(node) {
    if (ts.isObjectLiteralExpression(node)) {
      const id = value(property(node, "id"))
      const installation = property(node, "installation")
      if (
        id &&
        installation &&
        value(property(installation, "kind")) === "source"
      ) {
        const sources = property(installation, "files")
        if (
          !sources ||
          !ts.isArrayLiteralExpression(sources) ||
          sources.elements.length === 0
        ) {
          throw new Error(`${id} must declare its registry source files`)
        }
        const files = sources.elements.map(value)
        if (
          files.some(
            (source) =>
              !source || !/\.tsx?$/.test(source) || !existsSync(source)
          )
        ) {
          throw new Error(
            `${id} must list existing TypeScript files as literal paths`
          )
        }
        entries.push({ id, files })
      }
    }
    ts.forEachChild(node, visit)
  }
  visit(tree)
}

function buildItem(entry) {
  const files = new Set()
  const dependencies = new Set()
  function visit(file) {
    if (files.has(file)) return
    files.add(file)
    for (const { text: name } of moduleSpecifiers(file, read(file))) {
      if (isLocalImport(name)) {
        visit(resolveSourceImport(file, name))
      } else if (!name.startsWith("node:") && !name.startsWith("next/")) {
        const packageName = name.startsWith("@")
          ? name.split("/").slice(0, 2).join("/")
          : name.split("/")[0]
        if (packageName !== "react" && packageName !== "react-dom") {
          if (!packageJson.dependencies[packageName])
            throw new Error(`Unknown package ${packageName} in ${file}`)
          dependencies.add(packageName)
        }
      }
    }
  }
  entry.files.forEach(visit)

  const paths = new Map()
  for (const file of files) {
    const target = installedPath(file)
    if (paths.has(target))
      throw new Error(`${entry.id} has multiple source files for ${target}`)
    paths.set(target, file)
  }
  return {
    name: entry.id,
    type: "registry:ui",
    title: entry.id,
    description: `Editable Shipbits ${entry.id} source and its local imports.`,
    dependencies: [...dependencies]
      .sort()
      .map((name) => `${name}@${packageJson.dependencies[name]}`),
    files: [
      ...[...paths.keys()].sort().map((destination) => {
        const isLibrary = destination.startsWith("lib/")
        return {
          path: paths.get(destination),
          type: isLibrary ? "registry:lib" : "registry:ui",
          target: isLibrary
            ? `@lib/${destination.slice(4)}`
            : `@components/${destination.slice(11)}`,
        }
      }),
      {
        path: "LICENSE",
        type: "registry:file",
        target: "@components/shipbits/LICENSE",
      },
    ],
  }
}

const items = entries.map(buildItem)
const registry = { ...baseRegistry, items: [...baseRegistry.items, ...items] }
// Frozen downloads ship from public/r without returning to the public catalog.
for (const name of JSON.parse(read("scripts/legacy-registry.json"))) {
  if (registry.items.some((item) => item.name === name))
    throw new Error(`Refusing to overwrite archived download: ${name}`)
  if (JSON.parse(read(`public/r/${name}.json`)).name !== name)
    throw new Error(`Invalid archived download: ${name}`)
}
writeFileSync(
  "registry.generated.json",
  `${JSON.stringify(registry, null, 2)}\n`
)
console.log(`Prepared ${items.length} source items for the shadcn registry.`)

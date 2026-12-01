import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import path from "node:path"
import test from "node:test"
import ts from "typescript"

type RegistryFile = { content: string; target: string }
type RegistryItem = { name: string; files: RegistryFile[]; dependencies: string[] }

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
  assert.equal(index.items.length, 26)
  assert.ok(index.items.some(({ name }) => name === "graphite"))
  assert.ok(index.items.every(({ name }) => name !== "bento-cards" && name !== "mono-skeleton-cards"))
  for (const { name } of index.items) {
    const item = JSON.parse(readFileSync(`public/r/${name}.json`, "utf8")) as RegistryItem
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

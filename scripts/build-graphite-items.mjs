import { readFileSync, writeFileSync } from "node:fs"
import { generateGraphiteSources } from "./graphite-sources.mjs"

const registry = JSON.parse(readFileSync("registry.generated.json", "utf8"))
const names = new Set(registry.items.map((item) => item.name))
const license = readFileSync("LICENSE", "utf8").trim().replaceAll("\r\n", "\n")
const cards = generateGraphiteSources()

for (const card of cards) {
  const name = `graphite-${card.id}`
  if (names.has(name)) throw new Error(`Duplicate registry item: ${name}`)
  names.add(name)

  const file = {
    path: `components/graphite/cards/${card.id}.tsx`,
    type: "registry:component",
    target: `@components/graphite/cards/${card.id}.tsx`,
  }
  const item = {
    name,
    type: "registry:component",
    title: card.name,
    description: `The animated ${card.name} card from Shipbits Graphite.`,
    dependencies: card.dependencies,
    files: [file],
  }
  registry.items.push(item)
  // The clipboard and CLI both deliver this single file, including its MIT notice.
  const content = `/*\n${license}\n*/\n\n${card.source.replaceAll("\r\n", "\n")}`
  const payload = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    ...item,
    files: [{ ...file, content }],
  }
  writeFileSync(`public/r/${name}.json`, JSON.stringify(payload, null, 2))
}

writeFileSync("public/r/registry.json", JSON.stringify(registry, null, 2))
console.log(`Published ${cards.length} individual Graphite cards.`)

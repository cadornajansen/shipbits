import { readFileSync, writeFileSync } from "node:fs"
import { generateGraphiteSources } from "./graphite-sources.mjs"
import { generateMonoIconSources } from "./mono-icon-sources.mjs"

const registry = JSON.parse(readFileSync("registry.generated.json", "utf8"))
const names = new Set(registry.items.map((item) => item.name))
const license = readFileSync("LICENSE", "utf8").trim().replaceAll("\r\n", "\n")
function publish(component, name, directory, description) {
  if (names.has(name)) throw new Error(`Duplicate registry item: ${name}`)
  names.add(name)

  const file = {
    path: `components/${directory}/${component.id}.tsx`,
    type: "registry:component",
    target: `@components/${directory}/${component.id}.tsx`,
  }
  const item = {
    name,
    type: "registry:component",
    title: component.name,
    description,
    dependencies: component.dependencies,
    files: [file],
  }
  registry.items.push(item)
  // The clipboard and CLI both deliver this single file, including its MIT notice.
  const content = `/*\n${license}\n*/\n\n${component.source.replaceAll("\r\n", "\n")}`
  const payload = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    ...item,
    files: [{ ...file, content }],
  }
  writeFileSync(`public/r/${name}.json`, JSON.stringify(payload, null, 2))
}

const cards = generateGraphiteSources()
for (const card of cards) {
  publish(
    card,
    `graphite-${card.id}`,
    "graphite/cards",
    `The animated ${card.name} card from Shipbits Graphite.`
  )
}
const icons = generateMonoIconSources()
for (const icon of icons) {
  publish(
    icon,
    `mono-icon-${icon.id}`,
    "mono-icons",
    `The animated ${icon.name} icon from Shipbits Mono.`
  )
}

writeFileSync("public/r/registry.json", JSON.stringify(registry, null, 2))
console.log(
  `Published ${cards.length} individual Graphite cards and ${icons.length} animated Mono icons.`
)

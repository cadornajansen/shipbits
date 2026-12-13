import { readFileSync, writeFileSync } from "node:fs"
import { generateGraphiteSources } from "./graphite-sources.mjs"
import { generateMonoIconSources } from "./mono-icon-sources.mjs"
import { installedPath, installedSource } from "./registry-paths.mjs"

const registry = JSON.parse(readFileSync("registry.generated.json", "utf8"))
const names = new Set(registry.items.map((item) => item.name))
const license = readFileSync("LICENSE", "utf8").trim().replaceAll("\r\n", "\n")

// shadcn reads repository files. Translate imports in each published bundle to
// the locations that the CLI will write in the consumer project.
for (const item of registry.items) {
  const output = `public/r/${item.name}.json`
  const payload = JSON.parse(readFileSync(output, "utf8"))
  for (const file of payload.files) {
    file.content = file.content.replaceAll("\r\n", "\n")
    if (/\.tsx?$/.test(file.path)) file.content = installedSource(file.path, file.content)
    file.path = installedPath(file.path)
  }
  for (const file of item.files) file.path = installedPath(file.path)
  writeFileSync(output, JSON.stringify(payload, null, 2))
}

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

import { readFileSync } from "node:fs"
import ts from "typescript"
import {
  createSourceBundle,
  initializer,
  sourceProgram,
} from "./source-bundle.mjs"

function catalogString(entry, key) {
  const property = entry.properties.find((field) => field.name?.text === key)
  if (!property || !ts.isStringLiteral(property.initializer)) {
    throw new Error(`Expected a literal ${key} in ${entry.getText()}`)
  }
  return property.initializer.text
}

/** Build an editable component from one icon's SVG, animation and shared player. */
export function generateMonoIconSources() {
  const { get, checker } = sourceProgram({
    catalog: "registry/icons/mono/mono-icons.ts",
    artwork: "registry/icons/mono/mono-icon.tsx",
    animation: "registry/icons/mono/mono-icon-motion.ts",
    component: "registry/icons/mono/animated-mono-icon.tsx",
  })
  const icons = initializer(get("catalog", "monoIcons"))
  const nameType = get("catalog", "MonoIconName")
  const renderer = get("artwork", "renderIcon")
  const selector = renderer.body.statements.find(ts.isSwitchStatement)
  const drawings = new Map(
    selector.caseBlock.clauses
      .filter(ts.isCaseClause)
      .map((node) => [node.expression.text, node])
  )
  const lookup = get("animation", "iconAnimations")
  const animations = new Map(
    initializer(lookup).properties.map((entry) => [entry.name.text, entry])
  )
  const component = get("component", "AnimatedMonoIcon")
  const versions = JSON.parse(readFileSync("package.json", "utf8")).dependencies

  return icons.elements.map((entry) => {
    const id = catalogString(entry, "name")
    const name = catalogString(entry, "label")
    const drawing = drawings.get(id)
    const animation = animations.get(id)
    if (!drawing || !animation)
      throw new Error(`Missing artwork or animation for ${id}`)
    const exportName =
      "Mono" +
      id
        .split("-")
        .map((part) => part[0].toUpperCase() + part.slice(1))
        .join("") +
      "Icon"
    const body = drawing.statements.map((node) => node.getText()).join("\n")
    const instance = body.includes("instanceId") ? "instanceId" : "_instanceId"
    const replacements = new Map([
      // The internal playback policy compares names to choose whether to hold
      // a pose on hover. The public component supplies its fixed name below.
      [nameType, { text: "type MonoIconName = string", references: [] }],
      [
        renderer,
        {
          text: `function renderIcon(_name: MonoIconName, ${instance}: string): ReactElement {\n  ${body}\n}`,
          references: [
            renderer.type,
            renderer.parameters[0].type,
            ...drawing.statements,
          ],
        },
      ],
      [
        lookup,
        {
          text: `const iconAnimations: Record<AnimatedMonoIconName, IconAnimation> = {\n  ${animation.getText()},\n}`,
          references: [
            lookup.declarationList.declarations[0].type,
            animation.initializer,
          ],
        },
      ],
    ])
    const bundle = createSourceBundle(checker, replacements)
    bundle.include(component)
    const { source, packages } = bundle.finish(`export function ${exportName}(
  props: Omit<AnimatedMonoIconProps, "name"> = {}
): ReactElement {
  return <AnimatedMonoIcon {...props} name=${JSON.stringify(id)} />
}`)
    const dependencies = packages.map((pkg) => {
      if (!versions[pkg])
        throw new Error(`Unknown Mono icon dependency: ${pkg}`)
      return `${pkg}@${versions[pkg]}`
    })
    return { id, name, exportName, source, dependencies }
  })
}

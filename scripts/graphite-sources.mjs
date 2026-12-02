import fs from "node:fs"
import path from "node:path"
import ts from "typescript"
import { createGraphiteBundle } from "./graphite-source-bundle.mjs"

function namedStatement(file, name) {
  const found = file.statements.find((statement) =>
    ts.isVariableStatement(statement)
      ? statement.declarationList.declarations.some(
          (item) => item.name.getText() === name
        )
      : statement.name?.getText() === name
  )
  if (!found) throw new Error(`Missing ${name} in ${file.fileName}`)
  return found
}

function initializer(statement) {
  const declaration = statement.declarationList.declarations[0]
  if (statement.declarationList.declarations.length !== 1)
    throw new Error(`Expected one declaration in ${statement.getText()}`)
  let node = declaration.initializer
  while (ts.isSatisfiesExpression(node) || ts.isAsExpression(node))
    node = node.expression
  return node
}

function entriesOf(node, checker) {
  const children = ts.isArrayLiteralExpression(node)
    ? node.elements
    : node.properties
  return children.flatMap((child) => {
    if (!ts.isSpreadElement(child) && !ts.isSpreadAssignment(child))
      return [child]
    let symbol = checker.getSymbolAtLocation(child.expression)
    if (symbol.flags & ts.SymbolFlags.Alias)
      symbol = checker.getAliasedSymbol(symbol)
    const statement = symbol.valueDeclaration.parent.parent
    return entriesOf(initializer(statement), checker)
  })
}

function field(object, name) {
  const item = object.properties.find((entry) => entry.name?.text === name)
  if (!item || !ts.isPropertyAssignment(item))
    throw new Error(`Missing Graphite card field: ${name}`)
  return item.initializer.text
}

function cardComponent({ exportName, property, wide, id, name, description }) {
  const content = property
    ? "<ScenePreview scene={scene} />"
    : `<GraphiteCardContent
        card={{
          name: ${JSON.stringify(name)},
          description: ${JSON.stringify(description)},
          artwork: <GraphiteArtwork motif={${JSON.stringify(id)}} label={${JSON.stringify(name)}} />,
        }}
        composition="${wide ? "panorama" : "object"}"
      />`
  const classes = [
    "group/collection @container/tile relative isolate flex flex-col",
    wide &&
      "bg-[radial-gradient(ellipse_at_70%_80%,#303030,#242424_52%,#202020)]",
    property &&
      "[&_svg[role=img]]:max-h-[clamp(5.5rem,13svh,8rem)] [&>div:first-child]:min-h-0 [&>div:first-child]:p-3",
  ]
    .filter(Boolean)
    .join(" ")
  return `export function ${exportName}({
  showDetails = false,
  className,
}: { showDetails?: boolean; className?: string } = {}): ReactElement {
  return (
    <article
      aria-label={${JSON.stringify(name)}}
      data-details={showDetails}
      className={cn(graphiteSurface, "${classes}", className)}
    >
      ${content}
    </article>
  )
}`
}

/** Build one self-contained, editable TSX file per card from its gallery sources. */
export function generateGraphiteSources() {
  const config = ts.readConfigFile("tsconfig.json", ts.sys.readFile)
  const { options } = ts.parseJsonConfigFileContent(
    config.config,
    ts.sys,
    process.cwd()
  )
  const files = {
    artwork: "components/graphite/artwork.tsx",
    layout: "components/graphite/card-layout.tsx",
    scenes: "components/graphite/property/cards.tsx",
    cards: "lib/graphite-cards.ts",
    catalog: "lib/graphite-catalog.ts",
  }
  const program = ts.createProgram(Object.values(files), options)
  const checker = program.getTypeChecker()
  const get = (file, name) =>
    namedStatement(program.getSourceFile(path.resolve(files[file])), name)
  const versions = JSON.parse(
    fs.readFileSync("package.json", "utf8")
  ).dependencies
  const lookup = get("artwork", "illustrations")
  const drawings = new Map(
    entriesOf(initializer(lookup), checker).map((item) => [
      item.name.text,
      item,
    ])
  )
  const cards = entriesOf(initializer(get("cards", "graphiteCards")), checker)
  const scenes = entriesOf(initializer(get("scenes", "scenes")), checker)
  const artwork = get("artwork", "GraphiteArtwork")
  const motifType = get("cards", "GraphiteMotif")
  const cardType = get("catalog", "GraphiteGalleryCard")
  const content = get("layout", "GraphiteCardContent")
  const scenePreview = get("scenes", "ScenePreview")
  const surface = get("layout", "graphiteSurface")

  return [...cards, ...scenes].map((entry) => {
    const id = field(entry, "id")
    const name = field(entry, "name")
    const description = field(entry, "description")
    const property = scenes.includes(entry)
    const wide = property
      ? field(entry, "layout") !== "step"
      : field(entry, "span") === "2"
    const exportName =
      "Graphite" +
      id
        .split("-")
        .map((part) => part[0].toUpperCase() + part.slice(1))
        .join("")
    const replacements = new Map()
    if (!property) {
      const drawing = drawings.get(id)
      if (!drawing) throw new Error(`No illustration for ${id}`)
      // Keep the original renderer. Narrow its dispatch table and card contract
      // so the copied file needs just this drawing and its presentation fields.
      replacements.set(lookup, {
        text: `const illustrations: Record<GraphiteMotif, Illustration> = {\n  ${drawing.getText()},\n}`,
        references: [
          lookup.declarationList.declarations[0].type,
          drawing.initializer,
        ],
      })
      replacements.set(motifType, {
        text: `type GraphiteMotif = ${JSON.stringify(id)}`,
        references: [],
      })
      replacements.set(cardType, {
        text: "type GraphiteGalleryCard = { name: string; description: string; artwork: ReactElement }",
        references: [],
      })
    }
    const bundle = createGraphiteBundle(checker, replacements)
    bundle.include(surface)
    if (property) {
      bundle.include(scenePreview)
      bundle.scan(entry)
    } else {
      bundle.include(artwork)
      bundle.include(content)
    }
    const component = cardComponent({
      id,
      name,
      description,
      property,
      wide,
      exportName,
    })
    const { source, packages } = bundle.finish(
      property
        ? `const scene: Scene = ${entry.getText()}\n\n${component}`
        : component
    )
    const dependencies = packages.map((pkg) => {
      if (!versions[pkg]) throw new Error(`Unknown Graphite dependency: ${pkg}`)
      return `${pkg}@${versions[pkg]}`
    })
    return { id, name, source, exportName, dependencies }
  })
}

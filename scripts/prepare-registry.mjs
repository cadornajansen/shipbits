import fs from "node:fs"
import path from "node:path"
import ts from "typescript"

const root = process.cwd()
const read = (file) => fs.readFileSync(path.join(root, file), "utf8")
const source = (file) => ts.createSourceFile(file, read(file), ts.ScriptTarget.Latest, true)
const value = (node) => node && ts.isStringLiteral(node) ? node.text : undefined
const property = (node, key) => node?.properties?.find((item) =>
  ts.isPropertyAssignment(item) && item.name.getText().replaceAll(/["']/g, "") === key
)?.initializer
const packageJson = JSON.parse(read("package.json"))
const baseRegistry = JSON.parse(read("registry.json"))
// Registry files are text. Embed the original PNG so an installed agent keeps its badge.
const agentMark = fs.readFileSync(path.join(root, "public/brand/mark-light-512.png"))
fs.writeFileSync(
  path.join(root, "lib/shipbits-agent-mark.ts"),
  `// Generated from public/brand/mark-light-512.png by scripts/prepare-registry.mjs.\nexport const shipbitsAgentMark = "data:image/png;base64,${agentMark.toString("base64")}"\n`
)
const materialFiles = [
  "components/ui/material-surface.tsx",
  ...walkDirectory("lib/materials"),
  ...walkDirectory("lib/shaders"),
  "lib/utils.ts",
]

function walkDirectory(directory) {
  return fs.readdirSync(path.join(root, directory)).filter((name) => /\.(ts|tsx)$/.test(name) && !/\.test\./.test(name)).map((name) => `${directory}/${name}`)
}

function sourceFiles(node) {
  if (!node || !ts.isArrayLiteralExpression(node)) return []
  return node.elements.flatMap((item) => {
    if (value(item)) return [value(item)]
    if (ts.isSpreadElement(item) && item.expression.getText() === "materialFiles") return materialFiles
    return []
  })
}

const entries = []
for (const file of ["lib/catalog.ts", "lib/collection-additions.ts"]) {
  const tree = source(file)
  function visit(node) {
    if (ts.isObjectLiteralExpression(node)) {
      const id = value(property(node, "id"))
      const installation = property(node, "installation")
      if (id && installation && value(property(installation, "kind")) === "source") {
        entries.push({ id, files: sourceFiles(property(installation, "files")) })
      }
    }
    ts.forEachChild(node, visit)
  }
  visit(tree)
}

function importNames(file) {
  const names = []
  function visit(node) {
    if ((ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) && node.moduleSpecifier) {
      const name = value(node.moduleSpecifier)
      if (name) names.push(name)
    }
    if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword) {
      const name = value(node.arguments[0])
      if (name) names.push(name)
    }
    ts.forEachChild(node, visit)
  }
  visit(source(file))
  return names
}

function resolveImport(from, name) {
  const base = name.startsWith("@/")
    ? name.slice(2)
    : path.posix.normalize(path.posix.join(path.posix.dirname(from), name))
  return [base, `${base}.ts`, `${base}.tsx`, `${base}/index.ts`, `${base}/index.tsx`]
    .find((candidate) => fs.existsSync(path.join(root, candidate)) && fs.statSync(path.join(root, candidate)).isFile())
}

const folderCss = {
  "@keyframes folder-file-drop": {
    "0%": { translate: "0 -190px", rotate: "-9deg", opacity: "0" },
    "35%": { opacity: "1" },
    "72%": { translate: "0 10px", rotate: "1deg" },
    "100%": { translate: "0 0", rotate: "0deg", opacity: "1" },
  },
  "@keyframes folder-pocket-bump": {
    "0%, 100%": { scale: "1" },
    "35%": { scale: "1.018 0.975" },
    "70%": { scale: "0.996 1.006" },
  },
  "@keyframes folder-count-roll": {
    from: { opacity: "0", translate: "0 7px", filter: "blur(3px)" },
    to: { opacity: "1", translate: "0 0", filter: "blur(0)" },
  },
  "@keyframes folder-plus-turn": {
    from: { rotate: "-90deg" }, to: { rotate: "0deg" },
  },
}

function buildItem(entry) {
  const files = new Set()
  const dependencies = new Set()
  const roots = entry.files.filter((file) => fs.existsSync(path.join(root, file)) && /\.(ts|tsx)$/.test(file))
  if (entry.id === "mono-icons") {
    roots.push("components/ui/animated-mono-icon.tsx", "lib/mono-icon-motion.ts", "lib/mono-icon-playback.ts")
  }
  function visit(file) {
    if (files.has(file)) return
    files.add(file)
    for (const name of importNames(file)) {
      if (name.startsWith("@/") || name.startsWith(".")) {
        const resolved = resolveImport(file, name)
        if (!resolved) throw new Error(`Unresolved import ${name} in ${file}`)
        visit(resolved)
      } else if (!name.startsWith("node:") && !name.startsWith("next/")) {
        const packageName = name.startsWith("@") ? name.split("/").slice(0, 2).join("/") : name.split("/")[0]
        if (packageName !== "react" && packageName !== "react-dom") {
          if (!packageJson.dependencies[packageName]) throw new Error(`Unknown package ${packageName} in ${file}`)
          dependencies.add(packageName)
        }
      }
    }
  }
  roots.forEach(visit)
  const missing = entry.files.filter((file) => !file.endsWith("(all four PNG textures)") && !file.startsWith("folder-*") && !file.includes("(all files)") && !file.includes("(both shaders)") && !fs.existsSync(path.join(root, file)))
  if (missing.length) throw new Error(`${entry.id} lists missing source: ${missing.join(", ")}`)
  return {
    name: entry.id,
    type: "registry:ui",
    title: entry.id,
    description: `Editable Shipbits ${entry.id} source and its local imports.`,
    dependencies: [...dependencies].sort().map((name) => `${name}@${packageJson.dependencies[name]}`),
    files: [
      ...[...files].sort().map((file) => ({
        path: file,
        type: file.startsWith("lib/") ? "registry:lib" : "registry:ui",
        target: file.startsWith("lib/") ? `@lib/${file.slice(4)}` : `@components/${file.slice(11)}`,
      })),
      { path: "LICENSE", type: "registry:file", target: "@components/shipbits/LICENSE" },
    ],
    ...(entry.id === "glass-folder" ? { css: folderCss } : {}),
  }
}

const items = entries.map(buildItem)
const registry = { ...baseRegistry, items: [baseRegistry.items[0], ...items] }
fs.writeFileSync(path.join(root, "registry.generated.json"), `${JSON.stringify(registry, null, 2)}\n`)
console.log(`Prepared ${items.length} source components and AI Chat for the shadcn registry.`)

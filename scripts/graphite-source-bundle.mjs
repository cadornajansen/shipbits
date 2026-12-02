import ts from "typescript"

// Inline reachable local declarations, retaining their original TSX and types.
// A replacement can narrow a collection-wide lookup to the selected card.
export function createGraphiteBundle(checker, replacements) {
  const emitted = new Map()
  const visited = new Set()
  const imports = new Map()

  function addImport(moduleName, name, typeOnly = false) {
    const names = imports.get(moduleName) ?? new Map()
    names.set(name, (names.get(name) ?? true) && typeOnly)
    imports.set(moduleName, names)
  }

  function visitReference(node) {
    if (!ts.isIdentifier(node)) return
    const symbol = ts.isShorthandPropertyAssignment(node.parent)
      ? checker.getShorthandAssignmentValueSymbol(node.parent)
      : checker.getSymbolAtLocation(node)
    let declaration = symbol?.declarations?.[0]
    if (!declaration) return

    if (
      ts.isImportSpecifier(declaration) ||
      ts.isNamespaceImport(declaration)
    ) {
      const clause = ts.findAncestor(declaration, ts.isImportClause)
      const moduleName = clause.parent.moduleSpecifier.text
      if (moduleName === "motion/react-client") {
        // The exported file already lives on the client. Both Motion imports
        // can use its named React entry point without colliding in one module.
        addImport("motion/react", "motion")
        return
      }
      if (moduleName === "@/lib/utils" && node.text === "cn") {
        addImport("cn", "cn")
        return
      }
      if (!moduleName.startsWith(".") && !moduleName.startsWith("@/")) {
        addImport(
          moduleName,
          declaration.getText().replace(/^type\s+/, ""),
          clause.isTypeOnly || declaration.isTypeOnly
        )
        return
      }
      declaration = checker.getAliasedSymbol(symbol).declarations?.[0]
      if (!declaration)
        throw new Error(
          `Unresolved Graphite import: ${moduleName} (${node.text})`
        )
    }
    if (declaration.getSourceFile().isDeclarationFile) return
    const statement = ts.isVariableDeclaration(declaration)
      ? declaration.parent.parent
      : declaration
    if (ts.isSourceFile(statement.parent)) include(statement)
  }

  function scan(node) {
    visitReference(node)
    ts.forEachChild(node, scan)
  }

  function include(statement) {
    if (visited.has(statement)) return
    visited.add(statement)
    const replacement = replacements.get(statement)
    if (replacement) {
      for (const root of replacement.references) scan(root)
    } else {
      scan(statement)
    }
    const name = ts.isVariableStatement(statement)
      ? statement.declarationList.declarations[0].name.getText()
      : statement.name?.getText()
    if (!name || emitted.has(name))
      throw new Error(`Conflicting Graphite declaration: ${name}`)
    emitted.set(
      name,
      replacement?.text ?? statement.getText().replace(/^export\s+/, "")
    )
  }

  function finish(component) {
    const lines = [...imports].map(([moduleName, names]) => {
      const specifiers = [...names].map(([name, typeOnly]) =>
        typeOnly ? `type ${name}` : name
      )
      return `import { ${specifiers.sort().join(", ")} } from ${JSON.stringify(moduleName)}`
    })
    return {
      source: [
        '"use client"',
        lines.sort().join("\n"),
        ...emitted.values(),
        component,
        "",
      ].join("\n\n"),
      packages: [
        ...new Set([...imports.keys()].map((name) => name.split("/")[0])),
      ]
        .filter((name) => name !== "react")
        .sort(),
    }
  }

  return { include, scan, finish }
}

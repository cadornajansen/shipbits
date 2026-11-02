import fs from "node:fs"

const names = ["triangle", "square", "apple", "github"]
const entries = names.map((name) => {
  const image = fs.readFileSync(`public/textures/liquid-metal/${name}.png`)
  return `  ${name}: "data:image/png;base64,${image.toString("base64")}"`
})
fs.writeFileSync(
  "lib/liquid-metal-masks.ts",
  `// Preprocessed texture masks bundled with the component for portable installs.\nexport const metalMaskData: Record<"triangle" | "square" | "apple" | "github", string> = {\n${entries.join(",\n")}\n}\n`
)

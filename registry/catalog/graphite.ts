import type { CatalogEntry } from "./catalog"

export const graphiteEntry: CatalogEntry = {
  id: "graphite",
  group: "components",
  archived: true,
  title: "Graphite",
  summary: "103 illustrated bento cards",
  description:
    "Monochrome illustrations with soft shadows and fine silver details across eight topics.",
  href: "/library/graphite",
  preview: "graphite",
  installation: {
    kind: "source",
    files: ["registry/components/graphite/collection.tsx"],
    requirements:
      "React 19, Tailwind CSS 4, and the shared shadcn theme tokens. The registry includes the entire Graphite collection, interactive gallery, local favorites, and reduced-motion playback.",
    usage: `import { GraphiteCollection } from "@/components/graphite/collection"

export function Example() {
  return <GraphiteCollection />
}`,
  },
}

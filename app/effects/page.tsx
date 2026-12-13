import type { ReactElement } from "react"
import { EditorGallery } from "@/components/studio/editor-gallery"
import { catalog } from "@/registry/catalog/catalog"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Effects",
  path: "/effects",
  description:
    "Explore live materials for React. Adjust their light, texture, and motion, then copy the code.",
})

export default function EffectsPage(): ReactElement {
  const entries = catalog.filter((entry) => entry.group === "effects")
  return (
    <main id="main-content" tabIndex={-1} className="min-w-0 outline-none">
      <header className="mb-7">
        <h1 className="font-heading text-4xl font-medium tracking-tight text-white">
          Effects
        </h1>
        <p className="mt-2 text-sm leading-6 text-[#aaa]">
          Preview a material, install it, or open it in Studio.
        </p>
      </header>
      <EditorGallery
        entries={entries.map(({ id, title, href }) => ({
          id,
          title,
          href,
        }))}
      />
    </main>
  )
}

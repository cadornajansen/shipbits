import type { Metadata } from "next"
import type { ReactElement } from "react"
import { EditorGallery } from "@/components/studio/editor-gallery"
import { studioEntries } from "@/registry/catalog/catalog"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  title: "Studio — Live component editors",
  path: "/studio",
  description:
    "Customize Thinking Orbs in a live preview, then copy the React code into your project.",
})
export default function StudioPage(): ReactElement {
  return (
    <main id="main-content" tabIndex={-1} className="min-w-0 outline-none">
      <header className="mb-7">
        <h1 className="font-heading text-4xl font-medium tracking-tight text-white">
          Studio
        </h1>
        <p className="mt-2 text-sm leading-6 text-[#aaa]">
          Open an editor, adjust its settings, and copy your code.
        </p>
      </header>
      <EditorGallery
        entries={studioEntries.flatMap(({ id, title, studio }) =>
          studio ? [{ id, title, href: studio }] : []
        )}
      />
    </main>
  )
}

import type { ReactElement } from "react"
import { LibraryGrid } from "@/components/catalog/library-grid"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Library",
  description:
    "Explore Shipbits UI components, customize live previews, and copy the React source.",
  path: "/library",
})

export default async function LibraryPage({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>
}): Promise<ReactElement> {
  const { filter } = await searchParams
  return (
    <main
      id="main-content"
      data-library
      tabIndex={-1}
      className="min-h-[80svh] px-3 pt-7 outline-none sm:px-5 sm:pt-12"
    >
      <h1 className="mb-7 text-center font-heading text-4xl font-medium tracking-tight text-white">
        Library
      </h1>
      <LibraryGrid key={filter} initialFilter={filter} />
    </main>
  )
}

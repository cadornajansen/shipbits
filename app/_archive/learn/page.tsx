import type { ReactElement } from "react"
import { LessonGrid } from "@/components/learn/lesson-grid"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Learn",
  description:
    "Try interactive lessons on interface design, animation and interaction. Compare each change before and after.",
  path: "/learn",
})

export default async function ArchivedLearnPage({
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
        Learn
      </h1>
      <LessonGrid key={filter} initialFilter={filter} />
    </main>
  )
}

import type { ReactElement, ReactNode } from "react"
import { CollectionSidebar } from "@/components/catalog/collection-sidebar"
import type { BrowseSection } from "@/lib/browse-navigation"

export function ComponentPageFrame({
  children,
  section,
}: {
  children: ReactNode
  section: BrowseSection
}): ReactElement {
  return (
    <div className="mx-auto grid min-h-[calc(100svh-68px)] w-full max-w-(--site-width) min-w-0 grid-cols-1 content-start items-start gap-5 px-(--site-gutter) pt-4 pb-20 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-x-14 lg:pt-9">
      <CollectionSidebar section={section} />
      {children}
    </div>
  )
}

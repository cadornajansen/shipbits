import type { ReactElement, ReactNode } from "react"

export default function StudioLayout({
  children,
}: {
  children: ReactNode
}): ReactElement {
  return (
    <div className="mx-auto min-h-[calc(100svh-68px)] w-full max-w-(--site-width) px-(--site-gutter) pt-4 pb-20 lg:pt-9">
      {children}
    </div>
  )
}

import type { ReactElement, ReactNode } from "react"
import { ComponentPageFrame } from "@/components/catalog/component-page"

export default function DocsLayout({
  children,
}: {
  children: ReactNode
}): ReactElement {
  return (
    <ComponentPageFrame section="docs">
      <main
        id="main-content"
        tabIndex={-1}
        className="w-full max-w-3xl min-w-0 outline-none"
      >
        {children}
      </main>
    </ComponentPageFrame>
  )
}

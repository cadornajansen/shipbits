import type { ReactElement, ReactNode } from "react"
import { ComponentPageFrame } from "@/components/component-page"

export default function ComponentsLayout({
  children,
}: {
  children: ReactNode
}): ReactElement {
  return <ComponentPageFrame>{children}</ComponentPageFrame>
}

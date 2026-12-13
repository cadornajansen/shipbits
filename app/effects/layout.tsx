import type { ReactElement, ReactNode } from "react"
import { ComponentPageFrame } from "@/components/catalog/component-page"

export default function EffectsLayout({
  children,
}: {
  children: ReactNode
}): ReactElement {
  return <ComponentPageFrame section="effects">{children}</ComponentPageFrame>
}

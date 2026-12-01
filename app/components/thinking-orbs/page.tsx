import type { Metadata } from "next"
import type { ReactElement } from "react"
import { ComponentPageContent } from "@/components/component-page"
import { getCatalogEntry } from "@/lib/catalog"
import { componentMetadata } from "@/lib/seo"

const entry = getCatalogEntry("thinking-orbs")!
export const metadata: Metadata = componentMetadata(entry)

export default function Page(): ReactElement {
  return <ComponentPageContent id="thinking-orbs" />
}

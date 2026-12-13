import type { Metadata } from "next"
import type { ReactElement } from "react"
import { ComponentInstallPanel } from "@/components/catalog/component-showcase"
import { MonoIconsGallery } from "@/components/catalog/mono-icons-gallery"
import { StructuredData } from "@/components/site/structured-data"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { getCatalogEntry } from "@/registry/catalog/catalog"
import { componentMetadata, componentStructuredData } from "@/lib/seo"

const entry = getCatalogEntry("mono-icons")!
export const metadata: Metadata = componentMetadata(entry)

export default function IconsPage(): ReactElement {
  return (
    <main
      id="main-content"
      data-library
      tabIndex={-1}
      className="mx-auto min-h-[80svh] max-w-[1160px] px-3 pt-7 pb-20 outline-none sm:px-5 sm:pt-12"
    >
      <StructuredData data={componentStructuredData(entry)} />
      <h1 className="mb-9 text-center font-heading text-4xl font-medium tracking-tight text-white">
        Icons
      </h1>
      <MonoIconsGallery />
      <Accordion className="mx-auto mt-8 max-w-2xl rounded-2xl bg-[#181818]">
        <AccordionItem>
          <AccordionTrigger className="items-center rounded-2xl p-4 hover:no-underline">
            Install the full Mono collection
          </AccordionTrigger>
          <AccordionContent className="px-4 pb-4">
            <ComponentInstallPanel entry={entry} />
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </main>
  )
}

import type { Metadata } from "next"
import { notFound } from "next/navigation"
import type { ReactElement } from "react"
import { LibraryDetail } from "@/components/catalog/library-detail"
import {
  findLibraryItem,
  libraryItems,
  type LibraryItem,
} from "@/components/catalog/library-items"
import { StructuredData } from "@/components/site/structured-data"
import { componentMetadata, componentStructuredData } from "@/lib/seo"

type Props = { params: Promise<{ id: string }> }

export const dynamicParams = false

export function generateStaticParams(): { id: string }[] {
  return libraryItems.map(({ id }) => ({ id }))
}

async function getItem({ params }: Props): Promise<LibraryItem> {
  const { id } = await params
  return findLibraryItem(id) ?? notFound()
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  return componentMetadata(await getItem(props))
}

export default async function LibraryItemPage(
  props: Props
): Promise<ReactElement> {
  const item = await getItem(props)
  return (
    <main
      id="main-content"
      data-library
      data-library-page
      tabIndex={-1}
      className="outline-none"
    >
      <StructuredData data={componentStructuredData(item)} />
      <LibraryDetail id={item.id} />
    </main>
  )
}

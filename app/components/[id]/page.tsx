import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ComponentPageContent } from "@/components/component-page"
import { getCatalogEntry } from "@/lib/catalog"
import { collectionEntries, isCollectionId } from "@/lib/collection-additions"
import { componentMetadata } from "@/lib/seo"

export const dynamicParams = false
export function generateStaticParams(): { id: string }[] {
  return collectionEntries.map(({ id }) => ({ id }))
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params
  const entry = getCatalogEntry(id)
  if (!entry || !isCollectionId(id)) notFound()
  return componentMetadata(entry)
}
export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  if (!isCollectionId(id) || !getCatalogEntry(id)) notFound()
  return <ComponentPageContent id={id} />
}

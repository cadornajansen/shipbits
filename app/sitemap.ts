import type { MetadataRoute } from "next"
import { catalog, studioEntries } from "@/registry/catalog/catalog"
import { primaryLinks, guideLinks } from "@/lib/browse-navigation"
import { informationPages } from "@/lib/information-pages"
import { site } from "@/lib/site"
import { libraryItems } from "@/components/catalog/library-items"

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = new Set([
    "/",
    ...primaryLinks.map((link) => link.href),
    ...guideLinks.map((link) => link.href),
    ...(studioEntries.length ? ["/studio"] : []),
    ...catalog.map((entry) => entry.href),
    ...libraryItems.map((item) => item.href),
    ...studioEntries.flatMap((entry) => (entry.studio ? [entry.studio] : [])),
    ...informationPages.map((page) => `/${page.slug}`),
  ])
  return [...paths].map((path) => ({ url: `${site.url}${path}` }))
}

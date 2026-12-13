import { catalog, studioEntries } from "../registry/catalog/catalog"
import { guideLinks, primaryLinks, resourceLinks } from "./browse-navigation"
import { blogPosts } from "./blog"
import registry from "../public/r/registry.json"
import { informationPages } from "./information-pages"
import { plannedPages } from "./planned-pages"
import type { UsageCatalog } from "./usage-events"

const pages = new Map<string, string | null>()
for (const path of [
  "/",
  "/studio",
  ...primaryLinks.map((link) => link.href),
  ...resourceLinks.map((link) => link.href),
  ...blogPosts.map((post) => `/blog/${post.slug}`),
  ...guideLinks.map((link) => link.href),
])
  pages.set(path, null)
for (const { slug } of [...informationPages, ...plannedPages])
  pages.set("/" + slug, null)
for (const entry of catalog) pages.set(entry.href, entry.id)
for (const { name } of registry.items) {
  if (name.startsWith("graphite-")) {
    pages.set(`/library/${name.slice("graphite-".length)}`, name)
  }
}
for (const entry of studioEntries) {
  if (entry.studio) pages.set(entry.studio, entry.id)
}

export const usageCatalog: UsageCatalog = {
  pages,
  items: new Set([
    ...catalog.map((entry) => entry.id),
    ...studioEntries.map((entry) => entry.id),
    ...registry.items
      .map((asset) => asset.name)
      .filter(
        (name) => name.startsWith("graphite-") || name.startsWith("mono-icon-")
      ),
  ]),
}

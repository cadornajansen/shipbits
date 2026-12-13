import type { CatalogId } from "../registry/catalog/catalog"

export const blogPosts = [
  {
    slug: "introducing-shipbits",
    title: "Introducing Shipbits",
    description:
      "How a small decision about closing a wallet shaped a library of components, icons, and design skills.",
    date: "2026-12-13",
    preview: "wallet",
  },
] as const satisfies readonly {
  slug: string
  title: string
  description: string
  date: string
  preview: CatalogId
}[]

const postDate = new Intl.DateTimeFormat("en-US", {
  dateStyle: "long",
  timeZone: "UTC",
})

export function formatPostDate(date: string): string {
  return postDate.format(new Date(date))
}

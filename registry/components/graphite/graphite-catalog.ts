import type { ReactElement } from "react"

export const topics = [
  { slug: "workflows", name: "Workflows" },
  { slug: "finance", name: "Finance" },
  { slug: "developer-tools", name: "Developer tools" },
  { slug: "analytics", name: "Analytics" },
  { slug: "real-estate", name: "Real estate" },
  { slug: "ecommerce", name: "Ecommerce" },
  { slug: "security", name: "Security" },
  { slug: "technology", name: "Technology" },
] as const

export type TopicSlug = (typeof topics)[number]["slug"]

export const cardCategories = [
  { id: "feature" },
  { id: "pricing" },
  { id: "cta" },
  { id: "demo" },
  { id: "info" },
  { id: "others" },
] as const

export type CardCategory = (typeof cardCategories)[number]["id"]

export type GraphiteGalleryCard = {
  id: string
  name: string
  description: string
  topics: readonly [TopicSlug]
  category: CardCategory
  family: "illustration" | "property"
  span: 1 | 2
  searchText: string
  artwork: ReactElement
}

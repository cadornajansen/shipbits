import type { ReactNode } from "react"

export const primaryLinks = [
  { title: "Library", href: "/library" },
  { title: "Icons", href: "/icons" },
  { title: "Skills", href: "/skill" },
  { title: "Docs", href: "/docs" },
] as const

export const resourceLinks = [
  { title: "Blog", href: "/blog" },
  { title: "Changelog", href: "/changelog" },
] as const

export const guideLinks = [
  { title: "Installation", href: "/docs/installation" },
  { title: "Accessibility", href: "/docs/accessibility" },
  { title: "Agent skill", href: "/docs/skill" },
] as const

export type BrowseSection = "effects" | "icons" | "docs"
export type SidebarGroup = {
  title: string
  links: readonly {
    title: string
    href: string
    detail?: string
    icon?: ReactNode
  }[]
}

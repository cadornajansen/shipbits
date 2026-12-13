import type { ReactElement } from "react"
import { catalog } from "@/registry/catalog/catalog"
import {
  guideLinks,
  type BrowseSection,
  type SidebarGroup,
} from "@/lib/browse-navigation"
import { monoIcons } from "@/registry/icons/mono/mono-icons"
import { CollectionSidebarClient } from "./collection-sidebar-client"
import { CatalogIcon } from "./catalog-icon"

function sectionGroups(section: BrowseSection): SidebarGroup[] {
  switch (section) {
    case "effects":
      return [
        {
          title: "Getting started",
          links: [{ title: "All effects", href: "/effects" }, guideLinks[1]],
        },
        {
          title: "Materials",
          links: catalog
            .filter((entry) => entry.group === "effects")
            .map(({ preview, title, href }) => ({
              title,
              href,
              icon: <CatalogIcon id={preview} className="size-6 rounded-md" />,
            })),
        },
      ]
    case "icons":
      return [
        {
          title: "Icons",
          links: [
            {
              title: "Mono icons",
              href: "/icons",
              detail: String(monoIcons.length),
            },
          ],
        },
        {
          title: "Browse by name",
          links: monoIcons.map((icon) => ({
            title: icon.label,
            href: `/icons#icon-${icon.name}`,
          })),
        },
      ]
    case "docs":
      return [
        {
          title: "Documentation",
          links: [{ title: "Overview", href: "/docs" }, ...guideLinks],
        },
      ]
  }
}

export function CollectionSidebar({
  section,
}: {
  section: BrowseSection
}): ReactElement {
  return (
    <CollectionSidebarClient
      key={section}
      section={section}
      groups={sectionGroups(section)}
    />
  )
}

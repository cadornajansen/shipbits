import type { ReactElement } from "react"
import { CollectionSidebarClient } from "./collection-sidebar-client"
import {
  catalog,
  catalogGroups,
  gettingStarted,
  type CatalogId,
  type MaterialId,
} from "@/lib/catalog"

export function CollectionSidebar(props: {
  activeEffect?: MaterialId
  activeComponent?: CatalogId
}): ReactElement {
  const navigation = catalog.map(
    ({ id, group, title, href, preview, studio }) => ({
      id,
      group,
      title,
      href,
      preview,
      studio,
    })
  )
  return (
    <CollectionSidebarClient
      {...props}
      catalog={navigation}
      catalogGroups={catalogGroups}
      gettingStarted={gettingStarted}
    />
  )
}

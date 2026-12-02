"use client"

import type { ReactElement } from "react"
import { useRegistryItemDialog } from "@/components/registry-item-dialog"
import { GraphiteCollection } from "./collection"

export function GraphiteSiteCollection(): ReactElement {
  const { openItem, dialog } = useRegistryItemDialog("card")
  return (
    <>
      <GraphiteCollection onUseCardAction={openItem} />
      {dialog}
    </>
  )
}

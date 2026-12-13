"use client"

import type { ReactElement } from "react"
import { CopyButton } from "@/components/site/copy-button"
import type { CatalogId } from "@/registry/catalog/catalog"
import { publicSiteOrigin } from "@/lib/site"
import { recordUsage } from "@/lib/usage-client"

type RegistryItem = CatalogId | `mono-icon-${string}` | `graphite-${string}`

export function getRegistryInstallCommand(item: RegistryItem): string {
  return `npx shadcn@latest add ${publicSiteOrigin}/r/${item}.json`
}

export function RegistryInstallCommand({
  item,
}: {
  item: RegistryItem
}): ReactElement {
  const command = getRegistryInstallCommand(item)
  return (
    <div className="relative min-w-0 rounded-xl bg-[#222]">
      <pre
        tabIndex={0}
        aria-label="Install command"
        className="overflow-x-auto p-3 pr-10 font-mono text-xs leading-5 break-all whitespace-pre-wrap text-zinc-200"
      >
        <code>{command}</code>
      </pre>
      <CopyButton
        key={command}
        text={command}
        label="Copy install command"
        iconOnly
        onCopied={() => recordUsage("copy_command", item)}
      />
    </div>
  )
}

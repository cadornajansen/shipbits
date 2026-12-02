"use client"

import { Download } from "lucide-react"
import type { ReactElement } from "react"
import { useRegistryItemDialog } from "@/components/registry-item-dialog"
import { AnimatedMonoIcon } from "@/components/ui/animated-mono-icon"
import { Button } from "@/components/ui/button"
import { monoIcons } from "@/lib/mono-icons"

export function MonoIconsGallery(): ReactElement {
  const { openItem, dialog } = useRegistryItemDialog("icon")
  return (
    <section aria-label="Mono icons">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#969696]">
        <span>{monoIcons.length} icons · 24 × 24 · SVG</span>
        <span>Select an icon to download</span>
      </div>
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 min-[68.75rem]:grid-cols-4">
        {monoIcons.map((icon) => (
          <li
            key={icon.name}
            id={`icon-${icon.name}`}
            data-mono-icon-trigger
            className="group relative rounded-3xl bg-[#181818] p-3 shadow-(--site-ring) hover:bg-[#1c1c1c]"
          >
            <div
              data-mono-icon-preview
              className="flex aspect-[1.25] items-center justify-center rounded-[14px] bg-[#131313] shadow-[inset_0_0_0_1px_rgb(255_255_255/.02),inset_0_0_0_1px_rgb(191_192_203/.1)]"
            >
              <AnimatedMonoIcon name={icon.name} width={64} height={64} />
            </div>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-x-1 gap-y-1 pl-1">
              <span className="mr-auto text-sm font-medium text-[#ededed]">
                {icon.label}
              </span>
              <div className="flex items-center gap-1">
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  aria-haspopup="dialog"
                  aria-label={`Use icon: ${icon.label}`}
                  className="relative z-10 cursor-pointer rounded-full px-2 text-xs pointer-coarse:min-h-11"
                  onClick={(event) =>
                    openItem(
                      { id: icon.name, name: icon.label },
                      event.currentTarget
                    )
                  }
                >
                  Use icon
                </Button>
                <a
                  href={icon.href}
                  download={`shipbits-${icon.name}.svg`}
                  aria-label={`Download ${icon.label} SVG`}
                  title={`Download ${icon.label} SVG`}
                  className="flex size-8 items-center justify-center rounded-full text-[#999] after:absolute after:inset-0 after:rounded-3xl hover:text-white focus-visible:text-white focus-visible:outline-2 focus-visible:outline-white pointer-coarse:size-11"
                >
                  <Download size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          </li>
        ))}
      </ul>
      {dialog}
    </section>
  )
}

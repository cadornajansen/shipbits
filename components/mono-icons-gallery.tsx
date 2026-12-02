"use client"

import type { ReactElement } from "react"
import { useRegistryItemDialog } from "@/components/registry-item-dialog"
import { AnimatedMonoIcon } from "@/components/ui/animated-mono-icon"
import { monoIcons } from "@/lib/mono-icons"

export function MonoIconsGallery(): ReactElement {
  const { openItem, dialog } = useRegistryItemDialog("icon")
  return (
    <section aria-label="Mono icons">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#969696]">
        <span>{monoIcons.length} icons · 24 × 24 · SVG</span>
        <span>Select an icon for code, installation, or SVG download</span>
      </div>
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 min-[68.75rem]:grid-cols-4">
        {monoIcons.map((icon) => (
          <li key={icon.name} id={`icon-${icon.name}`}>
            <button
              type="button"
              data-mono-icon-trigger
              aria-haspopup="dialog"
              aria-label={`Use icon: ${icon.label}`}
              className="block h-full w-full cursor-pointer rounded-3xl bg-[#181818] p-3 text-left shadow-(--site-ring) hover:bg-[#1c1c1c] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
              onClick={(event) =>
                openItem(
                  { id: icon.name, name: icon.label, svgHref: icon.href },
                  event.currentTarget
                )
              }
            >
              <span
                data-mono-icon-preview
                className="flex aspect-[1.25] items-center justify-center rounded-[14px] bg-[#131313] shadow-[inset_0_0_0_1px_rgb(255_255_255/.02),inset_0_0_0_1px_rgb(191_192_203/.1)]"
              >
                <AnimatedMonoIcon name={icon.name} width={64} height={64} />
              </span>
              <span className="mt-3 block px-1 pb-1 text-sm font-medium text-[#ededed]">
                {icon.label}
              </span>
            </button>
          </li>
        ))}
      </ul>
      {dialog}
    </section>
  )
}

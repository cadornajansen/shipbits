"use client"

import { Tabs } from "@base-ui/react/tabs"
import type { ReactElement } from "react"

// Match the sliding detail tabs from Libraries.dev (MIT).
export function EffectTabsList({
  label = "Effect view",
}: {
  label?: string
}): ReactElement {
  return (
    <Tabs.List
      aria-label={label}
      activateOnFocus
      className="relative inline-flex h-9 w-fit items-center gap-[3px] overflow-hidden rounded-[48px] p-[3px]"
    >
      <Tabs.Indicator
        renderBeforeHydration
        aria-hidden="true"
        className="pointer-events-none absolute top-[3px] left-0 h-[30px] w-(--active-tab-width) [transform:translateX(var(--active-tab-left))] rounded-[36px] bg-white/[.12] [box-shadow:0_1px_1px_#0000001f,inset_0_1px_0_#ffffff0f] transition-[transform,width] duration-[250ms] ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none"
      />
      {(["Preview", "Install"] as const).map((label) => (
        <Tabs.Tab
          key={label}
          value={label.toLowerCase()}
          className="relative z-10 h-[30px] cursor-pointer rounded-[36px] px-3 text-[13px] font-medium text-[#979797] transition-colors duration-[250ms] ease-[cubic-bezier(.22,1,.36,1)] [-webkit-tap-highlight-color:transparent] hover:text-[#fbfbfb] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#979797] aria-selected:text-[#fbfbfb] motion-reduce:transition-none"
        >
          {label}
        </Tabs.Tab>
      ))}
    </Tabs.List>
  )
}

"use client"

import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { useState, type ReactElement } from "react"
import { GlassPreview } from "@/components/catalog/glass-preview"
import { Distressed } from "@/registry/effects/distressed/distressed"
import { MaterialSurface } from "@/registry/effects/shared/material-surface"
import { AiOrb } from "@/registry/components/thinking-orbs/ai-orb"
import type { CatalogEntry } from "@/registry/catalog/catalog"

type EditorEntry = Pick<CatalogEntry, "id" | "title" | "href">

function EditorCard({ entry }: { entry: EditorEntry }): ReactElement {
  const [active, setActive] = useState(false)
  const { id } = entry
  return (
    <Link
      href={entry.href}
      onFocus={() => setActive(true)}
      onBlur={() => setActive(false)}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      className="group relative flex min-h-56 min-w-0 flex-col overflow-hidden rounded-3xl bg-[#191919] px-5 pt-5 pb-4 text-[#b8b8b8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:min-h-72"
    >
      <div
        aria-hidden="true"
        inert
        className="pointer-events-none relative flex min-h-40 flex-1 items-center justify-center"
      >
        {id === "glass" && <GlassPreview />}
        {id === "distressed" && (
          <Distressed shape="text" text="SHIPBITS" className="w-2/3 max-w-60" />
        )}
        {id === "titanium" && (
          <MaterialSurface
            material={id}
            thumbnail
            shape="circle"
            paused={!active}
            className="size-32 rounded-full [&:not([data-renderer=webgl])]:bg-[linear-gradient(145deg,#585956,#a5a59e_40%,#dcdbd4_48%,#5a5b57_78%)]"
          />
        )}
        {id === "thinking-orbs" && (
          <AiOrb decorative state="thinking" paused={!active} />
        )}
      </div>
      <span className="mt-3 flex items-center justify-between gap-2 text-sm font-medium group-hover:text-white group-focus-visible:text-white">
        {entry.title}
        <ArrowUpRight aria-hidden="true" size={14} className="text-[#888]" />
      </span>
    </Link>
  )
}

export function EditorGallery({
  entries,
}: {
  entries: readonly EditorEntry[]
}): ReactElement {
  return (
    <div className="grid grid-cols-1 gap-3 min-[1480px]:grid-cols-3 sm:grid-cols-2">
      {entries.map((entry) => (
        <EditorCard key={entry.id} entry={entry} />
      ))}
    </div>
  )
}

"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState, type ReactElement } from "react"
import { ListFilter, Search } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import type { BrowseSection, SidebarGroup } from "@/lib/browse-navigation"
import { cn } from "@/lib/utils"

function SectionLinks({
  section,
  groups,
  onNavigate,
}: {
  section: BrowseSection
  groups: SidebarGroup[]
  onNavigate?: () => void
}): ReactElement {
  const pathname = usePathname()
  const [query, setQuery] = useState("")
  const input = useRef<HTMLInputElement>(null)
  const searchable = section === "icons" || section === "docs"
  const term = query.trim().toLowerCase()
  const filtered = groups
    .map((group) => ({
      ...group,
      links: group.title.toLowerCase().includes(term)
        ? group.links
        : group.links.filter((link) => link.title.toLowerCase().includes(term)),
    }))
    .filter((group) => group.links.length)
  useEffect(() => {
    if (!searchable) return
    function focusSearch(event: KeyboardEvent): void {
      if (
        event.key !== "/" ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        event.defaultPrevented
      )
        return
      if (
        (event.target instanceof HTMLElement &&
          (event.target.isContentEditable ||
            event.target.closest("input,textarea,select,[role=dialog]"))) ||
        document.querySelector('[aria-modal="true"]')
      )
        return
      if (!input.current?.getClientRects().length) return
      event.preventDefault()
      input.current.focus()
    }
    window.addEventListener("keydown", focusSearch)
    return () => window.removeEventListener("keydown", focusSearch)
  }, [searchable])
  return (
    <>
      {searchable && (
        <label className="mb-5 flex h-9 shrink-0 items-center gap-2 rounded-lg border border-white/10 bg-white/[.035] px-2.5 text-[#979797] focus-within:border-white/35">
          <Search size={14} aria-hidden="true" />
          <input
            ref={input}
            type="search"
            aria-label={`Search ${section} navigation`}
            placeholder={`Search ${section}`}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="min-w-0 flex-1 bg-transparent text-[13px] text-white outline-none placeholder:text-[#999]"
          />
          <kbd
            aria-hidden="true"
            className="hidden rounded border border-white/10 px-1 font-mono text-[10px] lg:inline"
          >
            /
          </kbd>
        </label>
      )}
      <nav
        aria-label={`${section} navigation`}
        className="min-h-0 [scrollbar-width:thin] overflow-y-auto overscroll-contain pr-1 pb-5"
      >
        {filtered.map((group) => (
          <div key={group.title} className="mb-7 last:mb-0">
            <h2 className="mb-2 px-2.5 text-xs text-[#929292]">
              {group.title}
            </h2>
            {group.links.map((link) => {
              const active = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={onNavigate}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex min-h-8 items-center justify-between gap-2 rounded-xl px-2.5 text-[13px] leading-4 text-[#aaa] transition-colors hover:bg-white/[.04] hover:text-white focus-visible:outline-2 focus-visible:-outline-offset-2 motion-reduce:transition-none",
                    link.icon && "min-h-10",
                    active && "bg-[#242424] font-medium text-white hover:bg-[#292929]"
                  )}
                >
                  <span className="flex items-center gap-2">
                    {link.icon}
                    {link.title}
                  </span>
                  {link.detail && (
                    <span className="font-mono text-[10px] text-[#999]">
                      {link.detail}
                    </span>
                  )}
                </Link>
              )
            })}
          </div>
        ))}
        {!filtered.length && (
          <p role="status" className="px-2.5 text-xs text-[#aaa]">
            No matching pages
          </p>
        )}
      </nav>
    </>
  )
}

export function CollectionSidebarClient({
  section,
  groups,
}: {
  section: BrowseSection
  groups: SidebarGroup[]
}): ReactElement {
  const [open, setOpen] = useState(false)
  return (
    <>
      <aside className="sticky top-6 hidden max-h-[calc(100dvh-3rem)] min-w-0 flex-col self-start lg:flex">
        <SectionLinks section={section} groups={groups} />
      </aside>
      <div className="lg:hidden">
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger className="inline-flex h-9 items-center gap-2 rounded-lg bg-white/[.065] px-3 text-[13px] text-[#ddd] hover:bg-white/10 focus-visible:outline-2">
            <ListFilter size={15} aria-hidden="true" />
            Browse {section}
          </DialogTrigger>
          <DialogContent className="top-0 left-0 flex h-dvh max-h-dvh w-[min(320px,90vw)] max-w-none translate-x-0 translate-y-0 flex-col gap-0 rounded-none bg-[#171717] p-4 sm:max-w-none">
            <DialogTitle className="mb-5 capitalize">{section}</DialogTitle>
            <SectionLinks
              section={section}
              groups={groups}
              onNavigate={() => setOpen(false)}
            />
          </DialogContent>
        </Dialog>
      </div>
    </>
  )
}

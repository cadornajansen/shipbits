"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useId, useRef, useState, type ReactElement } from "react"
import { ChevronRight } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import { CatalogIcon } from "@/components/catalog-icon"
import type {
  CatalogEntry,
  CatalogGroupId,
  CatalogId,
  MaterialId,
} from "@/lib/catalog"
import { cn } from "@/lib/utils"

export type NavigationEntry = Pick<
  CatalogEntry,
  "id" | "group" | "title" | "href" | "preview" | "studio"
>

export function CollectionSidebarClient({
  catalog,
  catalogGroups,
  gettingStarted,
  activeEffect,
  activeComponent,
}: {
  catalog: readonly NavigationEntry[]
  catalogGroups: readonly { id: CatalogGroupId; title: string }[]
  gettingStarted: readonly { href: string; title: string }[]
  activeEffect?: MaterialId
  activeComponent?: CatalogId
}): ReactElement {
  const pathname = usePathname()
  const strip = useRef<HTMLElement>(null)
  const highlightId = useId()
  const reducedMotion = useReducedMotion()
  const [expandedGroups, setExpandedGroups] = useState<
    Partial<Record<CatalogGroupId, boolean>>
  >({})

  function isActive(entry: NavigationEntry): boolean {
    return (
      entry.id === activeEffect ||
      entry.id === activeComponent ||
      entry.href === pathname ||
      entry.studio === pathname
    )
  }
  useEffect(() => {
    const element = strip.current
    if (!element) return
    function updateFade(): void {
      if (!element) return
      element.style.setProperty(
        "--fade-start",
        element.scrollLeft > 2 ? "20px" : "0px"
      )
      element.style.setProperty(
        "--fade-end",
        element.scrollLeft + element.clientWidth < element.scrollWidth - 2
          ? "20px"
          : "0px"
      )
    }
    function centerActive(): void {
      if (!element) return
      const active = element.querySelector<HTMLElement>('[aria-current="page"]')
      if (window.innerWidth > 900) {
        const row = active?.getBoundingClientRect()
        const viewport = element.getBoundingClientRect()
        if (row && row.bottom > viewport.bottom) {
          element.scrollTop += row.bottom - viewport.bottom + 8
        } else if (row && row.top < viewport.top) {
          element.scrollTop -= viewport.top - row.top + 8
        }
        return
      }
      if (active)
        element.scrollLeft =
          active.offsetLeft -
          element.offsetLeft -
          (element.clientWidth - active.offsetWidth) / 2
      updateFade()
    }
    centerActive()
    element.addEventListener("scroll", updateFade, { passive: true })
    window.addEventListener("resize", centerActive)
    return () => {
      element.removeEventListener("scroll", updateFade)
      window.removeEventListener("resize", centerActive)
    }
  }, [pathname, activeEffect, activeComponent])
  return (
    <motion.nav
      ref={strip}
      layoutScroll
      aria-label="Collection"
      className="sticky top-[84px] flex max-h-[calc(100dvh-108px)] min-w-0 [scrollbar-width:none] flex-col gap-4 overflow-y-auto pb-2 max-[900px]:relative max-[900px]:top-auto max-[900px]:max-h-none max-[900px]:flex-row max-[900px]:items-center max-[900px]:gap-1.5 max-[900px]:overflow-x-auto max-[900px]:[mask-image:linear-gradient(to_right,transparent,#000_var(--fade-start,0px),#000_calc(100%_-_var(--fade-end,0px)),transparent)] max-[900px]:pb-1 [&::-webkit-scrollbar]:hidden"
    >
      <div
        role="group"
        aria-labelledby="sidebar-getting-started"
        className="flex min-w-0 flex-col max-[900px]:hidden"
      >
        <h2
          id="sidebar-getting-started"
          className="px-3 py-[9px] text-[11px] leading-[14px] font-normal text-[#767676]"
        >
          Getting started
        </h2>
        <div className="flex min-w-0 flex-col gap-1">
          {gettingStarted.map((entry) => (
            <Link
              key={entry.href}
              href={entry.href}
              aria-current={pathname === entry.href ? "page" : undefined}
              className={cn(
                "flex h-8 w-full items-center rounded-xl px-3 text-[13px] leading-4 font-normal text-[#ededed] transition-colors duration-150 hover:bg-white/[.04] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#cacaca]/70 motion-reduce:transition-none",
                pathname === entry.href && "bg-white/[.08] text-[#f5f5f5]"
              )}
            >
              {entry.title}
            </Link>
          ))}
        </div>
      </div>
      <div
        role="group"
        aria-labelledby="sidebar-collection"
        className="flex min-w-0 flex-col gap-1 max-[900px]:flex-row max-[900px]:gap-1.5"
      >
        <h2
          id="sidebar-collection"
          className="px-3 pt-2 pb-1 text-[11px] leading-[14px] font-normal text-[#838383] max-[900px]:hidden"
        >
          Collection
        </h2>
        {catalogGroups.map((group) => {
          const entries = catalog.filter((entry) => entry.group === group.id)
          const expanded = expandedGroups[group.id] ?? entries.some(isActive)
          const contentId = `sidebar-${group.id}`
          return (
            <div
              key={group.id}
              className="flex min-w-0 flex-col max-[900px]:shrink-0 max-[900px]:flex-row"
            >
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={contentId}
                className="flex h-8 w-full cursor-pointer items-center justify-between gap-2 rounded-[10px] px-3 text-left text-[13px] leading-4 font-medium text-[#ededed] transition-colors duration-150 hover:bg-white/[.04] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#cacaca]/70 motion-reduce:transition-none max-[900px]:hidden"
                onClick={() =>
                  setExpandedGroups((current) => ({
                    ...current,
                    [group.id]: !expanded,
                  }))
                }
              >
                {group.title}
                <ChevronRight
                  size={14}
                  aria-hidden="true"
                  className={cn(
                    "shrink-0 text-[#767676] transition-transform duration-150 motion-reduce:transition-none",
                    expanded && "rotate-90"
                  )}
                />
              </button>
              <div
                id={contentId}
                className={cn(
                  "grid min-w-0 transition-[grid-template-rows,opacity,visibility] duration-200 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none max-[900px]:visible max-[900px]:flex max-[900px]:opacity-100",
                  expanded
                    ? "visible grid-rows-[1fr] opacity-100"
                    : "invisible grid-rows-[0fr] opacity-0"
                )}
              >
                <div className="flex min-h-0 flex-col gap-0.5 overflow-hidden max-[900px]:flex-row max-[900px]:gap-1.5 min-[901px]:before:block min-[901px]:before:shrink-0 min-[901px]:before:content-['']">
                  {entries.map((entry) => {
                    const active = isActive(entry)
                    return (
                      <Link
                        key={entry.id}
                        href={entry.href}
                        className={cn(
                          "group/link relative isolate flex h-9 w-full items-center gap-2 rounded-[10px] py-0 pr-3 pl-5 text-[13px] leading-4 font-medium whitespace-nowrap text-[#c2c2c2] transition-colors duration-150 hover:bg-white/5 hover:text-[#f5f5f5] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#cacaca]/70 active:bg-white/8 motion-reduce:transition-none max-[900px]:w-auto max-[900px]:shrink-0 max-[900px]:rounded-full max-[900px]:bg-white/[.07] max-[900px]:px-3.5",
                          group.id === "components" && "min-[901px]:h-[30px]",
                          active &&
                            "text-[#f5f5f5] hover:bg-transparent max-[900px]:bg-white/[.16]"
                        )}
                        aria-current={active ? "page" : undefined}
                        title={entry.title}
                      >
                        {active && (
                          <motion.span
                            aria-hidden="true"
                            layoutId={reducedMotion ? undefined : highlightId}
                            transition={{
                              layout: {
                                duration: 0.22,
                                ease: [0.22, 1, 0.36, 1],
                              },
                            }}
                            className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] bg-white/[.085] shadow-[inset_0_0_0_1px_rgb(255_255_255/.08)] max-[900px]:hidden"
                          />
                        )}
                        {group.id !== "components" && (
                          <CatalogIcon
                            id={entry.preview}
                            className="size-6! rounded-md! max-[900px]:hidden"
                          />
                        )}
                        <span className="min-w-0 truncate max-[900px]:overflow-visible min-[901px]:motion-safe:transition-transform min-[901px]:motion-safe:duration-150 min-[901px]:motion-safe:group-hover/link:translate-x-0.5">
                          {entry.title}
                        </span>
                      </Link>
                    )
                  })}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </motion.nav>
  )
}

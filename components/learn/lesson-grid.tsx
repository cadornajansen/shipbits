"use client"

import { useState, type ReactElement } from "react"
import { Check, ListFilter, Search, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"
import { LessonCard } from "./lesson-card"
import { lessons } from "./lessons"

const filters = ["All", "Interface", "Animations", "Interactions"] as const
const sorts = ["Curated", "Name A–Z", "Name Z–A"] as const

export function LessonGrid({
  initialFilter,
}: {
  initialFilter?: string
}): ReactElement {
  const [filter, setFilter] = useState<(typeof filters)[number]>(
    filters.find((name) => name.toLowerCase() === initialFilter) ?? "All"
  )
  const [sort, setSort] = useState<(typeof sorts)[number]>("Curated")
  const [query, setQuery] = useState("")
  const [searching, setSearching] = useState(false)
  const visible = lessons.filter(
    ({ category, title, description, keywords }) =>
      (filter === "All" || category === filter) &&
      [category, title, description, keywords]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase())
  )
  if (sort !== "Curated")
    visible.sort(
      (a, b) => (sort === "Name A–Z" ? 1 : -1) * a.title.localeCompare(b.title)
    )

  function applyFilter(category: (typeof filters)[number]): void {
    setFilter(category)
    const url = new URL(window.location.href)
    if (category === "All") url.searchParams.delete("filter")
    else url.searchParams.set("filter", category.toLowerCase())
    window.history.replaceState(null, "", url)
  }

  function closeSearch(): void {
    setSearching(false)
    setQuery("")
    requestAnimationFrame(() =>
      document.getElementById("lesson-search")?.focus({ preventScroll: true })
    )
  }

  return (
    <>
      <div className="relative mb-6 flex min-w-0 items-center justify-between gap-[9px] max-[480px]:gap-1.5">
        <div
          role="group"
          aria-label="Filter lessons"
          className={cn(
            "-my-1 -ml-1 flex min-w-0 flex-1 [scrollbar-width:none] gap-[9px] overflow-x-auto py-1 pl-1 max-[480px]:gap-1.5 max-[400px]:justify-between",
            searching && "max-md:hidden"
          )}
        >
          {filters.map((category) => (
            <Button
              key={category}
              aria-pressed={category === filter}
              onClick={() => applyFilter(category)}
              className="max-[480px]:px-2 max-[480px]:text-xs"
            >
              {category}
            </Button>
          ))}
        </div>
        {searching ? (
          <div className="flex h-9 flex-1 items-center gap-2 rounded-full bg-[#1b1b1b] px-3 text-[#aaa] shadow-(--site-ring) focus-within:ring-1 focus-within:ring-white/40 md:max-w-52">
            <Search aria-hidden size={15} />
            <Input
              autoFocus
              aria-label="Search lessons"
              placeholder="Search lessons"
              className="min-w-0 flex-1 border-0 px-0 text-sm text-white focus-visible:ring-0 dark:bg-transparent"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Escape") closeSearch()
              }}
            />
            <Button
              variant="ghost"
              size="icon-xs"
              aria-label="Close search"
              onClick={closeSearch}
            >
              <X aria-hidden />
            </Button>
          </div>
        ) : (
          <Button
            id="lesson-search"
            className="max-[400px]:absolute max-[400px]:-top-[66px] max-[400px]:right-[42px]"
            size="icon"
            aria-label="Search lessons"
            onClick={() => setSearching(true)}
          >
            <Search aria-hidden />
          </Button>
        )}
        <DropdownMenu>
          <DropdownMenuTrigger
            render={<Button size="icon" />}
            className={
              !searching
                ? "max-[400px]:absolute max-[400px]:-top-[66px] max-[400px]:right-0"
                : undefined
            }
            aria-label="Sort lessons"
          >
            <ListFilter aria-hidden />
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            sideOffset={7}
            className="min-w-40 rounded-2xl bg-[#242424] p-1.5 motion-reduce:animate-none!"
          >
            {sorts.map((order) => (
              <DropdownMenuItem
                key={order}
                onClick={() => setSort(order)}
                className="h-10 justify-between rounded-[11px] px-3"
              >
                {order}
                {sort === order && <Check aria-hidden />}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      {visible.length ? (
        <div className="grid auto-rows-[16px] grid-cols-1 gap-x-3 sm:auto-rows-[clamp(16px,1.95vw,20px)] sm:grid-cols-2 lg:auto-rows-[clamp(16px,1.25vw,20px)] lg:grid-cols-3">
          {visible.map((lesson) => (
            <LessonCard key={lesson.id} lesson={lesson} />
          ))}
        </div>
      ) : (
        <div className="grid min-h-72 place-content-center gap-4 text-center text-sm text-[#aaa]">
          <p role="status">No lessons match your search.</p>
          <Button
            onClick={() => {
              applyFilter("All")
              closeSearch()
            }}
          >
            Show all lessons
          </Button>
        </div>
      )}
    </>
  )
}

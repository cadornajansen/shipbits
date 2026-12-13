"use client"

import {
  ArrowDownWideNarrow,
  Braces,
  Compass,
  Folder,
  Image,
  LayoutGrid,
  MessageCircle,
  PanelsTopLeft,
  Search,
  X,
  type LucideIcon,
} from "lucide-react"
import { useEffect, useRef, useState, type ReactElement } from "react"
import { useRegistryItemDialog } from "@/components/catalog/registry-item-dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { AnimatedMonoIcon } from "@/registry/icons/mono/animated-mono-icon"
import { monoIcons, type MonoIconName } from "@/registry/icons/mono/mono-icons"

const categories: {
  label: string
  Icon: LucideIcon
  names?: MonoIconName[]
}[] = [
  { label: "All icons", Icon: LayoutGrid },
  {
    label: "Interface",
    Icon: PanelsTopLeft,
    names: [
      "home",
      "user",
      "search",
      "settings",
      "calendar",
      "clock",
      "light",
      "touch",
      "layers",
    ],
  },
  {
    label: "Files",
    Icon: Folder,
    names: [
      "folder",
      "book",
      "bookmark",
      "tag",
      "clipboard",
      "archive",
      "trash",
    ],
  },
  {
    label: "Communication",
    Icon: MessageCircle,
    names: ["bell", "mail", "chat", "send", "megaphone"],
  },
  {
    label: "Media",
    Icon: Image,
    names: ["pen", "mic", "image", "motion-path", "headphones", "camera"],
  },
  {
    label: "Development",
    Icon: Braces,
    names: [
      "agents",
      "terminal",
      "git-branch",
      "database",
      "package",
      "plug",
      "key",
      "lock",
    ],
  },
  {
    label: "Everyday",
    Icon: Compass,
    names: ["work", "coffee", "location", "compass", "flag", "wallet"],
  },
]

const sortOptions = [
  { value: "curated", label: "Curated" },
  { value: "asc", label: "Name A–Z" },
  { value: "desc", label: "Name Z–A" },
]

function searchKey(value: string): string {
  return value.toLowerCase().replace(/[\s-]+/g, "")
}

function IconSearch({
  query,
  onChange,
}: {
  query: string
  onChange: (value: string) => void
}): ReactElement {
  const input = useRef<HTMLInputElement>(null)
  useEffect(() => {
    function shortcut(event: KeyboardEvent): void {
      if (
        event.key !== "/" ||
        event.defaultPrevented ||
        event.isComposing ||
        event.altKey ||
        event.metaKey ||
        event.ctrlKey ||
        (event.target instanceof HTMLElement &&
          (event.target.isContentEditable ||
            event.target.closest(
              'input, textarea, select, [role="menu"], [role="listbox"]'
            ))) ||
        document.querySelector(
          '[role="dialog"][data-open], [aria-modal="true"]'
        )
      )
        return
      event.preventDefault()
      input.current?.focus()
    }
    window.addEventListener("keydown", shortcut)
    return () => window.removeEventListener("keydown", shortcut)
  }, [])

  return (
    <div className="col-span-full flex h-10 min-w-0 items-center gap-2 rounded-full bg-[#242424] pl-3 text-[#999] shadow-(--site-ring) focus-within:ring-1 focus-within:ring-white/50">
      <Search aria-hidden className="size-4 shrink-0" />
      <Input
        ref={input}
        aria-keyshortcuts="/"
        aria-label="Search icons"
        placeholder="Search icons"
        value={query}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Escape") onChange("")
        }}
        className="min-w-0 border-0 bg-transparent px-0 text-white placeholder:text-[#aaa] focus-visible:ring-0 md:text-[13px] dark:bg-transparent"
      />
      {query ? (
        <Button
          aria-label="Clear search"
          variant="ghost"
          size="icon"
          className="size-9 rounded-full focus-visible:ring-inset"
          onClick={() => {
            onChange("")
            input.current?.focus()
          }}
        >
          <X aria-hidden />
        </Button>
      ) : (
        <kbd
          aria-hidden
          className="mr-2.5 hidden size-5 shrink-0 place-items-center rounded-md bg-white/[.05] text-xs text-[#aaa] md:grid"
        >
          /
        </kbd>
      )}
    </div>
  )
}

function IconFilterSelect({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: { value: string; label: string; count?: number }[]
  value: string
  onChange: (value: string) => void
}): ReactElement {
  return (
    <Select
      value={value}
      items={options}
      onValueChange={(next) => {
        if (next) onChange(next)
      }}
    >
      <SelectTrigger
        aria-label={label}
        className="group/select w-full gap-1.5 rounded-full border-0 px-2.5 text-[13px] font-medium text-[#bbb] shadow-none data-[size=default]:h-10 max-[360px]:text-xs md:gap-2.5 md:px-3 dark:bg-transparent dark:hover:bg-white/[.06]"
      >
        <ArrowDownWideNarrow aria-hidden className="hidden size-4 md:block" />
        <SelectValue />
      </SelectTrigger>
      <SelectContent
        align="end"
        sideOffset={6}
        alignItemWithTrigger={false}
        className="min-w-48 rounded-2xl bg-[#242424] text-white motion-reduce:animate-none!"
      >
        <SelectGroup className="grid gap-0.5 p-1.5">
          {options.map((option) => (
            <SelectItem
              key={option.value}
              value={option.value}
              className="h-10 rounded-[11px] pl-3 text-[13px] data-highlighted:bg-white/10"
            >
              {option.label}
              {option.count !== undefined && (
                <span className="ml-auto text-xs text-[#aaa] tabular-nums">
                  {option.count}
                </span>
              )}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}

export function MonoIconsGallery(): ReactElement {
  const { openItem, dialog } = useRegistryItemDialog("icon")
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState(categories[0].label)
  const [sort, setSort] = useState("curated")
  const term = searchKey(query)
  const results = monoIcons.filter(
    (icon) =>
      searchKey(icon.label).includes(term) ||
      searchKey(icon.name).includes(term)
  )
  const groups = categories.map(({ label, Icon, names }) => ({
    label,
    Icon,
    icons: names
      ? results.filter((icon) => names.includes(icon.name))
      : results,
  }))
  const selected = groups.find((group) => group.label === category) ?? groups[0]
  const visible = selected.icons
  if (sort !== "curated") {
    visible.sort(
      (a, b) => (sort === "asc" ? 1 : -1) * a.label.localeCompare(b.label, "en")
    )
  }

  return (
    <section
      aria-label="Mono icons"
      className="grid items-start gap-4 md:grid-cols-[220px_minmax(0,1fr)] md:gap-5"
    >
      <aside
        aria-label="Icon filters"
        className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-[24px] bg-[#181818] p-3 md:sticky md:top-5 md:grid-cols-1 md:gap-3"
      >
        <IconSearch query={query} onChange={setQuery} />
        <div className="md:hidden">
          <IconFilterSelect
            label="Category"
            options={groups.map(({ label, icons }) => ({
              value: label,
              label,
              count: icons.length,
            }))}
            value={category}
            onChange={setCategory}
          />
        </div>
        <div
          role="group"
          aria-label="Categories"
          className="hidden gap-0.5 md:grid"
        >
          {groups.map(({ label, Icon, icons }) => (
            <Button
              key={label}
              aria-pressed={label === category}
              onClick={() => setCategory(label)}
              className="h-10 w-full justify-start gap-2.5 bg-transparent px-3 text-[#aaa] shadow-none hover:text-white focus-visible:ring-inset"
            >
              <Icon aria-hidden className="size-4" />
              {label}
              <span className="ml-auto text-xs text-[#999] tabular-nums group-aria-pressed/button:text-[#ddd]">
                {icons.length}
              </span>
            </Button>
          ))}
        </div>
        <div className="md:border-t md:border-white/[.07] md:pt-2">
          <IconFilterSelect
            label="Sort icons"
            options={sortOptions}
            value={sort}
            onChange={setSort}
          />
        </div>
      </aside>
      <div className="min-w-0">
        <p className="sr-only" role="status">
          {visible.length} icons in {category}
        </p>
        {visible.length ? (
          <ul className="grid grid-cols-[repeat(auto-fill,minmax(92px,1fr))] gap-2.5 sm:grid-cols-[repeat(auto-fill,minmax(106px,1fr))]">
            {visible.map((icon) => (
              <li
                key={icon.name}
                id={`icon-${icon.name}`}
                className="min-w-0 scroll-mt-5 rounded-2xl target:ring-1 target:ring-blue-400/70"
              >
                <Button
                  type="button"
                  variant="ghost"
                  data-mono-icon-trigger
                  aria-haspopup="dialog"
                  aria-label={`Use icon: ${icon.label}`}
                  className="flex h-24 w-full cursor-pointer flex-col gap-2.5 rounded-2xl border-0 bg-[#181818] px-1 text-xs font-medium text-[#a4a4a4] hover:bg-[#202020] hover:text-white focus-visible:text-white focus-visible:ring-2 focus-visible:ring-white/70 motion-safe:transition-[background-color,color,scale] motion-safe:duration-150 motion-safe:active:scale-[.97] motion-reduce:transition-none dark:hover:bg-[#202020]"
                  onClick={(event) =>
                    openItem(
                      { id: icon.name, name: icon.label, svgHref: icon.href },
                      event.currentTarget
                    )
                  }
                >
                  <span
                    data-mono-icon-preview
                    className="flex size-8 items-center justify-center"
                  >
                    <AnimatedMonoIcon
                      name={icon.name}
                      width={32}
                      height={32}
                      className="size-8"
                    />
                  </span>
                  {icon.label}
                </Button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex min-h-72 flex-col items-center justify-center gap-4 text-sm text-[#aaa]">
            <p>No icons found</p>
            <Button
              onClick={() => {
                setQuery("")
                setCategory(categories[0].label)
              }}
            >
              Clear filters
            </Button>
          </div>
        )}
      </div>
      {dialog}
    </section>
  )
}

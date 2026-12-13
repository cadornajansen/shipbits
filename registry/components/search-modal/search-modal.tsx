"use client"

import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type ReactElement,
} from "react"
import {
  ArrowUpRight,
  CornerDownLeft,
  FileText,
  Folder,
  ImageIcon,
  Search,
} from "lucide-react"
import { motion } from "motion/react"
import { Button } from "../../../components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "../../../components/ui/dialog"
import { Input } from "../../../components/ui/input"
import { useVisibleMediaMotion } from "../../../lib/collection-media"

const kinds = {
  folder: { Icon: Folder, color: "#ffbf62" },
  document: { Icon: FileText, color: "#8abaff" },
  image: { Icon: ImageIcon, color: "#bf9cff" },
}

type SearchItem = { title: string; kind: keyof typeof kinds }

const files: SearchItem[] = [
  { title: "Design system", kind: "folder" },
  { title: "Launch checklist", kind: "document" },
  { title: "Brand assets", kind: "folder" },
  { title: "Design review", kind: "document" },
  { title: "Cover artwork", kind: "image" },
]

const shell =
  "overflow-hidden bg-[#252525] text-white shadow-[0_10px_32px_#0003,inset_0_0_0_1px_#ffffff0a,inset_0_1px_0_#ffffff10]"
const shortcut =
  "grid min-w-6 place-items-center rounded-[7px] bg-white/7 px-1.5 py-1 font-sans text-[11px] leading-4 text-white/60 ring-1 ring-inset ring-white/5"

function Results({
  matches,
  active,
  listId,
  searching,
  duration,
  highlight,
  select,
}: {
  matches: SearchItem[]
  active: number
  listId: string
  searching: boolean
  duration: number
  highlight: (index: number) => void
  select?: (item: SearchItem) => void
}): ReactElement {
  return (
    <div className="border-t border-white/[.07] px-2 pt-2.5 pb-2">
      <p
        aria-live="polite"
        className="mb-1.5 px-2.5 text-xs font-medium text-white/50"
      >
        {searching
          ? `${matches.length} result${matches.length === 1 ? "" : "s"}`
          : "Recent files"}
      </p>
      <div
        className="relative overflow-hidden motion-safe:transition-[height] motion-safe:ease-out"
        style={{
          height: `min(${matches.length ? Math.min(matches.length, 6) * 46 : 92}px, 50dvh)`,
          transitionDuration: duration + "s",
        }}
      >
        <div
          id={listId}
          role="listbox"
          aria-label="Files"
          className="h-full [scrollbar-width:thin] overflow-y-auto"
        >
          {matches.map((item, index) => {
            const { Icon, color } = kinds[item.kind]
            const current = index === active
            const row = (
              <>
                {current && (
                  <motion.span
                    layoutId={listId}
                    transition={{ duration, ease: "easeOut" }}
                    className="absolute inset-0 -z-10 rounded-xl bg-white/[.085]"
                  />
                )}
                <span
                  className="grid size-7 shrink-0 place-items-center rounded-lg"
                  style={{ color, backgroundColor: color + "1c" }}
                >
                  <Icon size={16} aria-hidden />
                </span>
                <span className="flex-1 truncate text-left">{item.title}</span>
                {current && (
                  <CornerDownLeft
                    size={15}
                    aria-hidden
                    className="text-white/55"
                  />
                )}
              </>
            )
            const className =
              "relative isolate flex h-[46px] w-full items-center justify-start gap-3 rounded-xl border-0 bg-transparent px-2.5 text-sm font-medium tracking-[-.02em] text-white/85 shadow-none hover:bg-transparent aria-selected:text-white"
            return select ? (
              <Button
                key={item.title}
                id={`${listId}-${index}`}
                type="button"
                role="option"
                aria-selected={current}
                tabIndex={-1}
                onPointerMove={() => highlight(index)}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => select(item)}
                className={className}
              >
                {row}
              </Button>
            ) : (
              <div key={item.title} className={className}>
                {row}
              </div>
            )
          })}
        </div>
        {!matches.length && (
          <div className="absolute inset-0 grid place-items-center text-sm text-white/60">
            Try another file name
          </div>
        )}
      </div>
    </div>
  )
}

export function SearchModal({
  width = 368,
  speed = 1,
  demo = false,
  items = files,
  onSelect,
}: {
  width?: number
  speed?: number
  demo?: boolean
  items?: readonly SearchItem[]
  onSelect?: (item: SearchItem) => void
}): ReactElement {
  const root = useRef<HTMLDivElement>(null)
  const container = useRef<HTMLElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const listId = useId()
  const [open, setOpen] = useState(false)
  const [origin, setOrigin] = useState("")
  const [query, setQuery] = useState("")
  const [selected, setSelected] = useState("")
  const [active, setActive] = useState(0)
  const [step, setStep] = useState(0)
  const playing = useVisibleMediaMotion(root)
  const rate = Math.min(2, Math.max(0.5, speed))
  const duration = playing ? 0.22 / rate : 0
  const preview = demo && playing ? step : 0
  const search = demo
    ? ["", "", "de", "design", "design"][preview]
    : query.trim().toLowerCase()
  const results = search
    ? items.filter((item) => item.title.toLowerCase().includes(search))
    : items.slice(0, demo ? 3 : 5)

  useEffect(() => {
    if (!demo || !playing) return
    const timer = window.setTimeout(
      () => setStep((step + 1) % 5),
      [1450, 950, 360, 880, 900][step] / rate
    )
    return () => window.clearTimeout(timer)
  }, [demo, playing, step, rate])

  useEffect(() => {
    if (demo || open) return
    const shortcut = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.isComposing) return
      if (
        !(
          (event.ctrlKey || event.metaKey) &&
          event.key.toLowerCase() === "k"
        ) &&
        event.key !== "/"
      )
        return
      if (
        event.target instanceof HTMLElement &&
        event.target.closest("input,textarea,[contenteditable=true]")
      )
        return
      const button = trigger.current
      if (!button || !button.getClientRects().length) return
      const rect = button.getBoundingClientRect()
      if (rect.bottom < 0 || rect.top > window.innerHeight) return
      event.preventDefault()
      button.click()
    }
    document.addEventListener("keydown", shortcut)
    return () => document.removeEventListener("keydown", shortcut)
  }, [demo, open])

  function toggle(next: boolean): void {
    const box = trigger.current?.getBoundingClientRect()
    if (box && next) {
      const x = box.x + box.width / 2 - window.innerWidth / 2
      const y = box.y + box.height / 2 - window.innerHeight / 2
      const ratio = box.width / Math.min(456, window.innerWidth - 32)
      // Popup transforms start on the trigger even when the preview has a sidebar.
      setOrigin(
        `translate(${x}px, calc(50% + ${y - 28 * ratio}px)) scale(${ratio})`
      )
      setQuery("")
      setActive(0)
    }
    setOpen(next)
  }

  function choose(item: SearchItem): void {
    setSelected(item.title)
    setOpen(false)
    onSelect?.(item)
  }

  const resultsProps = {
    matches: results,
    active: demo ? Math.min(preview === 4 ? 1 : 0, results.length - 1) : active,
    listId,
    searching: !!search,
    duration: duration * 0.7,
    highlight: setActive,
  }
  const searchBar = (
    <>
      <Search aria-hidden className="size-[19px] text-white/70" />
      <span className="flex-1 truncate text-left text-sm text-white/55">
        {selected || search || "Search files…"}
      </span>
      {selected ? (
        <ArrowUpRight aria-hidden />
      ) : (
        <kbd className={shortcut}>{preview ? "Esc" : "/"}</kbd>
      )}
    </>
  )

  return (
    <div ref={root} className="max-w-full" style={{ width }}>
      {demo ? (
        <motion.div
          aria-hidden
          className={shell}
          animate={{ borderRadius: preview ? 23 : 28 }}
          transition={{ duration }}
        >
          <div className="flex h-14 items-center gap-3 px-4">{searchBar}</div>
          <motion.div
            initial={false}
            animate={{ height: preview ? "auto" : 0, opacity: preview ? 1 : 0 }}
            transition={{ duration, ease: "easeOut" }}
          >
            <Results {...resultsProps} />
          </motion.div>
        </motion.div>
      ) : (
        <Dialog open={open} onOpenChange={toggle}>
          <DialogTrigger
            ref={(node) => {
              trigger.current = node
              container.current =
                node?.closest("dialog") ?? node?.ownerDocument.body ?? null
            }}
            render={<Button type="button" />}
            aria-label={
              selected ? `Search files, selected ${selected}` : "Search files"
            }
            aria-keyshortcuts="/ Control+K Meta+K"
            className={`${shell} h-14 w-full cursor-text justify-start gap-3 rounded-full px-4 hover:bg-[#2c2c2c] aria-expanded:opacity-0`}
          >
            {searchBar}
          </DialogTrigger>
          <DialogContent
            container={container}
            initialFocus={input}
            finalFocus={trigger}
            showCloseButton={false}
            className={`${shell} w-[min(456px,calc(100vw-32px))] origin-top gap-0 rounded-[23px] p-0 ring-0 [clip-path:inset(0_round_23px)] data-ending-style:[transform:var(--from-bar)] data-ending-style:opacity-0 data-ending-style:[clip-path:inset(0_0_calc(100%-56px)_round_28px)] data-starting-style:[transform:var(--from-bar)] data-starting-style:[clip-path:inset(0_0_calc(100%-56px)_round_28px)] motion-safe:transition-[transform,clip-path,opacity] motion-safe:ease-[cubic-bezier(.22,1,.36,1)] sm:max-w-none data-open:animate-none! data-closed:animate-none!`}
            style={
              {
                "--from-bar": origin,
                transitionDuration: duration + "s",
              } as CSSProperties
            }
          >
            <DialogTitle className="sr-only">Search files</DialogTitle>
            <div className="flex h-14 items-center gap-3 px-4">
              <Search
                aria-hidden
                className="size-[19px] shrink-0 text-white/70"
              />
              <Input
                ref={input}
                role="combobox"
                aria-label="File name"
                aria-expanded
                aria-autocomplete="list"
                aria-controls={listId}
                aria-activedescendant={
                  results[active] ? `${listId}-${active}` : undefined
                }
                value={query}
                autoComplete="off"
                placeholder="Search files…"
                onChange={(event) => {
                  setQuery(event.target.value)
                  setActive(0)
                }}
                onKeyDown={(event) => {
                  if (!results.length || event.nativeEvent.isComposing) return
                  if (event.key === "Enter") {
                    event.preventDefault()
                    if (results[active]) choose(results[active])
                  }
                  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                    event.preventDefault()
                    const delta = event.key === "ArrowDown" ? 1 : -1
                    const index =
                      (active + delta + results.length) % results.length
                    setActive(index)
                    document
                      .getElementById(`${listId}-${index}`)
                      ?.scrollIntoView({ block: "nearest" })
                  }
                }}
                className="flex-1 rounded-none border-0 bg-transparent p-0 text-white placeholder:text-white/55 focus-visible:ring-0 dark:bg-transparent"
              />
              <DialogClose
                render={<Button variant="ghost" size="sm" />}
                className={shortcut}
                aria-label="Close search"
              >
                Esc
              </DialogClose>
            </div>
            <Results {...resultsProps} select={choose} />
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}

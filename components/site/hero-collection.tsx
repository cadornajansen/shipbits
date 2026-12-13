"use client"

import {
  ArrowLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import Link from "next/link"
import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactElement,
  type RefObject,
} from "react"
import { DeferredFeaturedPreview } from "@/components/catalog/deferred-featured-preview"
import { Button } from "@/components/ui/button"
import { componentEntries, type CatalogId } from "@/registry/catalog/catalog"

type HeroCollectionProps = {
  title: string
  ids: readonly CatalogId[]
  onBack: () => void
  backRef: RefObject<HTMLButtonElement | null>
}

export function HeroCollection({
  title,
  ids,
  onBack,
  backRef,
}: HeroCollectionProps): ReactElement {
  const strip = useRef<HTMLUListElement>(null)
  const [hasPrevious, setHasPrevious] = useState(false)
  const [hasNext, setHasNext] = useState(false)

  function updateArrows(): void {
    const list = strip.current
    if (!list) return
    setHasPrevious(list.scrollLeft > 1)
    setHasNext(list.scrollWidth - list.clientWidth - list.scrollLeft > 1)
  }

  useEffect(() => {
    const list = strip.current
    if (!list) return
    const observer = new ResizeObserver(updateArrows)
    observer.observe(list)
    return () => observer.disconnect()
  }, [ids])

  function move(direction: number): void {
    const list = strip.current
    if (!list) return
    const [first, second] = list.querySelectorAll<HTMLLIElement>(":scope > li")
    if (!second) return
    const step = second.offsetLeft - first.offsetLeft
    list.scrollBy({ left: direction * step })
  }

  function handleKeys(event: KeyboardEvent<HTMLElement>): void {
    if (event.altKey || event.ctrlKey || event.metaKey) return
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return
    event.preventDefault()
    const direction = event.key === "ArrowLeft" ? -1 : 1
    if (event.target instanceof HTMLAnchorElement && strip.current) {
      const links = Array.from(
        strip.current.querySelectorAll<HTMLAnchorElement>(":scope > li > a")
      )
      links[links.indexOf(event.target) + direction]?.focus()
    } else {
      move(direction)
    }
  }

  return (
    <section
      aria-label={`${title} collection`}
      onKeyDown={handleKeys}
      className="flex size-full min-w-0 flex-col gap-3"
    >
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 px-1">
        <Button
          ref={backRef}
          onClick={onBack}
          className="h-10 justify-self-start px-3.5"
        >
          <ArrowLeft aria-hidden />
          Back
        </Button>
        <h2 className="font-heading text-lg font-medium tracking-tight">
          {title}
        </h2>
        {(hasPrevious || hasNext) && (
          <div className="flex gap-1.5 justify-self-end">
            <Button
              size="icon-lg"
              aria-label="Previous component"
              disabled={!hasPrevious}
              focusableWhenDisabled
              className="aria-disabled:opacity-40"
              onClick={() => move(-1)}
            >
              <ChevronLeft aria-hidden />
            </Button>
            <Button
              size="icon-lg"
              aria-label="Next component"
              disabled={!hasNext}
              focusableWhenDisabled
              className="aria-disabled:opacity-40"
              onClick={() => move(1)}
            >
              <ChevronRight aria-hidden />
            </Button>
          </div>
        )}
      </div>
      <ul
        ref={strip}
        onScroll={updateArrows}
        className="flex min-h-0 flex-1 snap-x snap-mandatory [scrollbar-width:none] gap-3 overflow-x-auto overscroll-x-contain motion-safe:scroll-smooth"
      >
        {ids.map((id) => {
          const entry = componentEntries.find((item) => item.id === id)
          if (!entry) return null
          return (
            <li
              key={id}
              className="group/tile relative isolate min-w-0 shrink-0 basis-full snap-start overflow-hidden rounded-[22px] bg-[#181818] sm:basis-[calc((100%-12px)/2)] lg:basis-[calc((100%-24px)/3)]"
            >
              <div
                inert
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 bottom-8 motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover/tile:scale-[1.025]"
              >
                <DeferredFeaturedPreview id={entry.preview} />
              </div>
              <Link
                href={entry.href}
                prefetch={false}
                className="absolute inset-0 flex items-end justify-center rounded-[inherit] pb-3 text-[13px] font-medium text-[#aaa] hover:text-white focus-visible:text-white focus-visible:outline-2 focus-visible:-outline-offset-2 motion-safe:transition-colors"
              >
                <span className="flex items-center gap-1">
                  {entry.title}
                  <ArrowUpRight aria-hidden className="size-3.5" />
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

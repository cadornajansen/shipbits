"use client"

import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { useLayoutEffect, useRef, useState, type ReactElement } from "react"
import { Button } from "@/components/ui/button"
import { BookBlueprint, BookCover, books } from "./book-cover"
import { HeroCollection } from "./hero-collection"

const ease = [0.22, 1, 0.36, 1] as const

export function HeroBookshelf(): ReactElement {
  const shelf = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    // The blueprint is already in the HTML. Reveal the interactive shelf immediately.
    if (shelf.current) shelf.current.dataset.ready = ""
  }, [])
  const reduced = useReducedMotion()
  const [current, setCurrent] = useState<number | null>(null)
  const [highlight, setHighlight] = useState<number | null>(null)
  const back = useRef<HTMLButtonElement>(null)
  const origin = useRef<HTMLButtonElement>(null)
  const collection = current === null ? null : books[current]

  useLayoutEffect(() => {
    if (current !== null) back.current?.focus({ preventScroll: true })
    else if (origin.current) {
      origin.current.focus({ preventScroll: true })
      origin.current = null
    }
  }, [current])

  return (
    <div
      className="relative h-[300px] w-full max-w-[920px]"
      onKeyDown={(event) => {
        if (event.key === "Escape" && collection) {
          event.preventDefault()
          setCurrent(null)
        }
      }}
    >
      <div
        role="group"
        aria-label="Component collections"
        inert={!!collection}
        className="absolute inset-0 flex items-end justify-center pb-7 max-[400px]:pb-11"
      >
        <motion.div
          aria-hidden
          initial={false}
          animate={{
            scaleX: collection && !reduced ? 0.8 : 1,
            opacity: collection ? 0 : 1,
          }}
          transition={{ duration: reduced ? 0 : collection ? 0.2 : 0.5, ease }}
          className="pointer-events-none absolute h-3.5 w-full max-w-[760px] translate-y-[8px] mask-[linear-gradient(90deg,transparent,black_18%,black_82%,transparent)]"
        >
          <div className="h-2.5 bg-linear-to-b from-[#28292c] to-[#48494e] [clip-path:polygon(4%_0,96%_0,100%_100%,0_100%)]" />
          <div className="absolute inset-x-0 bottom-0 h-1 bg-linear-to-b from-[#68696e] via-[#272729] to-[#141415] shadow-[0_6px_14px_#000]" />
          <div className="absolute inset-x-[19%] top-0 h-2 rounded-[50%] bg-black/90 blur-[3px]" />
        </motion.div>
        <div
          ref={shelf}
          className="group/books @container relative aspect-[400/226] w-full max-w-[400px]"
        >
          <BookBlueprint />
          <div className="absolute inset-0 opacity-0 transition-opacity duration-200 ease-out group-data-ready/books:opacity-100 motion-reduce:opacity-100 motion-reduce:transition-none">
            {books.map((book, index) => {
              const selected = current === index
              const raised = !collection && !reduced && highlight === index
              const leaning = book.title === "Travel"
              const neighbor = highlight === null ? 0 : index - highlight
              const nudge =
                Math.abs(neighbor) === 1 && !reduced ? neighbor * 4 : 0
              // The leaning spine moves in rotated coordinates. Offset its pull
              // so the cover still comes to rest at the center of the shelf.
              const lift = leaning ? "-29%" : "-10%"
              const pull = (leaning ? 170 : 138) - book.left - book.width / 2
              const opening = selected && !reduced
              const x = opening ? pull : nudge
              const turn = opening ? 12.55 : raised ? 4 : 0
              return (
                <Button
                  key={book.title}
                  type="button"
                  variant="ghost"
                  aria-label={book.title + " collection"}
                  className="absolute bottom-0 block origin-bottom-left rounded-[1.55cqw] border-0 bg-transparent p-0 shadow-none transition-opacity perspective-[850px] group-focus-within/books:animate-none hover:bg-transparent focus-visible:ring-0 active:translate-none! motion-safe:animate-[shelf-bind_260ms_ease-out_backwards] motion-reduce:transition-none dark:hover:bg-transparent"
                  style={{
                    animationDelay: 370 + index * 40 + "ms",
                    left: book.left / 4 + "%",
                    width: book.width / 4 + "%",
                    height: book.height / 4 + "cqw",
                    rotate: leaning ? "-12.55deg" : undefined,
                    zIndex: selected || raised ? 10 : 1,
                    opacity: collection ? 0 : 1,
                    transitionDuration: selected ? "180ms" : "210ms",
                    transitionDelay: selected ? "230ms" : "0ms",
                  }}
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") setHighlight(index)
                  }}
                  onPointerLeave={() => setHighlight(null)}
                  onFocus={(event) => {
                    if (event.currentTarget.matches(":focus-visible"))
                      setHighlight(index)
                  }}
                  onBlur={() => setHighlight(null)}
                  onClick={(event) => {
                    origin.current = event.currentTarget
                    setHighlight(null)
                    setCurrent(index)
                  }}
                >
                  <motion.span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 block rounded-[inherit] transition-[scale] duration-100 transform-3d group-focus-visible/button:ring-2 group-focus-visible/button:ring-sky-300 motion-safe:group-active/button:scale-[.97] motion-reduce:transition-none"
                    initial={false}
                    animate={{
                      x: (x / book.width) * 100 + "%",
                      y: opening ? lift : raised ? "-7%" : "0%",
                      rotateZ: leaning ? turn : 0,
                      rotateY: opening ? -70 : leaning ? -9 : 0,
                      scale: raised ? 1.025 : 1,
                    }}
                    transition={{
                      duration: reduced ? 0 : selected ? 0.38 : 0.26,
                      ease,
                    }}
                  >
                    <BookCover index={index} open={opening} />
                  </motion.span>
                </Button>
              )
            })}
          </div>
        </div>
      </div>
      <div
        className="absolute inset-0 inert:pointer-events-none"
        inert={!collection}
      >
        <AnimatePresence>
          {collection && (
            <motion.div
              key={collection.title}
              className="absolute inset-0"
              initial={reduced ? false : { opacity: 0, scale: 0.96, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{
                opacity: 0,
                scale: reduced ? 1 : 0.97,
                transition: { duration: reduced ? 0 : 0.14 },
              }}
              transition={{
                duration: reduced ? 0 : 0.32,
                delay: reduced ? 0 : 0.24,
                ease,
              }}
            >
              <HeroCollection
                title={collection.title}
                ids={collection.ids}
                onBack={() => setCurrent(null)}
                backRef={back}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

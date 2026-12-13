"use client"

import { usePresence } from "motion/react"
import { useLayoutEffect, useRef, type ReactElement } from "react"
import { LibraryDetail } from "./library-detail"
import type { LibraryItem } from "./library-items"

function animateCard(
  dialog: HTMLDialogElement,
  tile: HTMLElement | null,
  opening: boolean
): Animation[] {
  const shell = dialog.querySelector<HTMLElement>("[data-library-shell]")
  if (
    !shell ||
    !tile ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return []

  const from = tile.getBoundingClientRect()
  const to = shell.getBoundingClientRect()
  // Measure both layers before the first transform changes their client rects.
  const source = tile
    .querySelector("[data-library-art]")
    ?.getBoundingClientRect()
  const art = shell.querySelector<HTMLElement>("[data-library-art]")
  const target = art?.getBoundingClientRect()
  const sx = from.width / to.width
  const sy = from.height / to.height
  const options: KeyframeAnimationOptions = {
    duration: opening ? 520 : 370,
    direction: opening ? "normal" : "reverse",
    easing: opening ? "cubic-bezier(.2,.8,.2,1)" : "cubic-bezier(.4,0,.2,1)",
    fill: "both",
  }
  const animations = [
    dialog.animate([{ opacity: 0 }, { opacity: 1, offset: 0.42 }], options),
    shell.animate(
      [
        {
          transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${sx}, ${sy})`,
        },
        { transform: "none" },
      ],
      options
    ),
  ]

  // Invert the shell's scale along the path. Interpolating only the endpoints
  // would stretch the artwork halfway through a wide-to-tall transition.
  if (
    source &&
    art &&
    target?.width &&
    target.height &&
    source.width &&
    source.height
  ) {
    const frames = Array.from({ length: 17 }, (_, i) => {
      const mix = (a: number, b: number) => a + (b - a) * (i / 16)
      const scaleX = mix(sx, 1)
      const scaleY = mix(sy, 1)
      const x =
        mix(source.left - from.left, target.left - to.left) / scaleX -
        (target.left - to.left)
      const y =
        mix(source.top - from.top, target.top - to.top) / scaleY -
        (target.top - to.top)
      const width = mix(source.width / target.width, 1) / scaleX
      const height = mix(source.height / target.height, 1) / scaleY
      return {
        transform: `translate(${x}px, ${y}px) scale(${width}, ${height})`,
      }
    })
    animations.push(art.animate(frames, options))
  }
  for (const part of dialog.querySelectorAll("[data-library-chrome]")) {
    animations.push(
      part.animate(
        [{ opacity: 0 }, { opacity: 0, offset: 0.45 }, { opacity: 1 }],
        options
      )
    )
  }
  return animations
}

export function LibraryOverlay({ item }: { item: LibraryItem }): ReactElement {
  const ref = useRef<HTMLDialogElement>(null)
  const [present, remove] = usePresence()

  useLayoutEffect(() => {
    const dialog = ref.current!
    const previous = document.title
    const overflow = document.documentElement.style.overflow
    document.title = `${item.title} — React component | Shipbits`
    document.documentElement.style.overflow = "hidden"
    dialog.showModal()
    return () => {
      document.title = previous
      document.documentElement.style.overflow = overflow
      dialog.close()
      document.getElementById(`card-${item.id}`)?.focus({ preventScroll: true })
    }
  }, [item])

  useLayoutEffect(() => {
    const dialog = ref.current!
    const animations = animateCard(
      dialog,
      document.getElementById(`card-${item.id}`),
      present
    )
    if (animations.length === 0) {
      if (present) return
      // Let AnimatePresence register the exit before reporting it complete.
      const frame = requestAnimationFrame(() => remove?.())
      return () => cancelAnimationFrame(frame)
    }
    animations[0].onfinish = () => {
      if (!present) remove?.()
      else animations.forEach((animation) => animation.cancel())
    }
    return () => animations.forEach((animation) => animation.cancel())
  }, [item, present, remove])

  return (
    <dialog
      ref={ref}
      aria-label={item.title}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-x-hidden overflow-y-auto overscroll-contain bg-[#0b0b0b] p-0 text-white backdrop:bg-transparent"
      onCancel={(event) => {
        event.preventDefault()
        if (present) history.back()
      }}
    >
      <LibraryDetail
        id={item.id}
        onClose={() => {
          if (present) history.back()
        }}
      />
    </dialog>
  )
}

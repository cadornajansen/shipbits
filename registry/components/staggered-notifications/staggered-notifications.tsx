"use client"

import { useEffect, useRef, useState, type ReactElement } from "react"
import { AnimatePresence, motion, useIsPresent } from "motion/react"
import { X } from "lucide-react"
import { Button } from "../../../components/ui/button"
import { useVisibleMediaMotion } from "../../../lib/collection-media"

const messages = [
  {
    name: "Lina",
    text: "haha look at this one",
    colors: ["#fe336c", "#ff986e", "#ffcf96"],
  },
  {
    name: "Bank",
    text: "Card payment of $24.00",
    colors: ["#6842ff", "#4333d6", "#cbbaff"],
  },
  {
    name: "Omar",
    text: "Sent you a file",
    colors: ["#ff6487", "#ffab86", "#ffe8d4"],
  },
  {
    name: "Maya",
    text: "See you by the lake!",
    colors: ["#11b897", "#329ce6", "#d7ffab"],
  },
  {
    name: "Calendar",
    text: "Design review in 10 minutes",
    colors: ["#fd632c", "#ffc341", "#ffedbb"],
  },
  {
    name: "Alex",
    text: "Added 6 photos to Lisbon",
    colors: ["#8654fd", "#3b83f6", "#f2bbff"],
  },
]
const times = ["now", "2m", "5m"]
const ease = [0.22, 1, 0.36, 1] as const

type Notice = (typeof messages)[number]
type Exit = { dismissed?: Notice; direction?: number }

function Notification({
  item,
  index,
  time,
  demo,
  intro,
  dismiss,
}: {
  item: Notice
  index: number
  time: number
  demo: boolean
  intro: boolean
  dismiss: (direction: number) => void
}): ReactElement {
  const present = useIsPresent()
  const [top, base, light] = item.colors
  const row =
    "group/notice flex h-14 w-full min-w-0 items-center gap-2.5 rounded-[18px] bg-[#252525] px-3 text-left text-[13px] font-normal text-white"
  const content = (
    <>
      <span
        aria-hidden
        className="size-8 shrink-0 rounded-full shadow-[inset_0_0_8px_#ffffff29]"
        style={{
          background: `radial-gradient(90% 85% at 24% 108%, ${light}, transparent 81%), radial-gradient(85% 90% at 88% 0%, ${top} 8%, transparent 90%), linear-gradient(125deg, ${light}, ${top} 45%, ${base} 78%)`,
        }}
      />
      <span className="flex min-w-0 flex-1 flex-col gap-1 leading-[17px]">
        <span className="flex items-center justify-between gap-2">
          <span className="truncate font-semibold">{item.name}</span>
          <span className="grid place-items-end text-xs text-[#949494]">
            <span className="col-start-1 row-start-1 group-hover/notice:opacity-0 group-focus-visible/notice:opacity-0 motion-safe:transition-opacity">
              {times[index]}
            </span>
            {!demo && (
              <X
                aria-hidden
                className="col-start-1 row-start-1 size-3.5 self-center text-white opacity-0 group-hover/notice:opacity-100 group-focus-visible/notice:opacity-100 motion-safe:transition-opacity"
              />
            )}
          </span>
        </span>
        <span className="truncate text-[#a1a1a1]">{item.text}</span>
      </span>
    </>
  )

  return (
    <motion.li
      inert={!present}
      className="absolute inset-x-0 top-0"
      initial={
        time
          ? {
              y: index === 0 ? -36 : 164,
              opacity: 0,
              scale: 0.91,
              filter: "blur(4px)",
            }
          : false
      }
      animate={{ y: index * 64, opacity: 1, scale: 1, filter: "blur(0px)" }}
      transition={{
        duration: 0.26 * time,
        ease,
        y: time
          ? { type: "spring", duration: 0.53 * time, bounce: 0.18 }
          : { duration: 0 },
      }}
      variants={{
        leave: ({ dismissed, direction = 1 }: Exit) => ({
          x: dismissed === item ? direction * 100 : 0,
          y: dismissed === item ? index * 64 : 169,
          opacity: 0,
          scale: 0.88,
          filter: "blur(4px)",
          transition: { duration: 0.23 * time, ease: [0.4, 0, 0.9, 0.5] },
        }),
      }}
      exit="leave"
    >
      {demo ? (
        <span className={row}>{content}</span>
      ) : (
        <motion.div
          className={
            intro
              ? "motion-safe:transition-[translate,opacity] motion-safe:duration-500 motion-safe:ease-[cubic-bezier(.19,1,.22,1)] motion-safe:starting:translate-y-5 motion-safe:starting:opacity-0"
              : undefined
          }
          style={intro ? { transitionDelay: `${index * 85}ms` } : undefined}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.84}
          dragMomentum={false}
          dragTransition={{ bounceStiffness: 520, bounceDamping: 34 }}
          onDragEnd={(_, { offset, velocity }) => {
            if (
              Math.abs(offset.x) > 64 ||
              (Math.abs(offset.x) > 12 && Math.abs(velocity.x) > 490)
            )
              dismiss(Math.sign(offset.x))
          }}
          whileTap={time ? { scale: 0.975 } : undefined}
        >
          <Button
            type="button"
            className={`${row} touch-pan-y shadow-none hover:bg-[#303030]`}
            aria-label={`Dismiss ${item.name}, ${item.text}`}
            onClick={(event) => {
              if (event.detail === 0) {
                const current = event.currentTarget.closest("li")
                const next =
                  current?.nextElementSibling ?? current?.previousElementSibling
                next?.querySelector("button")?.focus()
              }
              dismiss(1)
            }}
          >
            {content}
          </Button>
        </motion.div>
      )}
    </motion.li>
  )
}

export function StaggeredNotifications({
  width = 300,
  speed = 1,
  demo = false,
}: {
  width?: number
  speed?: number
  demo?: boolean
}): ReactElement {
  const root = useRef<HTMLUListElement>(null)
  const visible = useVisibleMediaMotion(root)
  const time = visible ? 1 / Math.max(0.5, Math.min(speed, 2)) : 0
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [feed, setFeed] = useState<{ queue: Notice[]; exit: Exit }>({
    queue: messages,
    exit: {},
  })

  useEffect(() => {
    if (!time || hovered || focused) return
    // Three arrivals in a short burst, then leave enough time to read them.
    let step = 0
    function arrive(): void {
      // The first three slots are visible. Both gestures and timed arrivals
      // refill from slot four and send the outgoing message to the back.
      setFeed(({ queue: [first, second, third, next, ...rest] }) => ({
        queue: [next, first, second, ...rest, third],
        exit: {},
      }))
      step = (step + 1) % 3
      timer = window.setTimeout(arrive, (step ? 280 : 3900) * time)
    }
    let timer = window.setTimeout(arrive, 3200 * time)
    return () => window.clearTimeout(timer)
  }, [time, hovered, focused])

  function dismiss(item: Notice, direction: number): void {
    setFeed(({ queue }) => ({
      queue: [...queue.filter((entry) => entry !== item), item],
      exit: { dismissed: item, direction },
    }))
  }

  return (
    <ul
      ref={root}
      aria-hidden={demo || undefined}
      aria-label="Notifications"
      style={{ width }}
      className="relative h-[184px] max-w-full list-none p-0"
      onPointerEnter={(event) => {
        if (!demo && event.pointerType !== "touch") setHovered(true)
      }}
      onPointerDown={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setFocused(false)
      }}
    >
      <AnimatePresence initial={false} custom={feed.exit}>
        {feed.queue.slice(0, 3).map((item, index) => (
          <Notification
            key={item.name}
            item={item}
            index={index}
            time={time}
            demo={demo}
            intro={feed.queue === messages}
            dismiss={(direction) => dismiss(item, direction)}
          />
        ))}
      </AnimatePresence>
    </ul>
  )
}

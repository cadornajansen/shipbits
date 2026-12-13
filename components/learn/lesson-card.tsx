"use client"

import { useEffect, useRef, useState, type ReactElement } from "react"
import { ArrowUpRight, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useVisibleMediaMotion } from "@/lib/collection-media"
import { cn } from "@/lib/utils"
import type { Lesson } from "./lessons"

const delays = [850, 1150, 1400]

function Preview({
  lesson,
  before = false,
  expanded = false,
  slow = false,
}: {
  lesson: Lesson
  before?: boolean
  expanded?: boolean
  slow?: boolean
}): ReactElement {
  const root = useRef<HTMLDivElement>(null)
  const playing = useVisibleMediaMotion(root)
  const [step, setStep] = useState(0)
  const [run, setRun] = useState(0)
  const { Demo } = lesson

  // One pass per preview. Manual input takes over until an explicit replay.
  useEffect(() => {
    if (!playing || step < 0 || step >= delays.length) return
    const timer = window.setTimeout(() => setStep(step + 1), delays[step])
    return () => window.clearTimeout(timer)
  }, [playing, step, run])

  return (
    <div
      className={cn(
        "relative flex items-center rounded-[26px] bg-[#181818] p-4",
        expanded ? "min-h-[394px]" : "flex-1"
      )}
    >
      <div
        className="flex w-full min-w-0 items-center justify-center"
        ref={root}
        onPointerDownCapture={() => setStep(-1)}
        onFocusCapture={() => setStep(-1)}
      >
        <Demo
          key={run}
          before={before}
          slow={slow}
          step={playing && step > 0 ? step : 0}
        />
      </div>
      <Button
        size="icon"
        aria-label={`Replay ${lesson.title}`}
        title="Replay example"
        onClick={() => {
          setRun((n) => n + 1)
          setStep(0)
        }}
        className="group/replay absolute right-3 bottom-3 bg-white/[.06] text-white/60 shadow-none hover:bg-white/10 hover:text-white"
      >
        <RotateCcw
          aria-hidden
          className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover/replay:-rotate-45"
        />
      </Button>
    </div>
  )
}

function Comparison({ lesson }: { lesson: Lesson }): ReactElement {
  const [before, setBefore] = useState(false)
  const [slow, setSlow] = useState(false)
  return (
    <>
      <div className="flex flex-col gap-2 px-2.5 pt-2 pr-10">
        <DialogTitle className="text-[22px] leading-tight tracking-tight text-white">
          {lesson.title}
        </DialogTitle>
        <DialogDescription className="text-sm leading-5 text-[#b5b5b5]">
          {lesson.tryIt}
        </DialogDescription>
      </div>
      <div
        role="group"
        aria-label="Compare examples"
        className="relative mx-auto grid grid-cols-2 rounded-full bg-[#292929] p-1"
      >
        <span
          aria-hidden
          className={cn(
            "absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-[#0b0b0b] motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-(--site-ease)",
            !before && "translate-x-full"
          )}
        />
        {["Before", "After"].map((label) => (
          <Button
            key={label}
            aria-pressed={before === (label === "Before")}
            onClick={() => setBefore(label === "Before")}
            className="relative h-8 bg-transparent px-5 text-[#aaa] shadow-none hover:bg-transparent hover:text-white aria-pressed:bg-transparent"
          >
            {label}
          </Button>
        ))}
      </div>
      <div className="relative">
        <Preview
          key={`${before}-${slow}`}
          lesson={lesson}
          before={before}
          slow={slow}
          expanded
        />
        {lesson.category === "Animations" && (
          <Button
            aria-pressed={slow}
            aria-label="Quarter speed"
            title="Quarter speed"
            onClick={() => setSlow(!slow)}
            className="absolute bottom-3 left-3 bg-white/[.06] px-3 text-white/75 shadow-none hover:bg-white/10 hover:text-white aria-pressed:bg-white aria-pressed:text-black motion-reduce:hidden"
          >
            ¼×
          </Button>
        )}
      </div>
      <div className="grid gap-3 px-2.5 pb-1 text-[14px] leading-[1.55] text-[#c6c6c6]">
        <p>{lesson.principle}</p>
        <p>{lesson.exception}</p>
        <a
          href={lesson.href}
          target="_blank"
          rel="noreferrer"
          className="inline-flex w-fit items-center gap-1 rounded-md text-xs font-medium text-[#aaa] hover:text-white focus-visible:outline-2"
        >
          {lesson.source} <ArrowUpRight size={14} aria-hidden />
        </a>
      </div>
    </>
  )
}

export function LessonCard({ lesson }: { lesson: Lesson }): ReactElement {
  return (
    <article
      aria-labelledby={lesson.id}
      style={{ gridRow: `span ${lesson.rows}` }}
      className="flex min-w-0 flex-col pb-8"
    >
      <Preview lesson={lesson} />
      <Dialog>
        <div className="relative px-2.5 pt-4">
          <h2 id={lesson.id}>
            <DialogTrigger
              render={<Button variant="ghost" />}
              className="group/lesson flex h-auto w-full justify-between rounded-lg border-0 p-0 text-left text-[17px] leading-6 font-semibold tracking-[-.035em] whitespace-normal text-white after:absolute after:inset-0 after:rounded-xl hover:bg-transparent focus-visible:ring-white/50 active:translate-none! dark:hover:bg-transparent"
            >
              {lesson.title}
              <ArrowUpRight
                aria-hidden
                className="text-[#999] group-hover/lesson:text-white motion-safe:transition-transform motion-safe:group-hover/lesson:translate-x-0.5 motion-safe:group-hover/lesson:-translate-y-0.5"
              />
            </DialogTrigger>
          </h2>
          <p className="mt-1 text-sm leading-[1.5] tracking-[-.01em] text-pretty text-[#a9a9a9]">
            {lesson.description}
          </p>
        </div>
        <DialogContent className="max-h-[calc(100dvh-24px)] max-w-[calc(100vw-16px)] gap-4 overflow-y-auto rounded-[30px] bg-[#101010] p-3 text-white ring-white/10 duration-200 motion-reduce:animate-none! sm:max-w-[510px] [&>button]:top-4 [&>button]:right-4 [&>button]:size-9 [&>button]:rounded-full [&>button]:bg-white/[.06]">
          <Comparison lesson={lesson} />
        </DialogContent>
      </Dialog>
    </article>
  )
}

"use client"

import { useEffect, useRef, useState, type ReactElement } from "react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../../components/ui/accordion"
import { useVisibleMediaMotion } from "../../../lib/collection-media"

const questions = [
  {
    question: "Can I try Pro for free?",
    answer: "Yes. You get 14 days to try every feature. No credit card needed.",
  },
  {
    question: "How do team seats work?",
    answer:
      "Only editors need paid seats. Guests can view and comment for free.",
  },
  {
    question: "Can I switch plans later?",
    answer:
      "Yes. Upgrades start immediately and downgrades take effect at renewal.",
  },
  {
    question: "What happens if I cancel?",
    answer:
      "Your projects stay in your workspace. You can still view and export them.",
  },
]

export function SmoothAccordion({
  items = questions,
  width = 348,
  speed = 1,
  demo = false,
}: {
  items?: readonly { question: string; answer: string }[]
  width?: number
  speed?: number
  demo?: boolean
}): ReactElement {
  const root = useRef<HTMLDivElement>(null)
  const playing = useVisibleMediaMotion(root)
  const [expanded, setExpanded] = useState<number[]>([0])
  const rate = Math.max(0.5, Math.min(2, speed))

  useEffect(() => {
    if (!demo || !playing || items.length < 2) return
    const timer = window.setInterval(() => {
      setExpanded(([current = -1]) => [(current + 1) % items.length])
    }, 2200 / rate)
    return () => window.clearInterval(timer)
  }, [demo, playing, items.length, rate])

  return (
    <div ref={root} inert={demo} style={{ width }} className="max-w-full">
      <Accordion
        value={expanded}
        onValueChange={setExpanded}
        className="gap-1.5 text-white"
      >
        {items.map(({ question, answer }, index) => (
          <AccordionItem
            key={question}
            value={index}
            className="rounded-[19px] bg-[#232323] shadow-[inset_0_1px_0_#ffffff09] not-last:border-0 hover:bg-[#282828] motion-safe:transition-colors data-open:bg-[#2b2b2b]"
          >
            <AccordionTrigger
              render={demo ? <span /> : undefined}
              nativeButton={!demo}
              showChevron={false}
              className="min-h-[52px] cursor-pointer items-center gap-3 rounded-[19px] py-2 pr-3 pl-4 tracking-[-.025em] text-white/85 hover:no-underline focus-visible:ring-2 focus-visible:ring-white/60 aria-expanded:text-white motion-reduce:transition-none"
            >
              {question}
              <span
                aria-hidden
                className="relative grid size-6 shrink-0 place-items-center rounded-full bg-white/7 text-white/60 group-aria-expanded/accordion-trigger:bg-white group-aria-expanded/accordion-trigger:text-black motion-safe:transition-colors"
              >
                <span className="absolute h-[1.5px] w-2.5 rounded-full bg-current" />
                <span className="absolute h-[1.5px] w-2.5 rotate-90 rounded-full bg-current group-aria-expanded/accordion-trigger:rotate-0 motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out" />
              </span>
            </AccordionTrigger>
            <AccordionContent
              style={{
                transitionDuration: playing ? `${260 / rate}ms` : "0ms",
              }}
              className="px-[17px] pb-4 text-[13px] leading-5 tracking-[-.012em] text-white/65"
            >
              {answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  )
}

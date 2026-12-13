"use client"

import { useEffect, useRef, useState, type ReactElement } from "react"
import { Check } from "lucide-react"
import { motion } from "motion/react"
import { Button } from "../../../components/ui/button"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../../../components/ui/tabs"
import { useVisibleMediaMotion } from "../../../lib/collection-media"

type Billing = "monthly" | "yearly"

export type PricingCardProps = {
  width?: number
  speed?: number
  demo?: boolean
  onUpgrade?: (billing: Billing) => void
}

const track = "relative flex h-11 w-full rounded-full bg-[#303030] p-1"
const cta =
  "mt-3.5 flex h-12 w-full items-center justify-center rounded-full bg-white text-[15px] font-semibold tracking-tight text-black shadow-none"
const ease = [0.22, 1, 0.36, 1] as const

function Price({
  yearly,
  time,
}: {
  yearly: boolean
  time: number
}): ReactElement {
  return (
    <div className="mt-2">
      <span className="sr-only" aria-live="polite">
        {yearly
          ? "$16 per month, billed $192 yearly"
          : "$20 per month, cancel anytime"}
      </span>
      <div aria-hidden className="flex h-12 items-end gap-1 font-semibold">
        <span className="self-start pt-1 text-[21px] leading-none">$</span>
        <span className="flex h-full overflow-hidden text-[44px] leading-[48px] tracking-tighter tabular-nums">
          {/* The reels stay mounted so a quick reversal continues from the current position. */}
          {["21", "09876"].map((digits, index) => (
            <motion.span
              key={digits}
              className="flex h-full flex-col"
              initial={false}
              animate={{ y: yearly ? `-${(digits.length - 1) * 100}%` : "0%" }}
              transition={{ duration: (0.36 + index * 0.14) * time, ease }}
            >
              {digits.split("").map((digit) => (
                <span key={digit}>{digit}</span>
              ))}
            </motion.span>
          ))}
        </span>
        <span className="mb-1.5 text-[15px] font-medium text-[#a1a1a1]">
          /mo
        </span>
      </div>
      <div
        aria-hidden
        className="mt-1 grid text-[13px] leading-[18px] text-[#a1a1a1]"
      >
        {["Billed monthly, cancel anytime", "Billed $192 yearly"].map(
          (text, i) => (
            <motion.span
              key={text}
              className="col-start-1 row-start-1"
              initial={false}
              animate={{
                opacity: Number(yearly) === i ? 1 : 0,
                y: (i - Number(yearly)) * 5,
              }}
              transition={{ duration: 0.22 * time, ease }}
            >
              {text}
            </motion.span>
          )
        )}
      </div>
    </div>
  )
}

function Feature({
  label,
  saving = false,
}: {
  label: string
  saving?: boolean
}): ReactElement {
  return (
    <span className="flex items-center gap-2.5 text-sm leading-5 text-[#d4d4d4]">
      <span
        className={
          saving
            ? "grid size-5 place-items-center rounded-full bg-[#32d17c] text-black"
            : "grid size-5 place-items-center rounded-full bg-[#393939] text-white"
        }
      >
        <Check aria-hidden className="size-2.5" strokeWidth={3} />
      </span>
      {label}
    </span>
  )
}

export function PricingCard({
  width = 300,
  speed = 1,
  demo = false,
  onUpgrade,
}: PricingCardProps): ReactElement {
  const root = useRef<HTMLDivElement>(null)
  const playing = useVisibleMediaMotion(root)
  const [billing, setBilling] = useState<Billing>("monthly")
  const [selected, setSelected] = useState(false)
  const yearly = billing === "yearly"
  const time = playing ? 1 / Math.max(0.5, Math.min(speed, 2)) : 0

  useEffect(() => {
    if (!demo || !time) return
    const interval = window.setInterval(() => {
      setBilling((period) => (period === "monthly" ? "yearly" : "monthly"))
    }, 2850 * time)
    return () => window.clearInterval(interval)
  }, [demo, time])

  useEffect(() => {
    if (!selected) return
    const timer = window.setTimeout(() => setSelected(false), 2200)
    return () => window.clearTimeout(timer)
  }, [selected])

  const glide = time
    ? ({ type: "spring", duration: 0.46 * time, bounce: 0.14 } as const)
    : { duration: 0 }
  const indicator = (
    <motion.span
      aria-hidden
      className="pointer-events-none absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-[#505050]"
      initial={false}
      animate={{ x: yearly ? "100%" : "0%" }}
      transition={glide}
    />
  )
  const labels = (["monthly", "yearly"] as const).map((period) =>
    demo ? (
      <span
        key={period}
        data-active={billing === period}
        className="relative grid flex-1 place-items-center text-sm font-medium text-[#a1a1a1] capitalize data-[active=true]:text-white motion-safe:transition-colors"
      >
        {period}
      </span>
    ) : (
      <TabsTrigger
        key={period}
        value={period}
        className="h-full rounded-full border-0 bg-transparent! text-sm text-[#a1a1a1] capitalize shadow-none! transition-colors hover:text-white focus-visible:ring-white/60 motion-reduce:transition-none data-active:text-white!"
      >
        {period}
      </TabsTrigger>
    )
  )
  const plan = (
    <>
      <div className="px-3 pt-3.5">
        <div className="flex h-6 items-center justify-between">
          <span className="text-[17px] font-semibold tracking-tight">Pro</span>
          <motion.span
            initial={false}
            aria-hidden={!yearly}
            className="rounded-full bg-[#32d17c]/15 px-2.5 py-1 text-xs font-medium text-[#39e58d]"
            animate={{
              opacity: yearly ? 1 : 0,
              scale: yearly ? 1 : 0.85,
              y: yearly ? 0 : 3,
            }}
            transition={{ ...glide, delay: yearly ? 0.055 * time : 0 }}
          >
            Save 20%
          </motion.span>
        </div>
        <Price yearly={yearly} time={time} />
        <ul className="mt-3">
          <li>
            <Feature label="Unlimited projects" />
          </li>
          <li className="mt-2.5">
            <Feature label="Team seats and roles" />
          </li>
          <motion.li
            initial={false}
            className="overflow-hidden"
            aria-hidden={!yearly}
            animate={{ height: yearly ? "auto" : 0 }}
            transition={glide}
          >
            <motion.div
              initial={false}
              className="pt-2.5"
              animate={{ y: yearly ? 0 : -6, opacity: yearly ? 1 : 0 }}
              transition={{
                duration: 0.24 * time,
                delay: yearly ? 0.095 * time : 0,
                ease,
              }}
            >
              <Feature label="Save $48 a year" saving />
            </motion.div>
          </motion.li>
        </ul>
      </div>
      {demo ? (
        <span className={cta}>Upgrade to Pro</span>
      ) : (
        <Button
          type="button"
          className={`${cta} hover:bg-[#efefef] focus-visible:ring-offset-2 focus-visible:ring-offset-[#252525] motion-safe:transition-[background-color,scale] motion-safe:active:scale-[0.98]`}
          onClick={() => (onUpgrade ? onUpgrade(billing) : setSelected(true))}
        >
          <span aria-live="polite">
            <motion.span
              key={String(selected)}
              className="flex items-center gap-1.5"
              initial={time ? { opacity: 0, y: 4 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24 * time, ease }}
            >
              {selected ? (
                <>
                  <Check aria-hidden />
                  {yearly ? "Yearly" : "Monthly"} plan selected
                </>
              ) : (
                "Upgrade to Pro"
              )}
            </motion.span>
          </span>
        </Button>
      )}
    </>
  )
  return (
    <div
      ref={root}
      aria-hidden={demo || undefined}
      style={{ width }}
      className="max-w-full rounded-[26px] bg-[#252525] p-2 text-white"
    >
      {demo ? (
        <>
          <div className={track}>
            {indicator}
            {labels}
          </div>
          {plan}
        </>
      ) : (
        <Tabs
          className="gap-0"
          value={billing}
          onValueChange={(value) => {
            if (value === "monthly" || value === "yearly") {
              setBilling(value)
              setSelected(false)
            }
          }}
        >
          <TabsList
            className={`${track} group-data-horizontal/tabs:h-11`}
            activateOnFocus
            aria-label="Billing period"
          >
            {indicator}
            {labels}
          </TabsList>
          <TabsContent value={billing} tabIndex={-1}>
            {plan}
          </TabsContent>
        </Tabs>
      )}
    </div>
  )
}

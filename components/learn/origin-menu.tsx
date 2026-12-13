"use client"

import { useRef, useState, type ReactElement } from "react"
import { ArrowUpDown, Check, Eye, PencilLine, Shield } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"

const roles = {
  Viewer: { Icon: Eye, color: "bg-sky-400/15 text-sky-300" },
  Editor: { Icon: PencilLine, color: "bg-violet-400/20 text-violet-300" },
  Admin: { Icon: Shield, color: "bg-amber-400/15 text-amber-300" },
}
type Role = keyof typeof roles
const options = (Object.keys(roles) as Role[]).map((value) => ({
  value,
  label: value,
}))
const panel =
  "rounded-[20px] bg-[#282828] text-white shadow-[inset_0_1px_0_#ffffff0a,0_10px_26px_-8px_#0009] ring-1 ring-white/[.07]"
const row =
  "h-11 rounded-[14px] pl-2.5 text-sm font-medium tracking-[-.015em] text-white/90"

function RoleLabel({ role }: { role: Role }): ReactElement {
  const { Icon, color } = roles[role]
  return (
    <span className="flex items-center gap-2.5">
      <span
        className={cn("grid size-7 place-items-center rounded-[9px]", color)}
      >
        <Icon aria-hidden className="size-4" />
      </span>
      {role}
    </span>
  )
}

export function OriginMenu({
  before,
  step,
  slow = false,
}: {
  before: boolean
  step: number
  slow?: boolean
}): ReactElement {
  const trigger = useRef<HTMLButtonElement>(null)
  const [role, setRole] = useState<Role>("Editor")
  const [above, setAbove] = useState(true)
  const [open, setOpen] = useState(false)
  const [holding, setHolding] = useState(false)
  const reduced = useReducedMotion()
  const preview = step > 0 || holding
  const flipLabel = above ? "Open menu below" : "Open menu above"

  return (
    <div
      className={cn(
        "flex w-[252px] max-w-full items-center gap-2.5 motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-(--site-ease)",
        above ? "translate-y-14" : "-translate-y-14"
      )}
    >
      <div className="relative min-w-0 flex-1">
        <Select
          items={options}
          modal={false}
          open={open}
          onOpenChange={setOpen}
          value={role}
          onValueChange={(value) => {
            if (value) setRole(value)
          }}
        >
          <SelectTrigger
            ref={trigger}
            aria-label="Project role"
            className={cn(
              panel,
              "group/select w-full rounded-[17px] border-0 pr-4 pl-4 font-medium tracking-[-.015em] hover:bg-[#313131] focus-visible:ring-2 focus-visible:ring-white/70 data-[size=default]:h-[52px] dark:bg-[#282828] dark:hover:bg-[#313131]",
              preview && "[&>svg]:rotate-180"
            )}
          >
            <SelectValue>
              <RoleLabel role={role} />
            </SelectValue>
          </SelectTrigger>
          <SelectContent
            alignItemWithTrigger={false}
            side={above ? "top" : "bottom"}
            sideOffset={8}
            className={cn(
              panel,
              "ease-(--site-ease) data-ending-style:scale-[.86] data-ending-style:opacity-0 data-starting-style:scale-[.8] data-starting-style:opacity-0 motion-safe:transition-[scale,opacity] motion-reduce:transition-none motion-reduce:duration-0! data-open:animate-none! data-closed:animate-none!",
              slow
                ? "duration-1000 data-ending-style:duration-600"
                : "duration-250 data-ending-style:duration-150",
              before ? "origin-top" : "origin-(--transform-origin)"
            )}
          >
            <SelectGroup className="grid gap-0.5 p-1.5">
              {options.map(({ value }) => (
                <SelectItem
                  key={value}
                  value={value}
                  className={cn(
                    row,
                    "focus:bg-white/10 data-highlighted:bg-white/10 [&>span:last-child]:right-3.5 [&>span:last-child]:motion-safe:animate-in [&>span:last-child]:motion-safe:zoom-in-75 [&>span:last-child]:motion-safe:fade-in"
                  )}
                >
                  <RoleLabel role={value} />
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>

        {/* Autoplay stays inline so scrolling past this lesson never takes focus. */}
        {preview && (
          <motion.div
            className={cn(
              panel,
              "absolute inset-x-0 grid gap-0.5 p-1.5",
              above ? "bottom-full mb-2" : "top-full mt-2",
              above && !before ? "origin-bottom" : "origin-top"
            )}
            initial={reduced ? false : { opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: slow ? 1 : 0.25, ease: [0.22, 1, 0.36, 1] }}
            onPointerDownCapture={() => setHolding(true)}
            onPointerLeave={(event) => {
              if (event.pointerType === "mouse") setHolding(false)
            }}
            onPointerCancel={() => setHolding(false)}
          >
            {options.map(({ value }) => (
              <Button
                key={value}
                type="button"
                variant="ghost"
                tabIndex={-1}
                aria-pressed={value === role}
                className={cn(
                  row,
                  "justify-between pr-3.5 transition-colors hover:bg-white/10 hover:text-white motion-reduce:transition-none",
                  (step === 2 ? "Admin" : role) === value && "bg-white/10"
                )}
                onClick={() => {
                  setRole(value)
                  setHolding(false)
                  trigger.current?.focus({ preventScroll: true })
                }}
              >
                <RoleLabel role={value} />
                {value === role && <Check aria-hidden />}
              </Button>
            ))}
          </motion.div>
        )}
      </div>
      <Button
        type="button"
        size="icon"
        aria-label={flipLabel}
        title={flipLabel}
        className="size-11 bg-[#282828] text-white/75 hover:bg-[#343434] hover:text-white motion-safe:active:scale-[.96]"
        onClick={() => {
          setAbove(!above)
          setOpen(true)
        }}
      >
        <ArrowUpDown
          aria-hidden
          className={cn(
            "motion-safe:transition-transform motion-safe:duration-300",
            !above && "rotate-180"
          )}
        />
      </Button>
    </div>
  )
}

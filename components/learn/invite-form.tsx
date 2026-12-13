"use client"

import {
  useId,
  useRef,
  useState,
  type FormEvent,
  type ReactElement,
} from "react"
import {
  ArrowRight,
  Check,
  CircleAlert,
  Mail,
  UserRoundPlus,
} from "lucide-react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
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
import { cn } from "@/lib/utils"

const roles = ["Viewer", "Editor", "Admin"].map((value) => ({
  value,
  label: value,
}))
const sample = "mila@studio"

export function InviteForm({
  before,
  step,
}: {
  before: boolean
  step: number
}): ReactElement {
  const [address, setAddress] = useState(sample)
  const [role, setRole] = useState("Editor")
  const [attempt, setAttempt] = useState(0)
  const [done, setDone] = useState(false)
  const input = useRef<HTMLInputElement>(null)
  const errorId = useId()
  const reduced = useReducedMotion()
  const invalid = attempt > 0 || step >= 2
  const inline = invalid && !before
  const duration = reduced ? 0 : 0.18
  const email = address.trim()
  const hint = !email
    ? "Enter your teammate’s email."
    : !email.includes("@")
      ? "Include an @ and a domain."
      : email === sample
        ? "Missing domain ending."
        : "Use a full address like mila@studio.co."

  function submit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault()
    if (done) {
      setDone(false)
      setAddress(sample)
      requestAnimationFrame(() => input.current?.focus({ preventScroll: true }))
    } else if (!input.current?.validity.valid) {
      setAttempt((n) => n + 1)
      input.current?.focus({ preventScroll: true })
    } else {
      setDone(true)
    }
  }

  return (
    <form
      aria-label="Practice invitation"
      className="relative flex w-full max-w-[316px] flex-col gap-3 rounded-[26px] bg-[#252525] p-3.5 text-white shadow-[0_8px_24px_#0002,inset_0_1px_0_#ffffff0d]"
      noValidate
      onSubmit={submit}
      onPointerDownCapture={() => {
        if (step >= 2) setAttempt(1)
      }}
      onFocusCapture={() => {
        if (step >= 2) setAttempt(1)
      }}
    >
      <div className="flex items-center gap-3 px-1 py-1.5">
        <span
          className={cn(
            "grid size-9 shrink-0 place-items-center rounded-full motion-safe:transition-colors",
            done ? "bg-emerald-300 text-emerald-950" : "bg-white/10"
          )}
        >
          <motion.span
            key={String(done)}
            initial={done && !reduced ? { scale: 0.75, rotate: -18 } : false}
            animate={{ scale: 1, rotate: 0 }}
            transition={
              reduced
                ? { duration: 0 }
                : { type: "spring", stiffness: 400, damping: 19 }
            }
          >
            {done ? (
              <Check size={18} aria-hidden />
            ) : (
              <UserRoundPlus size={17} aria-hidden />
            )}
          </motion.span>
        </span>
        <span
          className="text-[17px] font-semibold tracking-[-.035em]"
          role="status"
        >
          {done ? "Invite ready" : "Invite a teammate"}
        </span>
      </div>
      <div data-invalid={inline || undefined}>
        <motion.div
          className="relative"
          initial={false}
          animate={inline && !reduced ? { x: [0, -4, 4, -2, 1, 0] } : { x: 0 }}
          transition={{ duration: reduced ? 0 : 0.27, ease: "easeOut" }}
        >
          <span
            className={cn(
              "pointer-events-none absolute inset-y-0 left-3.5 grid place-items-center",
              inline ? "text-[#ff9789]" : "text-white/55"
            )}
          >
            {inline ? (
              <CircleAlert size={16} aria-hidden />
            ) : (
              <Mail size={16} aria-hidden />
            )}
          </span>
          <Input
            ref={input}
            type="email"
            autoComplete="off"
            spellCheck={false}
            required
            pattern=".+@.+\..+"
            aria-label="Email address"
            placeholder="Email address"
            aria-invalid={invalid}
            aria-describedby={inline ? errorId : undefined}
            disabled={done}
            value={address}
            onChange={(event) => {
              setAddress(event.currentTarget.value)
              if (event.currentTarget.validity.valid) setAttempt(0)
            }}
            className="h-11 rounded-[14px] border-white/5 pr-3 pl-10 text-white focus-visible:border-white/35 focus-visible:ring-2 focus-visible:ring-white/10 disabled:opacity-80 aria-invalid:ring-0 dark:bg-[#1b1b1b] dark:disabled:bg-[#1b1b1b] dark:aria-invalid:border-[#ff9789]"
          />
        </motion.div>
        <AnimatePresence initial={false}>
          {inline && (
            <motion.div
              key="hint"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration, ease: "easeOut" }}
              className="overflow-hidden"
            >
              <div className="flex items-center justify-between gap-1 px-1 pt-1.5 text-xs text-[#ffa094]">
                <p id={errorId} role={attempt ? "alert" : undefined}>
                  {hint}
                </p>
                {email === sample && (
                  <Button
                    type="button"
                    aria-label="Add .co to email address"
                    className="h-7 rounded-full bg-[#ffa094]/10 px-2.5 text-xs text-[#ffb0a4] shadow-none hover:bg-[#ffa094]/20 motion-safe:active:scale-[.97]"
                    onClick={() => {
                      setAddress(sample + ".co")
                      setAttempt(0)
                      input.current?.focus({ preventScroll: true })
                    }}
                  >
                    Add .co
                  </Button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        {before && (attempt > 0 || step === 2) && (
          <motion.div
            key={attempt}
            role={attempt ? "alert" : undefined}
            className="pointer-events-none absolute inset-x-0 -top-10 mx-auto flex w-fit items-center gap-2 rounded-full bg-[#393939] px-4 py-2 text-xs text-white shadow-lg"
            initial={reduced ? false : { opacity: 0, y: 4 }}
            animate={
              reduced
                ? { opacity: 1 }
                : { opacity: [0, 1, 1, 0], y: [4, 0, 0, -3] }
            }
            transition={{
              duration: reduced ? 0 : 1.6,
              times: [0, 0.1, 0.9, 1],
            }}
          >
            <CircleAlert aria-hidden size={14} className="text-[#ffa094]" />
            Invalid email
          </motion.div>
        )}
      </div>
      <div className="flex items-center justify-between pl-1 text-sm font-medium">
        Access
        <Select
          items={roles}
          value={role}
          onValueChange={(value) => {
            if (value) setRole(value)
          }}
          disabled={done}
        >
          <SelectTrigger
            aria-label="Access level"
            className="w-27 rounded-xl border-0 px-3 text-[13px] focus-visible:ring-white/50 data-[size=default]:h-9 dark:bg-white/[.065] dark:hover:bg-white/10"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent
            align="end"
            sideOffset={6}
            alignItemWithTrigger={false}
            className="rounded-[16px] bg-[#323232] text-white shadow-xl ring-white/10 duration-150 ease-out motion-reduce:animate-none!"
          >
            <SelectGroup className="grid gap-0.5 p-1.5">
              {roles.map(({ value: name }) => (
                <SelectItem
                  key={name}
                  value={name}
                  className="h-10 rounded-[11px] pl-2.5 text-sm data-highlighted:bg-white/10"
                >
                  {name}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
      <motion.div
        initial={false}
        animate={
          step === 1 && !reduced ? { scale: [1, 0.97, 1] } : { scale: 1 }
        }
        transition={
          step === 1 ? { delay: 0.94, duration: 0.2 } : { duration: 0 }
        }
      >
        <Button
          type="submit"
          className="h-11 w-full rounded-full bg-white text-sm font-semibold text-black shadow-none hover:bg-[#eee] motion-safe:transition-[scale,background-color] motion-safe:active:scale-[.97]"
        >
          {done ? "Invite another" : "Create invite"}{" "}
          <ArrowRight aria-hidden data-icon="inline-end" />
        </Button>
      </motion.div>
    </form>
  )
}

"use client"

import {
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type ReactElement,
} from "react"
import {
  ArrowRight,
  Check,
  ChevronDown,
  CircleAlert,
  Info,
  LoaderCircle,
  Mail,
  Plus,
  UserRoundPlus,
  type LucideIcon,
} from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { Button } from "../../../components/ui/button"
import { Input } from "../../../components/ui/input"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "../../../components/ui/popover"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../components/ui/select"
import { useVisibleMediaMotion } from "../../../lib/collection-media"

const permissions = {
  Viewer: "Can view projects and leave comments.",
  Editor: "Can also create and change projects.",
  Admin: "Can manage projects, billing and team access.",
}
type Role = keyof typeof permissions
type Invite = { email: string; role: Role }
const roles = (Object.keys(permissions) as Role[]).map((value) => ({
  value,
  label: value,
}))

function SymbolSwap({
  icon: Icon,
  duration,
}: {
  icon: LucideIcon
  duration: number
}): ReactElement {
  return (
    <span
      aria-hidden
      className="relative grid size-4 shrink-0 place-items-center"
    >
      <AnimatePresence initial={false}>
        <motion.span
          key={Icon.displayName}
          className="absolute"
          initial={{ opacity: 0, scale: 0.65, filter: "blur(3px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, scale: 0.8, filter: "blur(3px)" }}
          transition={{ duration, ease: "easeOut" }}
        >
          <Icon
            size={16}
            className={
              Icon === LoaderCircle ? "motion-safe:animate-spin" : undefined
            }
          />
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

function shake(field: HTMLDivElement | null, rate: number): void {
  field?.animate(
    [0, -5, 4, -2, 1, 0].map((x) => ({ transform: `translateX(${x}px)` })),
    { duration: 260 / rate, easing: "ease-out" }
  )
}

export function MotionForm({
  width = 332,
  speed = 1,
  demo = false,
  onInvite,
}: {
  width?: number
  speed?: number
  demo?: boolean
  onInvite?: (invite: Invite) => void | Promise<void>
}): ReactElement {
  const root = useRef<HTMLDivElement>(null)
  const container = useRef<HTMLElement>(null)
  const emailField = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const errorId = useId()
  const [email, setEmail] = useState("")
  const [role, setRole] = useState<Role>("Viewer")
  const [status, setStatus] = useState<
    "ready" | "invalid" | "saving" | "error" | "done"
  >("ready")
  const [step, setStep] = useState(0)
  const playing = useVisibleMediaMotion(root)
  const rate = Math.max(0.5, Math.min(2, speed))
  const duration = playing ? 0.16 / rate : 0
  const preview = demo && playing ? step : 0
  const address = demo
    ? ["", "mila@", "mila@", "mila@studio.co", "mila@studio.co"][preview]
    : email
  const invalid = preview === 2 || status === "invalid"
  const saving = status === "saving"
  const done = preview === 4 || status === "done"
  const disabled = done || saving

  useEffect(() => {
    if (!playing || !demo) return
    if (step === 2) shake(emailField.current, rate)
    const timer = window.setTimeout(
      () => setStep((step + 1) % 5),
      [1100, 550, 1050, 1050, 1550][step] / rate
    )
    return () => window.clearTimeout(timer)
  }, [demo, playing, rate, step])

  async function submit(event: FormEvent): Promise<void> {
    event.preventDefault()
    if (saving) return
    if (done) {
      setStatus("ready")
      setRole("Viewer")
      setEmail("")
      requestAnimationFrame(() => input.current?.focus({ preventScroll: true }))
      return
    }
    if (!input.current?.validity.valid) {
      setStatus("invalid")
      input.current?.focus({ preventScroll: true })
      if (playing) shake(emailField.current, rate)
      return
    }
    setStatus("saving")
    try {
      await onInvite?.({ email: email.trim(), role })
      setStatus("done")
    } catch {
      setStatus("error")
    }
  }

  const emailStyle =
    "flex h-11 w-full items-center rounded-[14px] border bg-[#1b1b1b] pr-3 pl-10 text-[14px] text-white placeholder:text-white/40 focus-visible:border-white/35 focus-visible:ring-2 focus-visible:ring-white/10 disabled:opacity-80 md:text-sm dark:bg-[#1b1b1b] dark:disabled:bg-[#1b1b1b]"
  const actionStyle =
    "flex h-11 w-full items-center justify-center gap-2 rounded-full bg-white text-sm font-semibold text-black shadow-none transition-[scale,background-color] duration-150 ease-out hover:bg-[#f3f3f3] motion-safe:active:scale-[.97]"
  const action = (
    <>
      {done ? "Invite another" : saving ? "Creating…" : "Create invite"}
      <SymbolSwap
        icon={done ? Plus : saving ? LoaderCircle : ArrowRight}
        duration={duration}
      />
    </>
  )
  const Surface = demo ? "div" : "form"
  return (
    <div
      ref={root}
      inert={demo}
      style={{ width }}
      className="max-w-full text-white"
    >
      <Surface
        {...(!demo && { noValidate: true, onSubmit: submit })}
        className="flex flex-col gap-3 rounded-[26px] bg-[#252525] p-3.5 shadow-[0_6px_18px_#0002,inset_0_1px_0_#ffffff0d]"
      >
        <div className="flex items-center gap-3 px-1 py-1.5">
          <span
            className={`grid size-9 place-items-center rounded-full motion-safe:transition-colors ${done ? "bg-[#6aebaa] text-[#103427]" : "bg-white/10"}`}
          >
            <SymbolSwap
              icon={done ? Check : UserRoundPlus}
              duration={duration}
            />
          </span>
          <div
            aria-live={demo ? "off" : "polite"}
            className="text-[17px] font-semibold tracking-[-.035em]"
          >
            {done ? "Invite ready" : "Invite a teammate"}
          </div>
        </div>
        <div ref={emailField} data-invalid={invalid || undefined}>
          <div className="relative">
            <span
              className={`pointer-events-none absolute inset-y-0 left-3.5 flex items-center ${invalid ? "text-[#ff9387]" : "text-white/55"}`}
            >
              <SymbolSwap
                icon={invalid ? CircleAlert : Mail}
                duration={duration}
              />
            </span>
            {demo ? (
              <div
                className={`${emailStyle} ${invalid ? "border-[#ff9387]" : "border-white/5"}`}
              >
                {address || (
                  <span className="text-white/40">Email address</span>
                )}
              </div>
            ) : (
              <Input
                ref={input}
                aria-label="Email address"
                aria-invalid={invalid}
                aria-describedby={invalid ? errorId : undefined}
                type="email"
                required
                pattern=".+@.+\..+"
                autoComplete="off"
                placeholder="Email address"
                value={address}
                disabled={disabled}
                onChange={(event) => {
                  setEmail(event.target.value)
                  setStatus("ready")
                }}
                className={`${emailStyle} border-white/5 aria-invalid:border-[#ff9387] aria-invalid:ring-0 dark:aria-invalid:border-[#ff9387]`}
              />
            )}
          </div>
          <AnimatePresence initial={false}>
            {(invalid || status === "error") && (
              <motion.div
                role="alert"
                id={errorId}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration, ease: "easeOut" }}
                className="overflow-hidden"
              >
                <p className="px-1 pt-1.5 text-xs text-[#ff9b8f]">
                  {invalid
                    ? "Enter a valid email address."
                    : "Couldn’t create the invite. Try again."}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <div className="flex items-center justify-between gap-1 pl-1 text-[13px] font-medium">
          <div className="flex items-center gap-1">
            Access
            {demo ? (
              <Info size={14} className="text-white/50" />
            ) : (
              <Popover>
                <PopoverTrigger
                  ref={(node) => {
                    container.current =
                      node?.closest("dialog") ??
                      node?.ownerDocument.body ??
                      null
                  }}
                  render={
                    <Button type="button" size="icon-sm" variant="ghost" />
                  }
                  className="rounded-full text-white/55 hover:bg-white/10 hover:text-white motion-safe:active:scale-90"
                  aria-label="About access levels"
                >
                  <Info className="size-3.5" />
                </PopoverTrigger>
                <PopoverContent
                  container={container}
                  side="top"
                  align="center"
                  sideOffset={7}
                  style={
                    {
                      "--popover-duration": duration + "s",
                    } as React.CSSProperties
                  }
                  className="w-[min(252px,calc(100vw-32px))] gap-1.5 rounded-2xl bg-[#333] p-4 text-white shadow-xl ring-white/10 motion-safe:duration-(--popover-duration)"
                >
                  <PopoverTitle className="text-[13px] font-semibold">
                    Access levels
                  </PopoverTitle>
                  <PopoverDescription
                    render={<div />}
                    className="grid gap-1.5 text-xs leading-relaxed text-white/65"
                  >
                    {roles.map(({ value }) => (
                      <p key={value}>
                        <strong className="font-medium text-white">
                          {value}
                        </strong>{" "}
                        · {permissions[value]}
                      </p>
                    ))}
                  </PopoverDescription>
                </PopoverContent>
              </Popover>
            )}
          </div>
          {demo ? (
            <div className="flex h-9 items-center gap-3 rounded-xl bg-white/[.065] px-3">
              {role}
              <ChevronDown size={15} />
            </div>
          ) : (
            <Select
              items={roles}
              value={role}
              disabled={disabled}
              onValueChange={(next) => {
                if (next) setRole(next)
              }}
            >
              <SelectTrigger
                aria-label="Access level"
                className="w-26 rounded-xl border-0 bg-white/[.065] px-3 text-[13px] focus-visible:ring-2 focus-visible:ring-white/50 data-[size=default]:h-9 dark:bg-white/[.065] dark:hover:bg-white/10"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent
                container={container}
                align="end"
                sideOffset={6}
                alignItemWithTrigger={false}
                className="rounded-[14px] bg-[#323232] text-white shadow-xl ring-white/10 duration-150 ease-out motion-reduce:animate-none!"
              >
                <SelectGroup className="grid gap-0.5 p-1">
                  {roles.map(({ value }) => (
                    <SelectItem
                      key={value}
                      value={value}
                      className="h-9 rounded-[10px] pl-2.5 text-[13px] data-highlighted:bg-white/10"
                    >
                      {value}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          )}
        </div>
        {demo ? (
          <div className={actionStyle}>{action}</div>
        ) : (
          <Button
            type="submit"
            className={actionStyle}
            aria-busy={saving}
            aria-disabled={saving}
          >
            {action}
          </Button>
        )}
      </Surface>
    </div>
  )
}

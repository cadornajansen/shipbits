"use client"

import { Menu } from "@base-ui/react/menu"
import { ChevronDown, ChevronUp } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import { Fragment, useRef, useState, type ReactNode } from "react"
import { cn } from "@/lib/utils"

const menuSurface =
  "border border-white/10 bg-linear-to-b from-[#2a2a2a] to-[#222] text-foreground"

export interface MorphingMenuAction {
  id: string
  label: string
  icon?: ReactNode
  shortcut?: string
  destructive?: boolean
  disabled?: boolean
  separatorBefore?: boolean
  onSelect: () => void
}

export interface MorphingActionMenuProps {
  actions: readonly MorphingMenuAction[]
  label?: string
  className?: string
}

/** The popup grows from the trigger's exact origin; Base UI owns menu focus. */
export function MorphingActionMenu({
  actions,
  label = "Actions",
  className,
}: MorphingActionMenuProps) {
  const [open, setOpen] = useState(false)
  const [present, setPresent] = useState(false)
  const controls = useRef<Menu.Root.Actions>(null)
  const reduced = useReducedMotion()
  const height =
    52 +
    actions.length * 36 +
    actions.filter((action) => action.separatorBefore).length * 9

  return (
    <Menu.Root
      open={open}
      actionsRef={controls}
      onOpenChange={(next, details) => {
        if (next) setPresent(true)
        else details.preventUnmountOnClose()
        setOpen(next)
      }}
    >
      <Menu.Trigger
        className={cn(
          menuSurface,
          "group/trigger inline-flex h-10 w-36 cursor-pointer items-center justify-between gap-2 rounded-[20px] px-4 text-sm font-medium shadow-[inset_0_1px_rgb(255_255_255/.06),0_2px_4px_#0004] outline-none hover:border-white/20 focus-visible:ring-2 focus-visible:ring-ring motion-safe:transition-[scale,border-color] motion-safe:duration-150 motion-safe:active:scale-[.98]",
          present && "opacity-0",
          className
        )}
      >
        <span className="truncate">{label}</span>
        <ChevronDown
          aria-hidden
          className="size-3.5 shrink-0 text-muted-foreground group-hover/trigger:text-foreground motion-safe:transition-[translate,color] motion-safe:duration-150 motion-safe:group-hover/trigger:translate-y-px"
        />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner
          align="start"
          side="bottom"
          sideOffset={-40}
          className="z-50"
        >
          <Menu.Popup
            className={cn(
              menuSurface,
              "origin-top-left overflow-hidden rounded-[20px] shadow-[inset_0_1px_rgb(255_255_255/.06),0_12px_32px_#0008] outline-none"
            )}
            render={
              <motion.div
                initial={{ width: 144, height: 40 }}
                animate={{
                  width: open ? 248 : 144,
                  height: open ? height : 40,
                }}
                transition={{
                  duration: reduced ? 0 : open ? 0.24 : 0.18,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onAnimationComplete={() => {
                  if (!open) {
                    controls.current?.unmount()
                    setPresent(false)
                  }
                }}
              />
            }
          >
            <button
              type="button"
              tabIndex={-1}
              onClick={() => controls.current?.close()}
              aria-label={`Close ${label.toLowerCase()} menu`}
              className="group/close flex h-10 w-full cursor-pointer items-center justify-between gap-2 border-b border-white/6 px-4 text-sm font-medium text-foreground outline-none hover:bg-white/4 motion-safe:transition-colors motion-safe:duration-150"
            >
              <span className="truncate">{label}</span>
              <ChevronUp
                aria-hidden
                className="size-3.5 shrink-0 text-muted-foreground group-hover/close:text-foreground motion-safe:transition-[translate,color] motion-safe:duration-150 motion-safe:group-hover/close:-translate-y-px"
              />
            </button>
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: open ? 1 : 0, y: open ? 0 : -4 }}
              transition={{
                duration: reduced ? 0 : 0.14,
                delay: open && !reduced ? 0.06 : 0,
              }}
              className="w-[246px] px-1.5 pt-1 pb-1.5"
            >
              <Menu.Group>
                {actions.map((action) => (
                  <Fragment key={action.id}>
                    {action.separatorBefore && (
                      <Menu.Separator className="mx-2 my-1 h-px bg-white/8" />
                    )}
                    <Menu.Item
                      disabled={action.disabled}
                      onClick={action.onSelect}
                      label={action.label}
                      className={cn(
                        "flex h-9 cursor-default items-center gap-2.5 rounded-[10px] px-2.5 text-sm outline-none data-highlighted:bg-white/9 motion-safe:transition-colors motion-safe:duration-150 data-disabled:pointer-events-none data-disabled:opacity-35 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-muted-foreground",
                        action.destructive &&
                          "text-red-300 [&_svg]:text-red-300/80"
                      )}
                    >
                      {action.icon}
                      <span className="min-w-0 flex-1 truncate">
                        {action.label}
                      </span>
                      {action.shortcut && (
                        <kbd
                          aria-hidden
                          className="shrink-0 rounded border border-white/10 px-1.5 py-0.5 font-mono text-[10px] leading-none whitespace-nowrap text-muted-foreground"
                        >
                          {action.shortcut}
                        </kbd>
                      )}
                    </Menu.Item>
                  </Fragment>
                ))}
              </Menu.Group>
            </motion.div>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}

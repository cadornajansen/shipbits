"use client"

import { Switch as SwitchPrimitive } from "@base-ui/react/switch"
import { motion, useReducedMotion } from "motion/react"
import type { ReactElement } from "react"

import { cn } from "@/lib/utils"

type SwitchProps = Omit<SwitchPrimitive.Root.Props, "defaultChecked"> & {
  checked: boolean
}

export function Switch({
  checked,
  className,
  ...props
}: SwitchProps): ReactElement {
  const reduced = useReducedMotion()
  return (
    <SwitchPrimitive.Root
      nativeButton
      render={<button type="button" />}
      data-slot="switch"
      checked={checked}
      className={cn(
        "relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border border-white/15 p-0.5 outline-none after:absolute after:-inset-y-3 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background data-checked:bg-primary data-unchecked:bg-secondary data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="pointer-events-none block size-3.5 rounded-full shadow-sm data-checked:bg-primary-foreground data-unchecked:bg-muted-foreground"
        render={
          <motion.span
            initial={false}
            animate={{ x: checked ? 16 : 0 }}
            transition={{ duration: reduced ? 0 : 0.16, ease: "easeOut" }}
          />
        }
      />
    </SwitchPrimitive.Root>
  )
}

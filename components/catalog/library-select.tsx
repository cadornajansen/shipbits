"use client"

import { useRef, type ReactElement } from "react"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"

export function LibrarySelect({
  label,
  value,
  choices,
  change,
  file = false,
}: {
  label: string
  value: string
  choices: readonly string[]
  change: (value: string) => void
  file?: boolean
}): ReactElement {
  const container = useRef<HTMLElement>(null)
  const items = choices.map((choice) => ({ label: choice, value: choice }))
  return (
    <Select
      items={items}
      value={value}
      onValueChange={(next) => {
        if (next !== null) change(next)
      }}
    >
      <SelectTrigger
        aria-label={label}
        ref={(trigger) => {
          // A modal dialog makes menus mounted outside it inert.
          container.current =
            trigger?.closest("dialog") ?? trigger?.ownerDocument.body ?? null
        }}
        className={cn(
          "group/select min-w-0 cursor-pointer rounded-[10px] border-transparent bg-card px-3 font-medium hover:bg-accent/70 focus-visible:ring-2 data-popup-open:bg-accent/70 dark:bg-card dark:hover:bg-accent/70",
          file
            ? "order-last flex-1 basis-full font-mono text-xs sm:order-none sm:basis-0"
            : "w-full shrink-0 text-[13px] data-[size=default]:h-[38px]"
        )}
      >
        {!file && <span className="text-muted-foreground">{label}</span>}
        <SelectValue className={cn("min-w-0", !file && "justify-end")}>
          <span className="truncate">{value}</span>
        </SelectValue>
      </SelectTrigger>
      <SelectContent
        container={container}
        align="start"
        alignItemWithTrigger={false}
        sideOffset={6}
        className="max-h-[min(18rem,var(--available-height))] min-w-0 rounded-xl shadow-xl ring-foreground/15 duration-150 ease-out motion-reduce:animate-none!"
      >
        <SelectGroup className="flex flex-col gap-0.5 p-1">
          {choices.map((choice) => (
            <SelectItem
              key={choice}
              value={choice}
              className={cn(
                "min-h-9 cursor-pointer rounded-lg py-2 pr-8 pl-2.5 text-[13px] data-highlighted:bg-accent motion-safe:transition-colors motion-safe:duration-100 data-selected:font-medium [&>span:first-child]:min-w-0 [&>span:first-child]:shrink",
                file && "font-mono text-xs"
              )}
            >
              <span className="truncate" title={file ? choice : undefined}>
                {choice}
              </span>
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}

"use client"

import { useEffect, useState, type ReactElement, type ReactNode } from "react"
import { Check, Copy } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"

export function CopyButton({
  text,
  label = "Copy",
  iconOnly = false,
  className,
  icon = <Copy size={16} />,
  onCopied,
}: {
  text: string
  label?: string
  iconOnly?: boolean
  className?: string
  icon?: ReactNode
  onCopied?: () => void
}): ReactElement {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle")
  useEffect(() => {
    if (status !== "copied") return
    const timer = window.setTimeout(() => setStatus("idle"), 1800)
    return () => window.clearTimeout(timer)
  }, [status])
  async function copy(): Promise<void> {
    try {
      await navigator.clipboard.writeText(text)
      setStatus("copied")
    } catch {
      setStatus("failed")
      return
    }
    onCopied?.()
  }
  return (
    <>
      <Button
        size={iconOnly ? "icon" : "default"}
        className={
          className ??
          (iconOnly ? "absolute top-1.5 right-1.5 size-[30px]" : undefined)
        }
        aria-label={status === "copied" ? "Copied" : label}
        onClick={copy}
      >
        {status === "copied" ? <Check size={16} /> : icon}
        {!iconOnly && (status === "copied" ? "Copied" : label)}
      </Button>
      <span className="sr-only" role="status">
        {status === "copied" ? "Copied to clipboard." : ""}
      </span>
      {status === "failed" && (
        <div
          className="fixed inset-x-4 bottom-4 z-[100] mx-auto max-w-[640px] rounded-2xl border border-[#444] bg-[#202020] p-4 text-[13px] shadow-[0_12px_80px_#0009] [&_textarea]:my-3 [&_textarea]:block [&_textarea]:h-40 [&_textarea]:w-full [&_textarea]:rounded-lg [&_textarea]:bg-[#151515] [&_textarea]:p-3 [&_textarea]:font-mono"
          role="status"
        >
          <p>Clipboard unavailable. Select and copy this text:</p>
          <Textarea
            aria-label={`${label} manually`}
            readOnly
            value={text}
            onFocus={(event) => event.currentTarget.select()}
          />
          <Button onClick={() => setStatus("idle")}>Close</Button>
        </div>
      )}
    </>
  )
}

import type { CSSProperties, ReactElement, ReactNode } from "react"
import { cn } from "@/lib/utils"

export function HeroTextReveal({
  children,
  delay,
  className,
}: {
  children: ReactNode
  delay: number
  className?: string
}): ReactElement {
  return (
    <span
      className={cn(
        "block animate-in delay-(--hero-reveal-delay) duration-600 ease-[cubic-bezier(.22,1,.36,1)] fade-in-0 fill-mode-both slide-in-from-bottom-4 motion-reduce:animate-none",
        className
      )}
      style={{ "--hero-reveal-delay": `${delay}s` } as CSSProperties}
    >
      {children}
    </span>
  )
}

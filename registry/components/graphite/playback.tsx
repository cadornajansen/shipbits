"use client"

import { motion } from "motion/react"
import { useRef, type ReactElement, type ReactNode } from "react"
import { useVisibleMediaMotion } from "@/lib/collection-media"

export function GraphitePlayback({
  children,
  enabled = true,
}: {
  children: ReactNode
  enabled?: boolean
}): ReactElement {
  const ref = useRef<SVGGElement>(null)
  const playing = useVisibleMediaMotion(ref)

  return (
    <motion.g
      ref={ref}
      initial="still"
      animate={enabled && playing ? "loop" : "still"}
    >
      {children}
    </motion.g>
  )
}

import Image from "next/image"
import type { ReactElement } from "react"

export function ThinkingOrbThumbnail({
  className,
}: {
  className?: string
}): ReactElement {
  return (
    <Image
      src="/previews/thinking-orbs-icon.svg"
      width={64}
      height={64}
      alt=""
      aria-hidden="true"
      className={className}
    />
  )
}

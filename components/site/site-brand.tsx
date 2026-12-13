import Link from "next/link"
import type { ReactElement } from "react"

export function SiteBrand(): ReactElement {
  return (
    <Link
      href="/"
      className="inline-flex h-[35px] shrink-0 items-center gap-1.5 py-[5px] text-[15px] leading-none font-semibold tracking-[-.01em] whitespace-nowrap transition-transform duration-[400ms] ease-[cubic-bezier(.22,1,.36,1)] hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#ededed] motion-reduce:transition-none motion-reduce:hover:scale-100"
      aria-label="Shipbits.dev home"
    >
      <svg
        viewBox="0 0 24 24"
        className="size-6 shrink-0 fill-current"
        aria-hidden="true"
      >
        <path
          transform="translate(0 1) scale(.83353 .88439)"
          d="M0 6.72318C.530091 2.86503 2.62075.547492 6.50435 0H23.9942C23.4797 4.01492 21.558 6.64069 17.1221 6.7843Z"
        />
        <path
          transform="translate(20 9) scale(-.83353 .88439)"
          d="M0 6.72318C.530091 2.86503 2.62075.547492 6.50435 0H23.9942C23.4797 4.01492 21.558 6.64069 17.1221 6.7843Z"
        />
        <path
          transform="translate(0 17) scale(.83353 .88439)"
          d="M0 6.72318C.530091 2.86503 2.62075.547492 6.50435 0H23.9942C23.4797 4.01492 21.558 6.64069 17.1221 6.7843Z"
        />
      </svg>
      <span>
        Shipbits<span className="text-[#cacaca]/70">.dev</span>
      </span>
    </Link>
  )
}

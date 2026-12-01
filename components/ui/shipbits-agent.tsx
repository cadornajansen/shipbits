"use client"

import {
  useEffect,
  useId,
  useRef,
  type ReactElement,
  type RefObject,
} from "react"
import {
  ShipbitsAgentFace,
  type ShipbitsAgentState,
} from "@/components/ui/shipbits-agent-face"
import { clampMediaValue, useVisibleMediaMotion } from "@/lib/collection-media"
import { shipbitsAgentMark } from "@/lib/shipbits-agent-mark"

export type { ShipbitsAgentState } from "@/components/ui/shipbits-agent-face"

export type ShipbitsAgentProps = {
  state?: ShipbitsAgentState
  size?: number
  animated?: boolean
  decorative?: boolean
  className?: string
}

function LiveFace({
  state,
  screen,
}: {
  state: ShipbitsAgentState
  screen: RefObject<SVGSVGElement | null>
}): ReactElement {
  const eyes = useRef<SVGGElement>(null)
  const moving = useVisibleMediaMotion(screen)

  useEffect(() => {
    const device = screen.current
    const eyeGroup = eyes.current
    if (!moving || !device || !eyeGroup) return

    const resetGaze = (): void => eyeGroup.removeAttribute("transform")
    const trackPointer = (event: PointerEvent): void => {
      if (event.pointerType === "touch") return
      const { left, top, width, height } = device.getBoundingClientRect()
      const size = Math.min(width, height)
      if (size === 0) return

      const centerX = left + width / 2
      const centerY = top + height / 2 - size / 6
      const x = clampMediaValue(((event.clientX - centerX) / size) * 7, -3.5, 3.5)
      const y = clampMediaValue(((event.clientY - centerY) / size) * 4, -2, 2)
      eyeGroup.setAttribute("transform", `translate(${x.toFixed(2)} ${y.toFixed(2)})`)
    }

    window.addEventListener("pointermove", trackPointer, { passive: true })
    window.addEventListener("blur", resetGaze)
    document.documentElement.addEventListener("pointerleave", resetGaze)
    return () => {
      window.removeEventListener("pointermove", trackPointer)
      window.removeEventListener("blur", resetGaze)
      document.documentElement.removeEventListener("pointerleave", resetGaze)
      resetGaze()
    }
  }, [moving, screen, state])

  return <ShipbitsAgentFace state={state} moving={moving} eyesRef={eyes} />
}

export function ShipbitsAgent({
  state = "ready",
  size = 208,
  animated = true,
  decorative = false,
  className,
}: ShipbitsAgentProps): ReactElement {
  const id = useId()
  const screen = useRef<SVGSVGElement>(null)

  return (
    <svg
      ref={screen}
      width={size}
      height={size}
      viewBox="0 0 150 150"
      className={className}
      role={decorative ? undefined : "img"}
      aria-hidden={decorative || undefined}
      aria-label={decorative ? undefined : `Shipbits agent, ${state}`}
    >
      <defs>
        <linearGradient id={`${id}-case`} x1=".22" y1="0" x2=".72" y2="1">
          <stop stopColor="#f8f9fa" />
          <stop offset=".28" stopColor="#e2e4e7" />
          <stop offset=".62" stopColor="#c1c5ca" />
          <stop offset="1" stopColor="#94999f" />
        </linearGradient>
        <linearGradient id={`${id}-rim`} x2=".93" y2=".85">
          <stop stopColor="#8a909a" />
          <stop offset=".14" stopColor="#fff" />
          <stop offset=".33" stopColor="#a4adb7" />
          <stop offset=".51" stopColor="#555b65" />
          <stop offset=".68" stopColor="#eaf2ff" />
          <stop offset=".79" stopColor="#faf7f0" />
          <stop offset="1" stopColor="#676d75" />
        </linearGradient>
        <linearGradient id={`${id}-bezel`} x2=".12" y2="1">
          <stop stopColor="#686e76" />
          <stop offset=".38" stopColor="#373c42" />
          <stop offset="1" stopColor="#f4f6f8" />
        </linearGradient>
        <radialGradient id={`${id}-glass`} cx=".42" cy=".32" r=".82">
          <stop stopColor="#191e24" />
          <stop offset=".58" stopColor="#0a0d11" />
          <stop offset="1" stopColor="#020304" />
        </radialGradient>
        <linearGradient id={`${id}-reflection`} x2=".36" y2="1">
          <stop stopColor="#f4f8ff" stopOpacity=".24" />
          <stop offset=".49" stopColor="#ccd9e6" stopOpacity=".045" />
          <stop offset="1" stopColor="#c5d5e7" stopOpacity="0" />
        </linearGradient>
        <clipPath id={`${id}-window`}>
          <rect x="7" y="7" width="135" height="86" rx="20" />
        </clipPath>
        <pattern
          id={`${id}-pixel`}
          patternUnits="userSpaceOnUse"
          x="7.5"
          y="7.5"
          width="2.5"
          height="2.5"
        >
          <rect width="1.95" height="1.95" rx=".48" fill="white" />
        </pattern>
        <mask
          id={`${id}-display`}
          maskUnits="userSpaceOnUse"
          x="8"
          y="8"
          width="134"
          height="84"
        >
          <rect
            x="8"
            y="8"
            width="134"
            height="84"
            fill={`url(#${id}-pixel)`}
          />
        </mask>
      </defs>
      <rect width="150" height="150" rx="24" fill={`url(#${id}-rim)`} />
      <rect
        x="1.65"
        y="1.35"
        width="146.7"
        height="146.45"
        rx="22.45"
        fill={`url(#${id}-case)`}
        stroke="white"
        strokeOpacity=".48"
        strokeWidth=".45"
      />
      <rect
        x="5.8"
        y="5.7"
        width="137.4"
        height="88.7"
        rx="21.2"
        fill={`url(#${id}-bezel)`}
      />
      <g clipPath={`url(#${id}-window)`}>
        <rect x="7" y="7" width="135" height="86" fill={`url(#${id}-glass)`} />
        {/* The mask fixes the LEDs in place. Only the silhouette behind them moves. */}
        <g mask={`url(#${id}-display)`}>
          <rect
            x="8"
            y="8"
            width="134"
            height="84"
            fill="#cad9e4"
            opacity=".045"
          />
          <g
            transform="translate(75 50) scale(2.5)"
            fill="currentColor"
            color="#f2f6fa"
          >
            {animated && state !== "standby" ? (
              <LiveFace state={state} screen={screen} />
            ) : (
              <ShipbitsAgentFace state={state} />
            )}
          </g>
        </g>
        <path
          d="M7 41V7h126c-15 4-32 6-55 7C46 16 21 24 7 41Z"
          fill={`url(#${id}-reflection)`}
        />
        <path
          d="M10 27c.8-9 6.4-15.4 14.4-16.5"
          fill="none"
          stroke="#eff6ff"
          strokeOpacity=".35"
          strokeWidth=".8"
          strokeLinecap="round"
        />
      </g>
      <image href={shipbitsAgentMark} x="65" y="110" width="23" height="23" />
    </svg>
  )
}

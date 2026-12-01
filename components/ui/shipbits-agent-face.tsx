import type { ReactElement, Ref } from "react"

export const shipbitsAgentStates = [
  "ready",
  "working",
  "happy",
  "delighted",
  "coffee",
  "sleepy",
  "angry",
  "sad",
  "teary",
  "standby",
] as const

export type ShipbitsAgentState = (typeof shipbitsAgentStates)[number]

const loweredEyes = "M-4.5-1h9v2c0 3-1.6 5-4.5 5S-4.5 4-4.5 1Z"
const furrowedBrows = "M-14-7.5l10 2.8v2l-10-2.8z M14-7.5L4-4.7v2l10-2.8z"
const frown = "M-5.5 10c2-5.9 9-5.9 11 0l-1.7.5c-1.8-3.8-5.8-3.8-7.6 0z"

// Coordinates are screen cells. Mirroring the left eye keeps each pair aligned.
const faces: Record<
  Exclude<ShipbitsAgentState, "coffee" | "standby">,
  { eye: string; details?: string }
> = {
  ready: {
    eye: "M0-7c2.8 0 4.3 2.3 4.3 5v4c0 3.2-1.5 5.3-4.3 5.3S-4.3 5.2-4.3 2v-4C-4.3-4.7-2.8-7 0-7Z",
  },
  working: { eye: loweredEyes, details: furrowedBrows },
  happy: {
    eye: "M-4.2 1.5v-4c0-2.9 1.7-5 4.2-5s4.2 2.1 4.2 5v4Z",
    details: "M-5.8 5.2H5.8c-1.4 3.9-10.2 3.9-11.6 0Z",
  },
  delighted: {
    eye: "M-5-.5c2.1-6 7.9-6 10 0L3.7.7C1.7-2.7-1.7-2.7-3.7.7Z",
    details: "M-6 3.2c3.8 4.2 8.2 4.2 12 0-1.6 8.4-10.4 8.4-12 0Z",
  },
  sleepy: { eye: "M-5 .5Q-5-1-3.5-1h7Q5-1 5 .5V1H-5Z" },
  angry: {
    eye: "M-4.5-2.6l9 1.3c-.3 3.5-2 5.7-4 5.7-2.9 0-5-3.2-5-7Z",
    details: `${furrowedBrows} M-2.8-5.5l1 .4-.3 3.2-1.3-.4z M2.8-5.5l-1 .4.3 3.2 1.3-.4z ${frown}`,
  },
  sad: {
    eye: "M-4.7-2.4q4.4.8 9 .1c-.5 4.6-2.3 7.1-4.1 7.1-2.8 0-4.7-3.1-4.9-7.2Z",
    details: frown,
  },
  teary: {
    eye: "M-4.2 2.5v-4.2c0-3 1.6-5.4 4.2-5.4s4.2 2.4 4.2 5.4v4.2C2 1.3-2 1.3-4.2 2.5Z",
    details:
      "M-12.4 5.8q4.3-4 8.6 0v1.5q-4.3-2.7-8.6 0z M3.8 5.8q4.3-4 8.6 0v1.5q-4.3-2.7-8.6 0z",
  },
}

export function ShipbitsAgentFace({
  state,
  moving = false,
  eyesRef,
}: {
  state: ShipbitsAgentState
  moving?: boolean
  eyesRef?: Ref<SVGGElement>
}): ReactElement | null {
  if (state === "standby") return null
  if (state === "coffee") {
    return (
      <g>
        <path d="M-10-1H3v3c0 4.3-2.8 7-6.5 7S-10 6.3-10 2Z" />
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
        >
          <path d="M3 0h1.5c4.2 0 3.2 5.3-1.8 5.3 M9.6-.3c0-3.5 5.5-3.3 5.5-.3 0 2.2-2.8 2.6-2.8 4.6" />
          <g opacity=".75">
            {moving && (
              <animateTransform
                attributeName="transform"
                type="translate"
                values="0 0;0 -1;0 0"
                dur="2.4s"
                repeatCount="indefinite"
              />
            )}
            <path d="M-6-3.5c-3.2-3.3 3.3-3.8.6-7 M-1.8-3c-2-2.1 2.3-3.1.7-5.5" />
          </g>
        </g>
        <circle cx="12.3" cy="6.8" r="1" />
      </g>
    )
  }

  const { eye, details } = faces[state]
  return (
    <g>
      {details && <path d={details} />}
      <g
        ref={eyesRef}
        className="motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-out"
      >
        {/* The inner group keeps blink and glance transforms separate from cursor tracking. */}
        <g>
          {moving && state === "working" && (
            <animateTransform
              attributeName="transform"
              type="translate"
              values="0 0;1 0;0 0;-1 0;0 0"
              dur="2.8s"
              calcMode="discrete"
              repeatCount="indefinite"
            />
          )}
          {moving &&
            state !== "working" &&
            state !== "sleepy" &&
            state !== "delighted" && (
              <animateTransform
                attributeName="transform"
                type="scale"
                values="1 1;1 .55;1 .14;1 .55;1 1;1 1"
                keyTimes="0;.92;.935;.955;.97;1"
                dur="4.6s"
                calcMode="discrete"
                repeatCount="indefinite"
              />
            )}
          <path d={eye} transform="translate(-8.5 0)" />
          <path d={eye} transform="translate(8.5 0) scale(-1 1)" />
        </g>
      </g>
    </g>
  )
}

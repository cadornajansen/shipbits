import { useId, type ReactElement } from "react"

export type WalletCard = {
  label: string
  last4: string
  finish: "light" | "dark"
}

const graphite = [
  [0, "#2e2d35"],
  [0.15, "#24242c"],
  [0.22, "#292931"],
  [0.32, "#393941"],
  [0.42, "#585860"],
  [0.55, "#848692"],
  [0.59, "#93959f"],
  [0.64, "#828490"],
  [0.75, "#525464"],
  [0.88, "#32323d"],
  [1, "#202028"],
] as const

const pearl = [
  [0, "#fcfbfe"],
  [0.13, "#fdfbff"],
  [0.28, "#f5f3f9"],
  [0.46, "#e8e7ef"],
  [0.62, "#f7f5fc"],
  [0.83, "#edebf3"],
  [1, "#e2e1e9"],
] as const

function CardMarks(): ReactElement {
  const m =
    "M0 50V34.8M0 40a6.1 6.1 0 0 1 12.2 0v10m0-10a6.1 6.1 0 0 1 12.2 0v10"
  return (
    <g fill="currentColor">
      <path d="M33 27a10.2 10.2 0 0 0-6.7 18c4 3.4 5.2 5 2.9 10.5-.7 1.7.8 2.5 2.2 1.2C37.6 51 43.2 44.8 43.2 37A10.2 10.2 0 0 0 33 27Z" />
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      >
        <path d="M65.5 36.8a8.4 8.4 0 1 0 0 11" />
        <circle cx="77.7" cy="42.3" r="8.4" />
        <path transform="translate(91)" d={m} />
        <path transform="translate(120)" d={m} />
        <path d="M149.4 36.3c3.6-4 12.7-3.6 12.7 2.8V50m0-8.5c-4.8 2.5-13.8-.8-13.8 5 0 6.4 11.2 5.3 13.8-.7M178.8 36.1c-3.2-4-11.5-2.6-11.5 2 0 5.1 12.5 2.3 12.5 8.3 0 5.4-9.3 5.5-12.7 2" />
        <path d="M339 37a12 12 0 0 1 0 11m6-14.6a19 19 0 0 1 0 18.2m6.1-21.6a26 26 0 0 1 0 25m6.2-28a33 33 0 0 1 0 31" />
      </g>
    </g>
  )
}

function NetworkMark({
  name,
  amex,
}: {
  name: string
  amex: boolean
}): ReactElement {
  if (amex) {
    return (
      <g textAnchor="middle" fontSize="7" fontWeight="800" letterSpacing="1.3">
        <rect
          x="304"
          y="197"
          width="58"
          height="22"
          rx="2"
          fill="none"
          stroke="currentColor"
        />
        <text x="333" y="206">
          AMERICAN
        </text>
        <text x="333" y="214">
          EXPRESS
        </text>
      </g>
    )
  }
  return (
    <text
      x="363"
      y="219"
      textAnchor="end"
      fontStyle="italic"
      fontWeight="700"
      fontSize={Math.min(28, 156 / Math.max(1, name.length))}
      letterSpacing="-0.6"
    >
      {name}
    </text>
  )
}

export function CardFace({
  label,
  last4,
  finish,
}: WalletCard): ReactElement {
  const id = useId()
  const dark = finish === "dark"
  const name = label.trim().toUpperCase().slice(0, 16)
  const amex = name === "AMEX" || name === "AMERICAN EXPRESS"
  // Keep the demo prefix fictional. Only the suffix comes from the caller.
  const prefix = amex ? "0238 591640 7" : "0421 6819 2304 "
  return (
    <svg
      aria-hidden
      viewBox="0 0 392 248"
      className="block size-full font-sans"
    >
      <defs>
        <linearGradient
          id={id}
          gradientUnits="userSpaceOnUse"
          x2={dark ? 424 : 81}
          y2={dark ? 162 : 326}
        >
          {(dark ? graphite : pearl).map(([offset, color]) => (
            <stop key={offset} offset={offset} stopColor={color} />
          ))}
        </linearGradient>
        <linearGradient id={`${id}-rim`} x2="0" y2="1">
          <stop stopColor="#fff" stopOpacity="0.46" />
          <stop offset=".4" stopColor="#fff" stopOpacity="0.1" />
          <stop offset="1" stopColor="#121220" stopOpacity="0.18" />
        </linearGradient>
      </defs>
      <rect
        x=".5"
        y=".5"
        width="391"
        height="247"
        rx="15"
        fill={`url(#${id})`}
        stroke={`url(#${id}-rim)`}
      />
      <g color={dark ? "#f5f5fb" : "#a7a6af"}>
        <CardMarks />
      </g>
      <g color={dark ? "#f5f5fc" : "#83818b"} fill="currentColor">
        <text
          x="23"
          y="215"
          fontSize="18"
          fontWeight="500"
          letterSpacing="1.8"
          opacity={dark ? 0.74 : 1}
          className="tabular-nums"
        >
          {prefix}
          {last4.slice(-4)}
        </text>
        <NetworkMark name={name} amex={amex} />
      </g>
    </svg>
  )
}

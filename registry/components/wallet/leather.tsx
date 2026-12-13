import { useId, type ReactElement } from "react"

export const leatherColors = {
  blue: "#477ee6",
  brown: "#723e3a",
  charcoal: "#404049",
  gray: "#adaeb8",
  tan: "#c97538",
} as const

export type LeatherColor = keyof typeof leatherColors

// The raised lip and the stitch line follow the same curve at different insets.
const pocket =
  "M4 77Q3 31 49 31H113C137 31 137 3 164 3H291C318 3 318 31 342 31H406Q452 31 450 77L445 218Q443 263 398 263H55Q10 263 9 218Z"
const seam =
  "M16 78Q15 44 49 44H114C143 44 144 16 165 16H290C311 16 312 44 341 44H405Q439 44 438 78L433 217Q431 251 397 251H56Q22 251 21 217Z"

export function Leather({
  front = false,
  color = "brown",
}: {
  front?: boolean
  color?: LeatherColor
}): ReactElement {
  const id = useId()
  const paint = (part: string): string => `url(#${id}-${part})`
  // Keep the reference's hand-picked browns and tint each finish at the same depths.
  const shade = (brown: string, light: number): string =>
    color === "brown"
      ? brown
      : `color-mix(in srgb, ${leatherColors[color]}, ${light > 0 ? "white" : "black"} ${Math.abs(light)}%)`
  return (
    <svg
      viewBox={front ? "0 0 454 266" : "0 0 442 344"}
      aria-hidden
      className="block size-full overflow-visible motion-safe:[&_stop]:transition-[stop-color] motion-safe:[&_stop]:duration-300"
    >
      <defs>
        {front ? (
          <path id={`${id}-outline`} d={pocket} />
        ) : (
          <rect
            id={`${id}-outline`}
            x="3"
            y="3"
            width="436"
            height="338"
            rx="43"
          />
        )}
        <radialGradient id={`${id}-hide`} cx=".07" cy=".02" r="1.16">
          <stop
            stopColor={front ? shade("#86504b", 15) : shade("#733f40", 1)}
          />
          <stop
            offset=".46"
            stopColor={front ? leatherColors[color] : shade("#643434", -13)}
          />
          <stop
            offset="1"
            stopColor={front ? shade("#5d322f", -19) : shade("#452224", -40)}
          />
        </radialGradient>
        <linearGradient id={`${id}-edge`} x2=".18" y2="1">
          <stop stopColor={shade("#482328", -38)} />
          <stop offset=".42" stopColor={shade("#653934", -12)} />
          <stop offset="1" stopColor={shade("#341a1c", -55)} />
        </linearGradient>
        <linearGradient id={`${id}-rim`} x2=".04" y2="1">
          <stop stopColor={shade("#ffdad1", 81)} stopOpacity=".54" />
          <stop
            offset=".48"
            stopColor={shade("#ecc2b0", 66)}
            stopOpacity=".12"
          />
          <stop
            offset="1"
            stopColor={shade("#240c12", -78)}
            stopOpacity=".45"
          />
        </linearGradient>
        <filter id={`${id}-noise`} x="0" y="0" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency=".86"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <pattern
          id={`${id}-grain`}
          width="72"
          height="72"
          patternUnits="userSpaceOnUse"
        >
          <rect width="72" height="72" filter={paint("noise")} />
        </pattern>
        {front && (
          <radialGradient id={`${id}-snap`} cx=".5" cy=".6" r=".61">
            <stop stopColor={shade("#56302e", -25)} />
            <stop offset=".76" stopColor={shade("#4c2829", -34)} />
            <stop offset=".94" stopColor={shade("#34191a", -56)} />
            <stop offset="1" stopColor={shade("#281215", -68)} />
          </radialGradient>
        )}
      </defs>
      <use
        href={`#${id}-outline`}
        fill={paint("hide")}
        stroke={paint("edge")}
        strokeWidth="5"
      />
      <use
        href={`#${id}-outline`}
        fill={paint("grain")}
        opacity=".15"
        className="mix-blend-soft-light"
      />
      <use
        href={`#${id}-outline`}
        transform="translate(0 1)"
        fill="none"
        stroke={paint("rim")}
        strokeWidth="2.2"
      />
      <g
        fill="none"
        stroke={shade("#efbfaf", 65)}
        strokeOpacity=".52"
        strokeDasharray="8.5 6"
        strokeWidth="1.85"
        strokeLinecap="round"
        className="drop-shadow-[0_1px_0.7px_#0008] motion-safe:transition-[stroke] motion-safe:duration-300"
      >
        {front ? (
          <path d={seam} />
        ) : (
          <rect x="14" y="14" width="414" height="316" rx="32" />
        )}
      </g>
      {front && (
        <g>
          <circle
            cx="227"
            cy="131"
            r="38.5"
            fill={shade("#dfa695", 53)}
            opacity=".3"
            className="motion-safe:transition-[fill] motion-safe:duration-300"
          />
          <circle cx="227" cy="129" r="38" fill={paint("snap")} />
          <circle
            cx="227"
            cy="129"
            r="37"
            fill={paint("grain")}
            opacity=".08"
          />
        </g>
      )}
    </svg>
  )
}

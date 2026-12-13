import { useId, type ReactElement, type Ref } from "react"

type LiquidArtProps = {
  ink: Ref<SVGPathElement>
  fibers: Ref<SVGPathElement>
  rimLight: Ref<SVGRadialGradientElement>
  reflection: Ref<SVGGElement>
  ripple: Ref<SVGCircleElement>
}

export function LiquidArt({
  ink,
  fibers,
  rimLight,
  reflection,
  ripple,
}: LiquidArtProps): ReactElement {
  const id = useId()
  const paint = (name: string): string => `url(#${id}-${name})`
  return (
    <>
      <svg
        aria-hidden
        viewBox="0 0 240 72"
        className="pointer-events-none absolute inset-0 size-full overflow-visible"
      >
        <path ref={ink} fill="#000" />
        <path
          ref={fibers}
          fill="none"
          stroke="#020103"
          strokeOpacity=".88"
          strokeWidth=".5"
          strokeLinecap="round"
          strokeDasharray="4 1.2 1 .5 8 .6"
        />
      </svg>
      {/* One continuous rounded clip keeps the silhouette smooth at fractional zoom. */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 isolate overflow-hidden rounded-full bg-[linear-gradient(175deg,#09090b_0%,#050507_35%,#010103_78%,#030305_100%)]"
      >
        <svg
          viewBox="0 0 240 72"
          preserveAspectRatio="none"
          className="size-full"
        >
          <defs>
            <radialGradient
              ref={rimLight}
              id={id + "-rim"}
              gradientUnits="userSpaceOnUse"
              cx="42"
              cy="6"
              r="93"
            >
              <stop stopColor="#c2c5d1" stopOpacity=".24" />
              <stop offset="1" stopColor="#838798" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={id + "-press"}>
              <stop stopColor="#a8a9b5" stopOpacity=".52" />
              <stop offset=".62" stopColor="#7a7c8a" stopOpacity=".14" />
              <stop offset=".92" stopColor="#878994" stopOpacity=".05" />
              <stop offset=".97" stopColor="#9b9da8" stopOpacity=".15" />
              <stop offset="1" stopColor="#50525e" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={id + "-glass"} x1="0" y1=".42" x2="1" y2=".5">
              <stop stopColor="#121216" stopOpacity="0" />
              <stop offset=".1" stopColor="#45454e" stopOpacity=".28" />
              <stop offset=".17" stopColor="#81818a" stopOpacity=".36" />
              <stop offset=".25" stopColor="#3c3c45" stopOpacity=".29" />
              <stop offset=".44" stopColor="#1e1e26" stopOpacity=".18" />
              <stop offset=".72" stopColor="#52545e" stopOpacity=".24" />
              <stop offset=".92" stopColor="#27282f" stopOpacity=".15" />
              <stop offset="1" stopColor="#09090c" stopOpacity="0" />
            </linearGradient>
            <radialGradient id={id + "-reflection"}>
              <stop stopColor="#999ba6" />
              <stop offset="1" stopColor="#707280" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={id + "-lip"} x1="0" y1="0" x2="1" y2="0">
              <stop stopColor="#6a6a75" stopOpacity=".04" />
              <stop offset=".13" stopColor="#9697a1" stopOpacity=".59" />
              <stop offset=".44" stopColor="#515360" stopOpacity=".11" />
              <stop offset=".81" stopColor="#585962" stopOpacity=".19" />
              <stop offset="1" stopColor="#3a3b42" stopOpacity="0" />
            </linearGradient>
            <filter id={id + "-soft"} x="-.25" y="-.5" width="1.5" height="2">
              <feGaussianBlur stdDeviation="2.6" />
            </filter>
          </defs>
          <g ref={reflection}>
            <g filter={paint("soft")}>
              <path
                d="M3 28C7 7 25 3 50 4C87 4 97 10 132 8C163 6 193 3 209 18Q227 44 190 48C147 54 142 35 103 41C74 46 48 62 23 53Q2 47 3 28Z"
                fill={paint("glass")}
              />
              <path
                d="M8 37Q10 7 38 5Q19 12 18 42Q9 43 8 37Z"
                fill="#898992"
                opacity=".08"
              />
              <path
                d="M91 8Q147 0 164 28C143 13 138 23 122 16Z"
                fill="#6d707f"
                opacity=".08"
              />
            </g>
            <ellipse
              cx="33"
              cy="21"
              rx="6"
              ry="22"
              transform="rotate(14 33 21)"
              fill={paint("reflection")}
              opacity=".09"
            />
            <ellipse
              cx="164"
              cy="62"
              rx="53"
              ry="5.7"
              fill={paint("reflection")}
              opacity=".11"
            />
          </g>
          <path
            d="M2 35C3 14 16 2 37 2H203Q228 2 236 25"
            fill="none"
            stroke={paint("lip")}
            strokeWidth="1"
          />
          <ellipse
            cx="72"
            cy="3.4"
            rx="58"
            ry="2.6"
            fill={paint("reflection")}
            opacity=".13"
          />
          <ellipse
            cx="9"
            cy="25"
            rx="2"
            ry="14"
            transform="rotate(23 9 25)"
            fill={paint("reflection")}
            opacity=".27"
          />
          <ellipse
            cx="232"
            cy="35"
            rx="1.6"
            ry="14"
            fill={paint("reflection")}
            opacity=".12"
          />
          <rect
            x="0"
            y="0"
            width="240"
            height="72"
            rx="36"
            fill="none"
            stroke={paint("rim")}
            strokeWidth="2.2"
          />
          <circle
            ref={ripple}
            cx="120"
            cy="36"
            r="1"
            fill={paint("press")}
            opacity="0"
          />
        </svg>
      </span>
    </>
  )
}

/** The index fingertip at (0, 0) is the cursor hotspot. */
export function Glove({ hand }: { hand: Ref<SVGGElement> }): ReactElement {
  return (
    <svg
      aria-hidden
      viewBox="0 0 240 72"
      className="pointer-events-none absolute inset-0 z-10 size-full overflow-visible"
    >
      <g ref={hand} opacity="0" className="drop-shadow-[3px_5px_3px_#09081145]">
        <g
          fill="#fff"
          stroke="#09080c"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M-9 42L13 41L14 49Q3 53-9 50Z" />
          <path d="M-6 23L-5 6Q-5 .2-.6 0Q4-1 4 5L4 16C5 11 13 11 13 17C15 13 22 15 21 21C24 17 30 20 29 25L27 34Q26 39 17 44L15 48Q4 49-10 46L-12 41Q-18 37-21 26C-23 18-16 14-12 20L-8 26Z" />
          <path
            d="M-12 21Q-10 15-6 15M-12 25Q-10 19-6 20M4 16L4 21M13 17V23M21 21L20 25"
            fill="none"
          />
          <path
            d="M-2 29L-3 37M6 29L5 38M14 30L12 38M-8 42Q2 45 12 45"
            fill="none"
            strokeWidth="1.9"
          />
          <path
            d="M3 15Q8 16 13 19L22 23M4 19L16 23L23 25"
            fill="none"
            strokeWidth="2"
          />
        </g>
      </g>
    </svg>
  )
}

import * as motion from "motion/react-client"
import type { ReactElement } from "react"
import { cycle } from "@/registry/components/graphite/materials"
import type { PropertyInk } from "./materials"

type WorkflowProps = { ink: PropertyInk }

function HouseMark({
  x,
  y,
  fill,
}: {
  x: number
  y: number
  fill: string
}): ReactElement {
  return (
    <path
      transform={`translate(${x} ${y})`}
      d="M1 6.4 7.1 1.3a1 1 0 0 1 1.2 0l6.1 5.1v6.3a1.3 1.3 0 0 1-1.3 1.3H2.3A1.3 1.3 0 0 1 1 12.7Z"
      fill={fill}
    />
  )
}

function Pointer({
  x,
  y,
  ink,
}: {
  x: number
  y: number
  ink: PropertyInk
}): ReactElement {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        d="m1.2 1.5 16.2 6.6-7.2 2.4-3.1 6.6Z"
        fill="#111"
        opacity=".25"
        transform="translate(.3 1.7)"
      />
      <path
        d="M.9 1.4q-.4-1.4.9-.9L17 7q1.4.6 0 1.1l-6.6 2.2-3.3 6.9q-.6 1.2-1.1-.2Z"
        fill={ink.tone.accent}
      />
    </g>
  )
}

const properties = [
  { name: "Green House", x: 31, y: 30, width: 166, active: false },
  { name: "GP House", x: 56, y: 73, width: 175, active: true },
  { name: "Zolata Residence", x: 29, y: 116, width: 172, active: false },
] as const

export function ViewingSlots({ ink }: WorkflowProps): ReactElement {
  const face = `${ink.id}-listing-face`
  const selected = `${ink.id}-selected-listing`
  return (
    <>
      <defs>
        <linearGradient
          id={face}
          x2="1"
          y2="1"
          gradientUnits="objectBoundingBox"
        >
          <stop stopColor={ink.tone.panelTop} />
          <stop offset=".45" stopColor={ink.tone.panel} />
          <stop offset="1" stopColor={ink.tone.recess} />
        </linearGradient>
        <linearGradient id={selected} x1="0" x2="1" y1=".4" y2=".6">
          <stop stopColor={ink.tone.panelTop} />
          <stop offset=".52" stopColor={ink.tone.panel} />
          <stop offset=".74" stopColor={ink.tone.panelTop} />
          <stop offset="1" stopColor={ink.tone.undercoat} />
        </linearGradient>
      </defs>
      {properties.map(({ name, x, y, width, active }) => (
        <g key={name} transform={`translate(${x} ${y})`}>
          <rect
            y="3"
            width={width}
            height="33"
            rx="5"
            fill="#101010"
            opacity=".34"
          />
          <rect
            width={width}
            height="33"
            rx="5"
            fill={`url(#${active ? selected : face})`}
            stroke={ink.tone.rim}
            strokeWidth=".6"
          />
          <path d={`M5 .55H${width - 5}`} stroke="#fff" strokeOpacity=".065" />
          <HouseMark
            x={12}
            y={9}
            fill={active ? ink.tone.paper : ink.tone.metalDark}
          />
          <text
            x="36"
            y="21"
            fill={active ? "#f2efea" : "#a6a5a0"}
            fontSize="10.6"
            fontWeight="500"
          >
            {name}
          </text>
          {active && (
            <ellipse
              cx={width - 19}
              cy="16.5"
              rx="27"
              ry="17"
              fill={ink.halo}
            />
          )}
          <circle
            cx={width - 19}
            cy="16.5"
            r={active ? 7.8 : 7}
            fill={active ? ink.ember : ink.tone.panelTop}
          />
          <path
            d={`M${width - 22} 16.5h6m-3-3v6`}
            stroke={active ? ink.tone.onAccent : ink.tone.metal}
            strokeWidth="1.2"
          />
        </g>
      ))}
      <motion.g
        variants={cycle(
          { x: 0, y: 0 },
          { x: [3, 0, -2, 0, 3], y: [4, 0, -3, 0, 4] },
          { duration: 3.4, times: [0, 0.3, 0.42, 0.55, 1], repeatDelay: 1.4 }
        )}
      >
        <Pointer ink={ink} x={222} y={99} />
      </motion.g>
    </>
  )
}

export function BuyerMatch({ ink }: WorkflowProps): ReactElement {
  const contact = `${ink.id}-contact-surface`
  const trace = "M78 92v20q0 13 13 13h39"
  return (
    <>
      <defs>
        <linearGradient id={contact} x1="0" x2="1" y1="0" y2=".9">
          <stop stopColor={ink.tone.panelTop} />
          <stop offset=".46" stopColor={ink.tone.panel} />
          <stop offset="1" stopColor={ink.tone.recess} />
        </linearGradient>
      </defs>
      <path
        d={trace}
        stroke={ink.tone.trace}
        strokeOpacity=".6"
        strokeDasharray="1 3"
      />
      <motion.path
        d={trace}
        stroke={ink.tone.flare}
        pathLength="1"
        strokeDasharray=".09 1.1"
        variants={cycle(
          { strokeDashoffset: 0.1, opacity: 0 },
          { strokeDashoffset: [0.1, -0.96, -0.96], opacity: [0, 0.9, 0] },
          { duration: 2.9, times: [0, 0.8, 1], repeatDelay: 1.2 }
        )}
      />
      <g transform="translate(30 23)">
        <rect
          y="3"
          width="94"
          height="66"
          rx="5"
          fill="#171716"
          opacity=".45"
        />
        <rect
          width="94"
          height="66"
          rx="5"
          fill={`url(#${contact})`}
          stroke={ink.tone.rim}
          strokeWidth=".7"
        />
        <path d="M6 .5h82" stroke="#fff" strokeOpacity=".065" />
        <g stroke={ink.tone.metalLight} strokeWidth="1.45">
          <circle cx="17" cy="16" r="3.1" />
          <path d="M11.5 26v-1.8a5.3 5.3 0 0 1 7.7-4.7m.2 3.6 2 1.9 3.5-4.2" />
        </g>
        <text
          x="11"
          y="53"
          fill={ink.tone.paper}
          fontSize="12"
          fontWeight="500"
        >
          Buyer
        </text>
      </g>
      <circle
        cx="78"
        cy="89"
        r="8"
        fill={ink.tone.recess}
        stroke={ink.tone.trace}
        strokeWidth=".8"
      />
      <path
        d="m78.6 84.7-3 4.8h2.9l-.9 3.3 3.8-5.1h-3.2Z"
        fill={ink.tone.accent}
      />
      <path
        d="m127 120 11 4.2q1.2.5 0 1.1l-11 5.1 2-5.5Z"
        fill={ink.tone.accentEdge}

      />
      <g transform="translate(144 91)">
        <rect
          y="3"
          width="88"
          height="64"
          rx="5"
          fill="#171716"
          opacity=".45"
        />
        <rect
          width="88"
          height="64"
          rx="5"
          fill={`url(#${contact})`}
          stroke={ink.tone.rim}
          strokeWidth=".7"
        />
        <path d="M5 .5h78" stroke="#fff" strokeOpacity=".065" />
        <HouseMark x={10} y={10} fill={ink.ember} />
        <text
          x="11"
          y="51"
          fill={ink.tone.paper}
          fontSize="12"
          fontWeight="500"
        >
          Seller
        </text>
      </g>
    </>
  )
}

export function OfferAccepted({ ink }: WorkflowProps): ReactElement {
  const panel = `${ink.id}-transaction`
  const heat = `${ink.id}-transaction-light`
  return (
    <>
      <defs>
        <linearGradient id={panel} x1="0" y1="0" x2=".85" y2="1">
          <stop stopColor={ink.tone.panel} />
          <stop offset=".6" stopColor={ink.tone.panel} />
          <stop offset="1" stopColor={ink.tone.recess} />
        </linearGradient>
        <radialGradient id={heat}>
          <stop stopColor={ink.tone.accentBase} stopOpacity=".63" />
          <stop
            offset=".46"
            stopColor={ink.tone.accentBase}
            stopOpacity=".37"
          />
          <stop offset="1" stopColor={ink.tone.trace} stopOpacity="0" />
        </radialGradient>
      </defs>
      <g transform="translate(109 27)">
        <rect
          y="2"
          width="124"
          height="124"
          rx="5"
          fill="#121211"
          opacity=".28"
        />
        <rect width="124" height="124" rx="5" fill={`url(#${panel})`} />
        <ellipse cx="66" cy="64" rx="61" ry="60" fill={`url(#${heat})`} />
        <circle
          cx="63"
          cy="62"
          r="46"
          stroke={ink.tone.trace}
          strokeWidth=".8"
          opacity=".68"
        />
        <circle
          cx="63"
          cy="62"
          r="32"
          stroke={ink.tone.accentEdge}
          strokeWidth=".65"
          strokeDasharray=".8 3.6"
          opacity=".23"
        />
        <g transform="translate(63 62)">
          <motion.g
            variants={cycle(
              { rotate: 0 },
              { rotate: [0, 8, 0] },
              { duration: 5.2, repeatDelay: 0.8 }
            )}
          >
            {[
              { x: 26, y: -38, r: 7.2 },
              { x: 16, y: 43, r: 6.3 },
            ].map(({ x, y, r }) => (
              <g key={x}>
                <circle cx={x} cy={y} r={r} fill={ink.ember} opacity=".84" />
                <text
                  x={x}
                  y={y + 2.9}
                  textAnchor="middle"
                  fill={ink.tone.onAccent}
                  fontSize="8.6"
                  fontWeight="600"
                >
                  $
                </text>
              </g>
            ))}
            <circle cx="-33" cy="32" r="1.4" fill={ink.tone.accent} />
            <circle cx="-26" cy="-38" r="1.4" fill={ink.tone.accent} />
          </motion.g>
        </g>
        <circle cx="48" cy="61" r="15.5" fill={ink.halo} />
        <circle
          cx="48"
          cy="61"
          r="9.4"
          fill={ink.ember}

        />
        <text
          x="48"
          y="65"
          textAnchor="middle"
          fill={ink.tone.onAccent}
          fontSize="12"
          fontWeight="600"
        >
          $
        </text>
      </g>
      <path
        d="M88 90h18"
        stroke={ink.tone.trace}
        strokeWidth=".8"
        strokeDasharray="1.4 3"
      />
      <rect x="30" y="78" width="54" height="25" rx="12.5" fill={ink.ember} />
      <text
        x="57"
        y="94.4"
        textAnchor="middle"
        fontSize="11.4"
        fill={ink.tone.onAccent}
        fontWeight="600"
      >
        Deal
      </text>
      <circle
        cx="109"
        cy="90"
        r="7.2"
        fill={ink.tone.panel}
        stroke={ink.tone.trace}
        strokeWidth=".85"
      />
      <circle cx="109" cy="90" r="2.3" fill={ink.tone.metalLight} />
      <motion.g
        variants={cycle(
          { x: 0, y: 0 },
          { x: [1, -2, 0, 1], y: [2, -2, 0, 2] },
          { duration: 3.8, repeatDelay: 1.1 }
        )}
      >
        <Pointer ink={ink} x={64} y={108} />
      </motion.g>
    </>
  )
}

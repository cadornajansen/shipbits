import * as motion from "motion/react-client"
import { useId, type ReactElement } from "react"

import {
  Contact,
  cycle,
  Plate,
  type Illustration,
  type Metal,
} from "@/registry/components/graphite/materials"

function SessionKey(metal: Metal): ReactElement {
  return (
    <>
      <g stroke="#424242" strokeWidth=".8">
        <path d="M28 121h22l13-13m83-61 12-13h21M152 114l12 13h16" />
        <path d="m38 141 132-115" strokeDasharray="1 6" opacity=".6" />
      </g>
      <g transform="rotate(-33 104 88)" filter={metal.shadow}>
        <path
          d="M114 73h46l5 5v23l-5 5h-46z"
          fill={metal.silver}
          stroke={metal.rim}
        />
        <path d="M142 79h12v6h-12zm0 13h12v6h-12z" fill="#3c3c3c" />
        <path d="M132 75v28m-3-28v28" stroke="#696969" strokeWidth=".8" />
        <Plate
          metal={metal}
          depth={3}
          outline="M62 58h51q12 0 12 12v35q0 12-12 12H64q-16 0-20-15l-3-13q-1-7 3-14l5-9q5-8 13-8Z"
        />
        <circle
          cx="59"
          cy="86"
          r="6.5"
          fill={metal.recess}
          stroke={metal.rim}
        />
        <circle cx="59" cy="86" r="3.3" fill="#242424" />
        <rect
          x="74"
          y="69"
          width="38"
          height="35"
          rx="10"
          fill={metal.recess}
          stroke={metal.rim}
        />
        <path
          d="M84 87a9 9 0 0 1 18 0m-15 4v-4a6 6 0 0 1 12 0v2m-9 6 1-8a2.2 2.2 0 0 1 4.4 0l-1 8"
          stroke="#969696"
          strokeWidth="1.3"
        />
        <motion.circle
          cx="114"
          cy="107"
          r="1.8"
          fill={metal.silver}
          variants={cycle(
            { opacity: 0.5 },
            { opacity: [0.5, 1, 0.5] },
            { duration: 2, repeatDelay: 2.4 }
          )}
        />
      </g>
    </>
  )
}

function PasskeyVault(metal: Metal): ReactElement {
  return (
    <>
      <g stroke="#474747" opacity=".55">
        <path d="M28 69v-15l12-12h15m98 91h15l10-10v-10" />
        <path d="M29 114h15m120-46h14" strokeDasharray="1 4" />
      </g>
      <g filter={metal.shadow}>
        <Plate
          metal={metal}
          depth={4}
          outline="M65 36h77l12 12v77l-12 13H65l-12-12V49Z"
        />
        <rect
          x="62"
          y="45"
          width="83"
          height="83"
          rx="8"
          fill={metal.recess}
          stroke={metal.rim}
        />
        <rect
          x="66"
          y="49"
          width="75"
          height="75"
          rx="6"
          fill={metal.face}
          stroke="#4d4d4d"
        />
        <path d="M63 66h5m-5 39h5" stroke="#828282" strokeWidth="4" />
        <circle
          cx="104"
          cy="86"
          r="28"
          fill={metal.recess}
          stroke={metal.rim}
        />
        <circle cx="104" cy="86" r="24" fill={metal.face} stroke={metal.rim} />
        <g transform="translate(104 86)">
          <motion.g
            variants={cycle(
              { rotate: 0 },
              { rotate: [0, 17, 17, 0] },
              { duration: 3.1, repeatDelay: 2.6 }
            )}
          >
            <circle r="17" stroke="#494949" strokeWidth=".7" />
            <path
              d="M0 0v-15m0 15 13 8M0 0l-13 8"
              stroke="#252525"
              strokeWidth="6"
            />
            <path
              d="M0-1v-14m0 14 13 8M0-1l-13 8"
              stroke={metal.silver}
              strokeWidth="3"
            />
            <circle r="5.5" fill={metal.face} stroke={metal.rim} />
          </motion.g>
        </g>
        <path d="M118 117h13m-13-3h7" stroke="#858585" strokeWidth=".8" />
      </g>
    </>
  )
}

function AuditTrail(metal: Metal): ReactElement {
  return (
    <>
      <g stroke="#525252" opacity=".38">
        <path d="M30 124h15l10-11m103-62 8-10h15M28 89h17m118 0h17" />
      </g>
      <g filter={metal.shadow}>
        <Plate
          metal={metal}
          depth={3}
          outline="M62 36h85q5 0 5 5v91l-7-3-7 3-7-3-7 3-7-3-7 3-7-3-7 3-7-3-7 3-7-3-7 3-6-3V42q0-6 5-6Z"
        />
        <path d="M77 44v79" stroke="#2c2c2c" />
        {[49, 62, 75, 88, 101, 114].map((y) => (
          <circle key={y} cx="69" cy={y} r="2" fill={metal.recess} />
        ))}
        <path d="M84 49h31m-31 4h14" stroke="#a1a1a1" strokeWidth="1.4" />
        {[69, 88, 107].map((y, i) => (
          <g key={y} transform={`translate(87 ${y})`}>
            <path d="M0-7v14" stroke="#686868" />
            <circle r="3" fill={metal.silver} />
            <path d={`M10-1h${29 - i * 4}m-${29 - i * 4} 5h13`} stroke="#777" />
          </g>
        ))}
        <motion.path
          d="m127 106 3 3 7-8"
          stroke={metal.silver}
          strokeWidth="1.8"
          variants={cycle(
            { opacity: 0.85, pathLength: 1 },
            { opacity: [0, 0.85, 0.85, 0], pathLength: [0, 1, 1, 1] },
            { duration: 3.9, times: [0, 0.28, 0.82, 1], repeatDelay: 0.8 }
          )}
        />
      </g>
    </>
  )
}

function UsageMeter(metal: Metal): ReactElement {
  return (
    <>
      <path d="M27 87h24m299 0h23M80 44h52m140 88h49" stroke="#424242" />
      <g filter={metal.shadow}>
        <Plate
          metal={metal}
          outline="M72 57h256l10 10v40l-10 11H72l-10-11V67Z"
        />
        <rect
          x="77"
          y="69"
          width="243"
          height="36"
          rx="6"
          fill={metal.recess}
          stroke={metal.rim}
        />
        {Array.from({ length: 22 }, (_, i) => (
          <rect
            key={i}
            x={84 + i * 10.7}
            y={76}
            width="6.7"
            height="21"
            rx="1.5"
            fill={i < 13 ? metal.face : "#262626"}
            stroke={i < 13 ? metal.rim : "#393939"}
            strokeWidth=".65"
          />
        ))}
        <motion.rect
          x="223.1"
          y="76"
          width="6.7"
          height="21"
          rx="1.5"
          fill={metal.silver}
          variants={cycle(
            { opacity: 0.7 },
            { opacity: [0.7, 0.36, 0.7] },
            { duration: 2.3, repeatDelay: 1.7 }
          )}
        />
        <path d="M91 111h24m2 0h4m183 0h7" stroke="#6a6a6a" strokeWidth="1" />
      </g>
      <g stroke="#585858" opacity=".72">
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d={`M${84 + i * 21} 51v-${i % 3 === 0 ? 6 : 3}`} />
        ))}
      </g>
    </>
  )
}

function LatencyGauge(metal: Metal): ReactElement {
  return (
    <>
      <path d="M32 96h11m122 0h12m-80 55h15" stroke="#484848" />
      <g filter={metal.shadow}>
        <path
          d="M98 42V29h13v13m29 9 7-8 6 5-6 8"
          fill={metal.face}
          stroke={metal.rim}
        />
        <rect
          x="94"
          y="25"
          width="21"
          height="7"
          rx="2"
          fill={metal.face}
          stroke={metal.rim}
        />
        <circle cx="104" cy="91" r="49" fill={metal.face} stroke={metal.rim} />
        <circle
          cx="104"
          cy="91"
          r="43"
          fill={metal.recess}
          stroke={metal.rim}
        />
        <path d="M77 111a34 34 0 1 1 54 0" stroke="#3d3d3d" strokeWidth="3" />
        {Array.from({ length: 15 }, (_, i) => (
          <path
            key={i}
            d={i % 2 === 0 ? "M104 54v6" : "M104 54v3"}
            transform={`rotate(${-126 + i * 18} 104 91)`}
            stroke={i > 10 ? "#888" : "#656565"}
          />
        ))}
        <motion.path
          fill={metal.silver}
          variants={cycle(
            { d: "M101 93 123 66 107 94Z" },
            {
              d: [
                "M101 93 123 66 107 94Z",
                "M101 93 131 76 107 94Z",
                "M101 93 119 63 107 94Z",
                "M101 93 123 66 107 94Z",
              ],
            },
            { duration: 4.3, repeatDelay: 0.8 }
          )}
        />
        <Contact x={104} y={91} radius={5} metal={metal} />
        <rect x="93" y="109" width="22" height="8" rx="3" fill={metal.face} />
        <path d="M98 113h3m3 0h6" stroke="#a1a1a1" />
      </g>
    </>
  )
}

function CohortMatrix(metal: Metal): ReactElement {
  const rows = ["4554321", "0345431", "0034543", "0003445", "0000345"]
  const ink = metal.finish.intensity
  return (
    <>
      <path d="M23 65h14m133 54h15m-78 21v11" stroke="#484848" />
      <g filter={metal.shadow}>
        <Plate
          metal={metal}
          outline="M49 42h105l9 10v73q0 5-5 5H50q-5 0-5-5V47q0-5 4-5Z"
        />
        <rect
          x="54"
          y="52"
          width="99"
          height="69"
          rx="5"
          fill={metal.recess}
          stroke="#505050"
        />
        {rows.map((row, r) => (
          <g key={row} transform={`translate(68 ${59 + r * 12})`}>
            <path d="M-8 4h3" stroke="#747474" />
            {Array.from(row, (value, c) => (
              <rect
                key={c}
                x={c * 12}
                width="8.3"
                height="8.3"
                rx="1.6"
                fill={ink[Number(value)]}
              />
            ))}
          </g>
        ))}
        <motion.rect
          x="90.5"
          y="69.5"
          width="11.3"
          height="11.3"
          rx="2.4"
          stroke={metal.silver}
          strokeWidth=".85"
          variants={cycle(
            { x: 0 },
            { x: [0, 0, 12, 12, 0] },
            { duration: 4.2, repeatDelay: 1.6 }
          )}
        />
      </g>
    </>
  )
}

function ErrorBudget(metal: Metal): ReactElement {
  return (
    <>
      <g stroke="#494949" opacity=".68">
        <path d="M44 49h12v77H44m-1-56h8m-5 18h5m-8 18h8m107-20h11" />
        <path d="M65 143h78" strokeDasharray="1 4" />
      </g>
      <g filter={metal.shadow}>
        <path
          d="M75 45h58v8q0 12-16 25-11 9-11 13t12 13q15 13 15 22v7H75v-7q0-9 15-22 12-9 12-13t-11-13Q75 65 75 53Z"
          fill={metal.recess}
          stroke={metal.rim}
          strokeWidth="1.6"
        />
        <path
          d="M80 59h48q-3 8-18 20l-6 6-7-6Q85 69 80 59Z"
          fill={metal.face}
        />
        <path
          d="M80 127q4-4 13-7l11-6 12 6q9 3 12 7Z"
          fill={metal.silver}
          opacity=".64"
        />
        <path d="M81 60h46m-46 67h46" stroke="#929292" strokeWidth=".8" />
        <motion.circle
          cx="104"
          cy="91"
          r="1.3"
          fill={metal.silver}
          variants={cycle(
            { cy: 98, opacity: 0.7 },
            { cy: [87, 91, 113], opacity: [0, 0.85, 0] },
            { duration: 1.7, repeatDelay: 0.8 }
          )}
        />
        <rect
          x="67"
          y="37"
          width="74"
          height="9"
          rx="4.5"
          fill={metal.face}
          stroke={metal.rim}
        />
        <rect
          x="67"
          y="131"
          width="74"
          height="9"
          rx="4.5"
          fill={metal.face}
          stroke={metal.rim}
        />
      </g>
    </>
  )
}

const funnelStages = [
  {
    stage: "Visits",
    count: "10,000",
    y: 41,
    top: 78,
    bottom: 52,
    height: 27,
    lip: 13,
    base: 7,
  },
  {
    stage: "Trials",
    count: "2,400",
    y: 87,
    top: 49,
    bottom: 30,
    height: 17,
    lip: 8,
    base: 5,
  },
  {
    stage: "Paid",
    count: "480",
    y: 120,
    top: 26,
    bottom: 9,
    height: 13,
    lip: 5,
    base: 2.5,
  },
]

function EventFunnel(metal: Metal): ReactElement {
  const satinId = useId()

  return (
    <>
      <defs>
        <linearGradient id={satinId} x1="0%" y1="0%" x2="100%" y2="6%">
          <stop stopColor={metal.finish.satin[0]} />
          <stop offset=".2" stopColor={metal.finish.satin[1]} />
          <stop offset=".32" stopColor={metal.finish.satin[2]} />
          <stop offset=".57" stopColor={metal.finish.satin[3]} />
          <stop offset=".9" stopColor={metal.finish.satin[4]} />
          <stop offset="1" stopColor={metal.finish.satin[5]} />
        </linearGradient>
      </defs>

      {funnelStages.map(({ stage, count, y, top }) => (
        <g key={stage} transform={`translate(0 ${y + 5})`}>
          <path d={`M${138 + top} 0H227`} stroke="#575757" strokeWidth=".8" />
          <circle cx="229" r="1.5" fill="#828282" />
          <text x="241" y="4" className="fill-[#b3b3b3] font-sans text-[14px]">
            {stage}
          </text>
          <text
            x="359"
            y="4"
            textAnchor="end"
            className="fill-[#dadada] font-mono text-[14px]"
          >
            {count}
          </text>
        </g>
      ))}

      <g filter={metal.shadow}>
        {funnelStages.map(({ y, top, bottom, height, lip, base }, index) => {
          const frontEdge = `M${-top} 0a${top} ${lip} 0 0 0 ${top * 2} 0`
          return (
            <g key={y} transform={`translate(132 ${y})`}>
              <path
                d={`M${-top} 0L${-bottom} ${height}a${bottom} ${base} 0 0 0 ${bottom * 2} 0L${top} 0Z`}
                fill={`url(#${satinId})`}
                stroke={metal.rim}
                strokeWidth=".75"
              />
              <ellipse
                rx={top}
                ry={lip}
                fill={metal.face}
                stroke={metal.rim}
                strokeWidth=".9"
              />
              <ellipse
                rx={top - 4}
                ry={lip * 0.72}
                fill={metal.recess}
                stroke="#242424"
                strokeWidth="1"
              />
              <motion.path
                d={frontEdge}
                stroke={metal.silver}
                strokeWidth="1"
                variants={cycle(
                  { opacity: 0.26 },
                  { opacity: [0.26, 0.6, 0.26, 0.26] },
                  {
                    duration: 3.4,
                    times: [0, 0.13, 0.34, 1],
                    delay: index * 0.48,
                    repeatDelay: 1.3,
                  }
                )}
              />
            </g>
          )
        })}
      </g>

      <ellipse
        cx="132"
        cy="151"
        rx="9"
        ry="2"
        stroke="#484848"
        strokeWidth=".8"
      />
      <motion.circle
        cx="132"
        cy="139"
        r="2.1"
        fill={metal.silver}
        variants={cycle(
          { y: 4, opacity: 0.62 },
          { y: [0, 1, 10, 11], opacity: [0, 0.78, 0.65, 0] },
          {
            duration: 1.15,
            times: [0, 0.23, 0.83, 1],
            delay: 1.5,
            repeatDelay: 3.55,
          }
        )}
      />
    </>
  )
}

function MetricHistory(metal: Metal): ReactElement {
  const profile =
    "M76 105 99 102 122 108 145 92 168 95 191 78 214 81 237 64 260 69 283 58 306 64 327 52"
  return (
    <>
      <g stroke="#454545">
        <path d="M37 50h9m303 75h14M64 134h251" strokeDasharray="1 5" />
      </g>
      <g filter={metal.shadow}>
        <Plate
          metal={metal}
          outline="M68 40h266q8 0 8 8v71q0 7-8 7H68q-8 0-8-7V48q0-8 8-8Z"
          depth={3}
          fill={metal.recess}
        />
        <g stroke="#464646" strokeWidth=".7" strokeDasharray="1 5">
          <path d="M76 59h251M76 80h251M76 101h251M108 51v64m48-64v64m48-64v64m48-64v64m48-64v64" />
        </g>
        <path d={`${profile}V115H76Z`} fill={metal.face} opacity=".47" />
        <path d={profile} stroke={metal.silver} strokeWidth="1.6" />
        <motion.g
          variants={cycle(
            { x: 0, y: 0 },
            { x: [0, 23, 46, 23, 0], y: [0, -17, -12, -17, 0] },
            { duration: 4.8, repeatDelay: 1.5 }
          )}
        >
          <path d="M214 70v22" stroke="#969696" strokeWidth=".8" />
          <circle cx="214" cy="81" r="3.1" fill={metal.silver} stroke="#333" />
        </motion.g>
      </g>
    </>
  )
}

function BillingCycle(metal: Metal): ReactElement {
  return (
    <>
      <g stroke="#484848">
        <path d="M32 91h17m105 0h23M104 145v7" />
        <path d="M41 64q15-27 42-34m36 113q26-3 41-26" strokeDasharray="1 4" />
      </g>
      <g filter={metal.shadow}>
        <circle
          cx="104"
          cy="87"
          r="47"
          fill={metal.recess}
          stroke={metal.rim}
        />
        <circle
          cx="104"
          cy="87"
          r="39"
          fill="none"
          stroke="#585858"
          strokeWidth="2"
        />
        <circle cx="104" cy="87" r="33" fill={metal.face} stroke={metal.rim} />
        <rect
          x="90"
          y="74"
          width="28"
          height="25"
          rx="4"
          fill={metal.recess}
          stroke={metal.rim}
        />
        <path
          d="M91 81h26m-20-10v6m14-6v6"
          stroke={metal.silver}
          strokeWidth="1.6"
        />
        <path d="M96 87h4m4 0h7m-15 5h6" stroke="#929292" strokeWidth="1.4" />
        <path
          d="M64 91a40 40 0 0 1 36-44m-4-3 6 3-5 4m47 32a40 40 0 0 1-36 44m4 3-6-3 5-4"
          stroke="#9a9a9a"
          strokeWidth="1.3"
        />
        <motion.circle
          cx="104"
          cy="48"
          r="2"
          fill={metal.silver}
          variants={cycle(
            { opacity: 0.75 },
            { opacity: [0.75, 0.2, 0.75] },
            { duration: 2.5, repeatDelay: 1.3 }
          )}
        />
      </g>
    </>
  )
}

function ReceiptRoll(metal: Metal): ReactElement {
  return (
    <>
      <g stroke="#454545">
        <path d="M30 116h20l9-8m85-61 9-9h19" />
        <path d="M76 147h66" strokeDasharray="1 5" />
      </g>
      <g filter={metal.shadow}>
        <path
          d="M64 55q0-15 12-17h52q15-1 15 16v12H65Z"
          fill={metal.face}
          stroke={metal.rim}
        />
        <ellipse
          cx="75"
          cy="54"
          rx="9"
          ry="15"
          fill={metal.recess}
          stroke={metal.rim}
        />
        <ellipse cx="75" cy="54" rx="3" ry="6" stroke="#7a7a7a" />
        <path
          d="M82 52q0-10-6-14h54q13 0 13 17v43q0 17-6 24l-5 8-5-5-6 5-5-5-6 5-5-5-6 5-5-5-6 5-5-5-6 5q8-18 8-37Z"
          fill={metal.face}
          stroke={metal.rim}
        />
        <path d="M94 54h22m-22 5h12" stroke="#a4a4a4" strokeWidth="1.5" />
        <path d="M94 71h37m-38 30h36" stroke="#8a8a8a" strokeDasharray="1 3" />
        <path
          d="M94 78h16m12 0h8m-36 7h20m8 0h8m-36 7h13m15 0h8m-38 16h10"
          stroke="#878787"
        />
        <motion.path
          d="M113 108h15"
          stroke={metal.silver}
          strokeWidth="2"
          variants={cycle(
            { pathLength: 1, opacity: 0.85 },
            { pathLength: [0, 1, 1, 1], opacity: [0, 0.85, 0.85, 0] },
            { duration: 3.6, times: [0, 0.32, 0.8, 1], repeatDelay: 1.4 }
          )}
        />
      </g>
    </>
  )
}

function ActivityRadar(metal: Metal): ReactElement {
  return (
    <>
      <g stroke="#454545" opacity=".85">
        <path d="M28 86h55m233 0h52M89 38h34m142 95h35" />
        <path d="M42 94h36m249 0h26" strokeDasharray="1 4" />
      </g>
      <g filter={metal.shadow}>
        <Plate metal={metal} outline="M128 53h164l13 14v43l-11 12H129Z" />
        <circle cx="145" cy="86" r="56" fill={metal.face} stroke={metal.rim} />
        <circle
          cx="145"
          cy="86"
          r="47"
          fill={metal.recess}
          stroke={metal.rim}
        />
        <g stroke="#555" strokeWidth=".8">
          <circle cx="145" cy="86" r="33" />
          <circle cx="145" cy="86" r="17" />
          <path d="M101 86h88m-44-43v86" strokeDasharray="1 4" />
        </g>
        <g transform="translate(145 86)">
          <motion.g
            variants={cycle(
              { rotate: 0 },
              { rotate: [0, 360] },
              { duration: 8.5, ease: "linear" }
            )}
          >
            <circle r="44" stroke="#414141" strokeWidth=".8" />
            <path d="M0 0v-44a44 44 0 0 1 18 4Z" fill="#969696" opacity=".14" />
            <path d="m0 0 18-40" stroke="#a8a8a8" strokeWidth="1.2" />
          </motion.g>
        </g>
        <circle cx="157" cy="65" r="2.4" fill={metal.silver} />
        <circle cx="119" cy="99" r="1.5" fill="#777" />
        <Contact x={145} y={86} radius={3.7} metal={metal} />
        <rect
          x="208"
          y="65"
          width="79"
          height="44"
          rx="5"
          fill={metal.recess}
          stroke={metal.rim}
        />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(218 ${76 + i * 10})`}>
            <circle r="1.8" fill={i === 0 ? metal.silver : "#656565"} />
            <path
              d={`M6 0h${[27, 17, 32][i]}m5 0h4`}
              stroke="#808080"
              strokeWidth="1"
            />
          </g>
        ))}
      </g>
    </>
  )
}

function BackupSnapshot(metal: Metal): ReactElement {
  return (
    <>
      <g stroke="#4b4b4b" opacity=".7">
        <path d="M29 88h26m294 0h25M69 130h48m165-88h31" />
        <path d="M273 122h65" strokeDasharray="1 5" />
      </g>
      <g filter={metal.shadow}>
        <Plate
          metal={metal}
          outline="M89 45h132q8 0 8 8v67l-9 9H90l-9-9V53q0-8 8-8Z"
        />
        <rect
          x="92"
          y="56"
          width="126"
          height="44"
          rx="9"
          fill={metal.recess}
          stroke={metal.rim}
        />
        <path
          d="M118 64h74a14 14 0 0 1 0 28h-74a14 14 0 0 1 0-28Z"
          stroke="#646464"
          strokeWidth="1.3"
        />
        {[118, 192].map((x) => (
          <g key={x} transform={`translate(${x} 78)`}>
            <circle r="12" fill={metal.face} stroke={metal.rim} />
            <motion.g
              variants={cycle(
                { rotate: 0 },
                { rotate: [0, 120] },
                { duration: 4.4, ease: "linear" }
              )}
            >
              <circle r="9" stroke="#595959" strokeWidth=".7" />
              {[0, 120, 240].map((angle) => (
                <path
                  key={angle}
                  d="M0-4v-4"
                  transform={`rotate(${angle})`}
                  stroke="#a0a0a0"
                  strokeWidth="1.7"
                />
              ))}
            </motion.g>
            <circle r="2.5" fill={metal.recess} />
          </g>
        ))}
        <path d="M136 75h38v6h-38Z" fill="#303030" stroke="#555" />
        <path
          d="m108 122 7-15h79l7 15Z"
          fill={metal.recess}
          stroke={metal.rim}
        />
        <path d="M128 115h54" stroke="#595959" strokeDasharray="1 5" />
        <path d="M230 87h40" stroke="#555" strokeDasharray="1 4" />
        <Plate
          metal={metal}
          depth={2}
          outline="M273 62h30l11 11v32q0 5-5 5h-36q-5 0-5-5V67q0-5 5-5Z"
        />
        <path
          d="M302 64v10h10m-34 12h21m-21 5h15m-15 5h8"
          stroke="#828282"
          strokeWidth="1.2"
        />
      </g>
    </>
  )
}

export const insightsIllustrations = {
  "session-key": { width: 208, Drawing: SessionKey },
  "passkey-vault": { width: 208, Drawing: PasskeyVault },
  "audit-trail": { width: 208, Drawing: AuditTrail },
  "usage-meter": { width: 400, Drawing: UsageMeter },
  "latency-gauge": { width: 208, Drawing: LatencyGauge },
  "cohort-matrix": { width: 208, Drawing: CohortMatrix },
  "error-budget": { width: 208, Drawing: ErrorBudget },
  "event-funnel": {
    width: 400,
    Drawing: EventFunnel,
    description: funnelStages
      .map(({ stage, count }) => `${stage}: ${count}`)
      .join(". "),
  },
  "metric-history": { width: 400, Drawing: MetricHistory },
  "billing-cycle": { width: 208, Drawing: BillingCycle },
  "receipt-roll": { width: 208, Drawing: ReceiptRoll },
  "activity-radar": { width: 400, Drawing: ActivityRadar },
  "backup-snapshot": { width: 400, Drawing: BackupSnapshot },
} satisfies Record<string, Illustration>

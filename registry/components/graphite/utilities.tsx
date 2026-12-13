import * as motion from "motion/react-client"
import type { ReactElement } from "react"

import {
  Contact,
  Plate,
  cycle,
  type Illustration,
  type Metal,
} from "@/registry/components/graphite/materials"

function BookmarkRibbon(metal: Metal): ReactElement {
  return (
    <g transform="rotate(-7 104 88)" filter={metal.shadow}>
      <Plate
        metal={metal}
        outline="M68 36h72q7 0 7 7v89q0 6-7 6H68q-8 0-8-8V44q0-8 8-8Z"
      />
      <path d="M68 37v97m6-17h55m-55 5h42" stroke="#777" strokeWidth=".9" />
      <path d="M76 52h24m-24 6h15" stroke="#8a8a8a" />
      <motion.g
        variants={cycle(
          { y: 0 },
          { y: [0, 4, 0] },
          { duration: 3.6, repeatDelay: 1.3 }
        )}
      >
        <path
          d="M110 34h21v65l-10-9-11 9Z"
          fill={metal.recess}
          stroke={metal.rim}
        />
        <path
          d="M114 39v48m13-48v48"
          stroke="#686868"
          strokeWidth=".7"
          strokeDasharray="2 3"
        />
        <path d="M112 34h17" stroke={metal.silver} />
      </motion.g>
    </g>
  )
}

function CableReel(metal: Metal): ReactElement {
  return (
    <g filter={metal.shadow}>
      <path d="M122 105q24 23 41 6 7-7 15-4" stroke="#151515" strokeWidth="7" />
      <path
        d="M122 103q24 23 41 6 7-7 15-4"
        stroke={metal.face}
        strokeWidth="5"
      />
      <g transform="rotate(-10 99 86)">
        <ellipse
          cx="103"
          cy="88"
          rx="45"
          ry="42"
          fill={metal.recess}
          stroke={metal.rim}
        />
        <circle cx="97" cy="82" r="41" fill={metal.face} stroke={metal.rim} />
        <circle cx="97" cy="82" r="33" fill={metal.recess} />
        {[14, 18, 22, 26, 30].map((r) => (
          <circle
            key={r}
            cx="97"
            cy="82"
            r={r}
            stroke={metal.rim}
            strokeWidth="2"
          />
        ))}
        <motion.path
          d="M97 54a28 28 0 0 1 21 10"
          stroke={metal.silver}
          strokeWidth="1.1"
          variants={cycle(
            { opacity: 0.22 },
            { opacity: [0.22, 0.65, 0.22] },
            { duration: 2.9, repeatDelay: 1.4 }
          )}
        />
        <Contact x={97} y={82} radius={10} metal={metal} lit />
      </g>
      <path d="m174 101 8 2 2 7-9-2Z" fill={metal.face} stroke={metal.rim} />
    </g>
  )
}

function CalibrationWeight(metal: Metal): ReactElement {
  return (
    <>
      <path d="M42 135h124" stroke="#414141" />
      <ellipse cx="104" cy="128" rx="39" ry="5" fill="#1b1b1b" />
      <g filter={metal.shadow}>
        <path
          d="M88 66V54a16 16 0 0 1 32 0v12h-7V54a9 9 0 0 0-18 0v12Z"
          fill={metal.face}
          stroke={metal.rim}
        />
        <Plate metal={metal} outline="M83 64h42l15 53q2 8-6 9H74q-8-1-6-9Z" />
        <rect
          x="85"
          y="83"
          width="38"
          height="20"
          rx="4"
          fill={metal.recess}
          stroke="#4e4e4e"
        />
        <text
          x="104"
          y="97"
          textAnchor="middle"
          fontSize="10"
          fontFamily="monospace"
          fill="#aaa"
        >
          100 g
        </text>
        <motion.path
          d="m77 114 8-37"
          stroke={metal.silver}
          strokeWidth="1.1"
          variants={cycle(
            { opacity: 0.22 },
            { opacity: [0.22, 0.56, 0.22] },
            { duration: 3.3, repeatDelay: 1.3 }
          )}
        />
      </g>
    </>
  )
}

function CompassRose(metal: Metal): ReactElement {
  return (
    <g filter={metal.shadow}>
      <circle cx="104" cy="88" r="48" fill={metal.face} stroke={metal.rim} />
      <circle cx="104" cy="88" r="42" fill={metal.recess} stroke={metal.rim} />
      {Array.from({ length: 32 }, (_, i) => (
        <path
          key={i}
          transform={`rotate(${i * 11.25} 104 88)`}
          d={i % 4 === 0 ? "M104 48v7" : "M104 49v3"}
          stroke={i % 4 === 0 ? "#999" : "#595959"}
        />
      ))}
      <g transform="translate(104 88)">
        <motion.g
          variants={cycle(
            { rotate: 0 },
            { rotate: [0, 8, -3, 0] },
            { duration: 4.6, repeatDelay: 1.3 }
          )}
        >
          <path
            d="m15-29-8 33-22 25 8-32Z"
            fill={metal.face}
            stroke={metal.rim}
          />
          <path d="m15-29-15 29-7-3Z" fill={metal.silver} />
          <path d="M0 0 7 4l-22 25Z" fill={metal.recess} />
        </motion.g>
      </g>
      <Contact x={104} y={88} metal={metal} radius={4} lit />
    </g>
  )
}

function IndexTabs(metal: Metal): ReactElement {
  return (
    <g filter={metal.shadow}>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${91 + i * 59} ${48 + i * 8})`}>
          <Plate
            metal={metal}
            outline="M0 15q0-5 5-5h15l6-8q1-2 4-2h32q4 0 6 4l4 6h18q5 0 5 5v55q0 5-5 5H5q-5 0-5-5Z"
          />
          <path d="M30 6h26" stroke="#878787" />
          <path d="M13 29h50m-50 6h33" stroke="#777" />
          <path d="M13 62h16" stroke={metal.rim} />
        </g>
      ))}
      <motion.path
        d="M238 70h22"
        stroke={metal.silver}
        strokeWidth="1.2"
        variants={cycle(
          { opacity: 0.4 },
          { opacity: [0.4, 0.85, 0.4] },
          { duration: 2.4, repeatDelay: 1.7 }
        )}
      />
    </g>
  )
}

function DividerRule(metal: Metal): ReactElement {
  return (
    <g transform="rotate(-5 200 88)" filter={metal.shadow}>
      <Plate
        metal={metal}
        outline="M75 68h250q6 0 6 6v31q0 5-6 5H75q-6 0-6-5V74q0-6 6-6Z"
      />
      <circle cx="83" cy="88" r="5" fill={metal.recess} stroke={metal.rim} />
      {Array.from({ length: 28 }, (_, i) => (
        <path
          key={i}
          d={`M${98 + i * 8} 71v${i % 5 === 0 ? 14 : i % 2 === 0 ? 9 : 6}`}
          stroke={i % 5 === 0 ? "#a0a0a0" : "#737373"}
          strokeWidth=".9"
        />
      ))}
      <path d="M98 99h213" stroke="#2d2d2d" />
      <motion.g
        variants={cycle(
          { x: 0 },
          { x: [0, 32, 0] },
          { duration: 4.4, repeatDelay: 1 }
        )}
      >
        <path
          d="M187 58h14v7l-7 7-7-7Z"
          fill={metal.recess}
          stroke={metal.rim}
        />
        <path d="M194 72v28" stroke={metal.silver} strokeWidth="1" />
      </motion.g>
    </g>
  )
}

function PaperClip(metal: Metal): ReactElement {
  const wire =
    "M111 66v42a9 9 0 0 1-18 0V60a15 15 0 0 1 30 0v53a22 22 0 0 1-44 0V73"
  return (
    <g transform="rotate(23 104 88)" filter={metal.shadow}>
      <path
        d={wire}
        stroke="#171717"
        strokeWidth="9"
        transform="translate(1 3)"
      />
      <path d={wire} stroke={metal.face} strokeWidth="7" />
      <path d={wire} stroke={metal.silver} strokeWidth="2.1" opacity=".85" />
      <motion.path
        d={wire}
        stroke="#dedede"
        strokeWidth="1.55"
        strokeDasharray="14 390"
        variants={cycle(
          { strokeDashoffset: 25, opacity: 0 },
          { strokeDashoffset: [25, 0, -232], opacity: [0, 0.62, 0] },
          { duration: 3.5, repeatDelay: 1.8 }
        )}
      />
    </g>
  )
}

function RegistrationMarks(metal: Metal): ReactElement {
  return (
    <>
      <g stroke="#434343" strokeDasharray="2 5">
        <path d="M45 87h308M200 21v133" />
      </g>
      <g filter={metal.shadow}>
        <Plate
          metal={metal}
          outline="M114 44h171l13 13v68q0 5-5 5H114q-7 0-7-7V51q0-7 7-7Z"
          fill={metal.recess}
        />
        <g stroke="#929292" strokeWidth="1.1">
          <path d="M126 66v-8h10m126 0h10v8m0 44v8h-10m-126 0h-10v-8" />
        </g>
        <path d="M142 88h113m-55-28v56" stroke="#555" strokeDasharray="2 4" />
        <circle cx="200" cy="88" r="18" stroke="#777" />
        <motion.g
          variants={cycle(
            { x: 0, y: 0 },
            { x: [0, 6, 0, 0], y: [0, -3, 0, 0] },
            { duration: 4, repeatDelay: 1.1 }
          )}
        >
          <circle
            cx="200"
            cy="88"
            r="13"
            stroke={metal.silver}
            strokeWidth="1.4"
          />
          <path
            d="M181 88h38m-19-19v38"
            stroke={metal.silver}
            strokeWidth="1"
          />
        </motion.g>
      </g>
    </>
  )
}

function SpecimenCase(metal: Metal): ReactElement {
  return (
    <g filter={metal.shadow}>
      <path
        d="M178 51V40q0-4 5-4h34q5 0 5 4v11h-6v-8h-32v8Z"
        fill={metal.face}
        stroke={metal.rim}
      />
      <Plate
        metal={metal}
        outline="M117 49h166q9 0 9 9v65q0 9-9 9H117q-9 0-9-9V58q0-9 9-9Z"
      />
      <rect
        x="118"
        y="59"
        width="164"
        height="59"
        rx="5"
        fill={metal.recess}
        stroke={metal.rim}
      />
      <path d="M172 60v57m55-57v57" stroke="#505050" />
      <path
        d="m131 91 8-13 15-2 9 12-8 14-15 1Z"
        fill={metal.face}
        stroke={metal.rim}
      />
      <circle cx="199" cy="89" r="15" fill={metal.face} stroke={metal.rim} />
      <circle cx="199" cy="89" r="8" fill={metal.recess} />
      <motion.g
        variants={cycle(
          { y: 0 },
          { y: [0, -2, 0] },
          { duration: 3.8, repeatDelay: 1.7 }
        )}
      >
        <path
          d="m241 94 10-19 15 24-19 3Z"
          fill={metal.face}
          stroke={metal.rim}
        />
        <path d="m251 76-1 21 14 2" stroke="#939393" strokeWidth=".9" />
      </motion.g>
      <path d="M137 124h15m96 0h15" stroke={metal.silver} strokeWidth="2.4" />
    </g>
  )
}

export const utilityIllustrations = {
  "bookmark-ribbon": { width: 208, Drawing: BookmarkRibbon },
  "cable-reel": { width: 208, Drawing: CableReel },
  "calibration-weight": { width: 208, Drawing: CalibrationWeight },
  "compass-rose": { width: 208, Drawing: CompassRose },
  "index-tabs": { width: 400, Drawing: IndexTabs },
  "divider-rule": { width: 400, Drawing: DividerRule },
  "paper-clip": { width: 208, Drawing: PaperClip },
  "registration-marks": { width: 400, Drawing: RegistrationMarks },
  "specimen-case": { width: 400, Drawing: SpecimenCase },
} satisfies Record<string, Illustration>

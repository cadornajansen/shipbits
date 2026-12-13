import * as motion from "motion/react-client"
import { useId, type ReactElement } from "react"

import {
  Contact,
  cycle,
  Plate,
  type Illustration,
  type Metal,
} from "@/registry/components/graphite/materials"

function StartSandbox(metal: Metal): ReactElement {
  return (
    <>
      <path
        d="M38 111h43l12-9m233-34h28M67 137h249"
        stroke="#414141"
        strokeDasharray="2 5"
      />
      <g filter={metal.shadow}>
        <path
          d="m83 67 43-24 43 24-43 26Z"
          fill={metal.face}
          stroke={metal.rim}
        />
        <path
          d="m83 67 43 26v42l-43-26Z"
          fill={metal.recess}
          stroke={metal.rim}
        />
        <path
          d="m126 93 43-26v42l-43 26Z"
          fill={metal.face}
          stroke={metal.rim}
        />
        <path
          d="m95 66 31-16 30 16-30 18Z"
          fill={metal.recess}
          stroke="#474747"
        />
        <motion.path
          d="m115 68 9-5 11 6-9 5Z"
          fill={metal.silver}
          variants={cycle(
            { y: 0 },
            { y: [0, -6, 0] },
            { duration: 2.8, repeatDelay: 1 }
          )}
        />
        <Plate
          metal={metal}
          outline="M199 55h99q6 0 6 6v52q0 6-6 6h-99q-6 0-6-6V61q0-6 6-6Z"
        />
        <rect
          x="199"
          y="61"
          width="99"
          height="50"
          rx="3"
          fill={metal.recess}
        />
        <path
          d="m213 77 6 5-6 5m12 2h12"
          stroke={metal.silver}
          strokeWidth="2"
        />
        <path d="M212 99h28m7 0h10" stroke="#606060" />
        <Contact x={287} y={98} radius={3} metal={metal} lit />
      </g>
      <path d="M169 88h20" stroke="#666" strokeDasharray="2 4" />
    </>
  )
}

function JoinWaitlist(metal: Metal): ReactElement {
  const paperWindow = useId()
  const timing = { duration: 4.8, repeatDelay: 1.2 }
  return (
    <>
      <defs>
        <clipPath id={paperWindow}>
          <rect x="62" y="92" width="86" height="63" rx="1" />
        </clipPath>
      </defs>
      <path
        d="M18 93h17m137 0h18M68 151h73"
        stroke="#464646"
        strokeDasharray="2 4"
      />
      <g filter={metal.shadow}>
        <Plate
          metal={metal}
          depth={4}
          outline="M45 63 57 43q2-4 8-4h79q6 0 8 4l12 20q3 4 3 9v26q0 7-7 7H48q-7 0-7-7V72q0-5 4-9Z"
        />
        <path d="m47 64 14-20h86l13 20Z" fill={metal.face} stroke={metal.rim} />
        <path d="M75 48h47m-49 4h33" stroke="#777" strokeWidth=".9" />
        <path
          d="M43 72q0-6 6-6h109q6 0 6 6v24q0 5-5 5H49q-6 0-6-6Z"
          fill={metal.face}
          stroke={metal.rim}
        />
        <rect
          x="59"
          y="70"
          width="91"
          height="18"
          rx="4"
          fill={metal.recess}
          stroke="#616161"
          strokeWidth=".7"
        />
        <text
          x="66"
          y="82.5"
          fontSize="6.2"
          fontFamily="monospace"
          letterSpacing=".9"
          fill="#969696"
        >
          SERVING
        </text>
        <path d="M103 73v12" stroke="#474747" />
        <g
          fontSize="12"
          fontFamily="monospace"
          letterSpacing="1.6"
          fill={metal.silver}
        >
          <motion.text
            x="112"
            y="83"
            variants={cycle(
              { opacity: 1 },
              { opacity: [1, 1, 0, 0, 1] },
              { ...timing, times: [0, 0.37, 0.43, 0.9, 1] }
            )}
          >
            042
          </motion.text>
          <motion.text
            x="112"
            y="83"
            variants={cycle(
              { opacity: 0 },
              { opacity: [0, 0, 1, 1, 0] },
              { ...timing, times: [0, 0.38, 0.45, 0.9, 1] }
            )}
          >
            043
          </motion.text>
        </g>
        <Contact metal={metal} x={49} y={93} radius={2.6} />
        <Contact metal={metal} x={158} y={93} radius={2.6} />
        <rect
          x="66"
          y="91"
          width="76"
          height="7"
          rx="3.5"
          fill={metal.recess}
          stroke={metal.rim}
        />
        <g clipPath={`url(#${paperWindow})`}>
          <motion.g
            variants={cycle(
              { y: 0, opacity: 1 },
              { y: [0, 0, 12, 12, 28, -17, 0], opacity: [1, 1, 1, 1, 0, 0, 1] },
              { ...timing, times: [0, 0.11, 0.4, 0.67, 0.79, 0.83, 1] }
            )}
          >
            <path
              d="M74 69h60v59l-5-2.8-5 2.8-5-2.8-5 2.8-5-2.8-5 2.8-5-2.8-5 2.8-5-2.8-5 2.8-5-2.8-5 2.8Z"
              fill={metal.face}
              stroke={metal.rim}
            />
            <path d="M80 87h48" stroke="#8b8b8b" strokeDasharray="1.8 2.5" />
            <text
              x="104"
              y="110"
              fill={metal.silver}
              textAnchor="middle"
              fontSize="14"
              fontFamily="monospace"
              letterSpacing="1"
            >
              Nº 043
            </text>
            <path
              d="M84 115h40m-40 4h16m3 0h8"
              stroke="#797979"
              strokeWidth=".8"
            />
          </motion.g>
        </g>
        <path d="M69 92h69" stroke="#a1a1a1" strokeWidth=".8" />
      </g>
    </>
  )
}

function DownloadKit(metal: Metal): ReactElement {
  return (
    <>
      <path
        d="M31 112h17m111 0h19M65 143h79"
        stroke="#454545"
        strokeDasharray="2 4"
      />
      <g filter={metal.shadow}>
        <motion.g
          variants={cycle(
            { y: 0 },
            { y: [0, 0, 5, 0] },
            { duration: 2.2, repeatDelay: 1.6 }
          )}
        >
          <Plate metal={metal} outline="M79 39h39l14 14v43H76V42q0-3 3-3Z" />
          <path d="M116 41v13h13" stroke={metal.rim} />
          <path
            d="M104 55v24m-8-8 8 8 8-8"
            stroke={metal.silver}
            strokeWidth="2.2"
          />
        </motion.g>
        <path
          d="m61 90 17-9v13h53V81l17 9 7 22H54Z"
          fill={metal.recess}
          stroke={metal.rim}
        />
        <Plate
          metal={metal}
          outline="M54 106h30l7 8h27l7-8h30l-3 21q0 5-7 5H65q-7 0-8-5Z"
        />
        <path d="M65 123h14m4 0h4" stroke="#838383" />
      </g>
    </>
  )
}

function BookWalkthrough(metal: Metal): ReactElement {
  return (
    <>
      <path d="M39 88h30m174 29h37l15-14h60" stroke="#474747" />
      <g filter={metal.shadow}>
        <g transform="rotate(-5 169 90)">
          <Plate
            metal={metal}
            outline="M91 45h140q7 0 7 7v76q0 7-7 7H91q-7 0-7-7V52q0-7 7-7Z"
          />
          <rect
            x="91"
            y="53"
            width="140"
            height="73"
            rx="3"
            fill={metal.recess}
          />
          <path
            d="M125 54v73m-27-43h20m-20 9h15m21-24h85m-85 18h85m-85 18h85"
            stroke="#505050"
          />
          <rect
            x="144"
            y="80"
            width="57"
            height="13"
            rx="3"
            fill={metal.face}
            stroke={metal.rim}
          />
          <text
            x="172"
            y="89"
            fontFamily="monospace"
            fontSize="8"
            textAnchor="middle"
            fill="#bababa"
          >
            10:30
          </text>
          {[106, 138, 170, 202].map((x) => (
            <path
              key={x}
              d={`M${x} 41v9`}
              stroke={metal.silver}
              strokeWidth="2.5"
            />
          ))}
        </g>
        <g transform="rotate(5 267 85)">
          <rect
            x="236"
            y="59"
            width="69"
            height="48"
            rx="9"
            fill={metal.face}
            stroke={metal.rim}
          />
          <path
            d="M305 76l14-7v27l-14-6Z"
            fill={metal.face}
            stroke={metal.rim}
          />
          <circle
            cx="269"
            cy="83"
            r="12"
            fill={metal.recess}
            stroke={metal.rim}
          />
          <motion.circle
            cx="269"
            cy="83"
            r="5.5"
            fill={metal.silver}
            variants={cycle(
              { opacity: 0.6 },
              { opacity: [0.45, 0.85, 0.45] },
              { duration: 2.4, repeatDelay: 0.9 }
            )}
          />
        </g>
      </g>
    </>
  )
}

function ClaimPass(metal: Metal): ReactElement {
  return (
    <>
      <path
        d="M19 82h12m145 15h14M47 134h30m5 0h4"
        stroke="#454545"
        strokeDasharray="2 4"
      />
      <g transform="rotate(-8 104 88)" filter={metal.shadow}>
        <Plate
          metal={metal}
          depth={3}
          outline="M42 51h76q0 5 5 6v59q-5 1-5 6H42q-5 0-5-5V97q8-2 8-10t-8-10V56q0-5 5-5Z"
        />
        <path d="M45 58h64m-64 57h65" stroke={metal.rim} strokeWidth="1" />
        <path
          d="m55 76 11-6 11 6v15l-11 7-11-7Z"
          fill={metal.recess}
          stroke={metal.rim}
        />
        <path d="m66 75 5 8-5 9-5-9Z" fill={metal.silver} />
        <text
          x="84"
          y="81"
          fontFamily="monospace"
          fontSize="7"
          letterSpacing="1.1"
          fill="#a4a4a4"
        >
          ADMIT
        </text>
        <text
          x="83"
          y="96"
          fontFamily="monospace"
          fontSize="14"
          letterSpacing=".5"
          fill={metal.silver}
        >
          ONE
        </text>
        <path d="M55 106h42m3 0h8" stroke="#757575" strokeWidth=".8" />
        <path
          d="M120 62v49"
          stroke="#979797"
          strokeWidth="1"
          strokeDasharray="1.4 3.4"
        />
        <motion.g
          variants={cycle(
            { x: 1, y: 0, rotate: 0 },
            {
              x: [1, 1, 0.2, 9, 12, 12, 1],
              y: [0, 0, -0.6, 2, 5, 5, 0],
              rotate: [0, 0, -2, 3, 6, 6, 0],
            },
            {
              duration: 3.9,
              times: [0, 0.18, 0.31, 0.42, 0.58, 0.78, 1],
              repeatDelay: 1.7,
            }
          )}
        >
          <Plate
            metal={metal}
            depth={3}
            outline="M124 57q5-1 5-6h35q5 0 5 5v21q-8 2-8 10t8 10v20q0 5-5 5h-35q0-5-5-6Z"
          />
          <path d="M131 62h28m-28 50h28" stroke={metal.rim} />
          <path
            d="M133 70v28m4-28v28m3-28v28m5-28v28m3-28v28m5-28v28"
            stroke={metal.silver}
            strokeWidth="1.4"
            opacity=".72"
          />
          <text
            x="144"
            y="106"
            fill="#aaa"
            fontSize="6"
            textAnchor="middle"
            fontFamily="monospace"
            letterSpacing="1"
          >
            A-017
          </text>
        </motion.g>
      </g>
    </>
  )
}

function RequestAccess(metal: Metal): ReactElement {
  return (
    <>
      <path d="M24 122h32l8-8m98-60h18" stroke="#444" />
      <g filter={metal.shadow}>
        <Plate
          metal={metal}
          outline="M110 47h36q8 0 12 7l8 15v41l-11 14h-45q-6 0-6-6V53q0-6 6-6Z"
        />
        <rect
          x="112"
          y="56"
          width="43"
          height="59"
          rx="13"
          fill={metal.recess}
          stroke={metal.rim}
        />
        <circle cx="133" cy="83" r="10" fill={metal.face} stroke={metal.rim} />
        <path d="M130 83h6" stroke="#171717" strokeWidth="3" />
        <motion.g
          variants={cycle(
            { x: 0 },
            { x: [0, 6, 6, 0] },
            { duration: 2.4, repeatDelay: 2 }
          )}
        >
          <path
            d="M65 82h54l6 5-6 5h-9v5h-6v-6h-8v4h-7v-5H65Z"
            fill={metal.silver}
            stroke={metal.rim}
          />
          <circle cx="58" cy="87" r="18" fill={metal.face} stroke={metal.rim} />
          <circle cx="53" cy="87" r="6" fill={metal.recess} stroke="#797979" />
        </motion.g>
      </g>
    </>
  )
}

function ImportProject(metal: Metal): ReactElement {
  const timing = { duration: 4.4, repeatDelay: 1.2 }
  return (
    <>
      <g stroke="#484848" strokeWidth=".8">
        <path
          d="M37 112h13m296 0h17M70 140h60m146 0h50"
          strokeDasharray="2 4"
        />
        <path
          d="M122 72c26-31 54-38 94-34 43 3 70 21 79 52"
          strokeDasharray="2.2 4.5"
        />
        <path d="m287 81 8 9 2-13" stroke="#777" />
      </g>
      <g filter={metal.shadow}>
        <path
          d="M69 64h23l8 7h37q5 0 5 5v40H64V70q0-6 5-6Z"
          fill={metal.face}
          stroke={metal.rim}
        />
        <g transform="rotate(-6 96 91)">
          <path
            d="M80 68h35l9 9v31H80Z"
            fill={metal.recess}
            stroke={metal.rim}
          />
          <path d="M86 77h22m-22 6h18" stroke="#777" />
        </g>
        <path
          d="M260 90l10-15h46l17 14v35h-74Z"
          fill={metal.face}
          stroke={metal.rim}
        />
        <path
          d="m262 91 12-12h40l13 12-9 16h-47Z"
          fill={metal.recess}
          stroke={metal.rim}
        />
        <path d="M271 93h48" stroke="#171717" strokeWidth="4" />
        <g transform="translate(106 71)">
          <motion.g
            variants={cycle(
              { x: 91, y: -28, rotate: 3, opacity: 1 },
              {
                x: [0, 0, 45, 104, 166, 189, 189, 189, 0],
                y: [13, 13, -17, -33, -14, 13, 33, 33, 13],
                rotate: [-7, -7, -5, 2, 6, 1, 0, 0, -7],
                opacity: [0, 1, 1, 1, 1, 1, 0, 0, 0],
              },
              {
                ...timing,
                times: [0, 0.07, 0.23, 0.39, 0.54, 0.64, 0.76, 0.91, 1],
              }
            )}
          >
            <Plate
              metal={metal}
              depth={2}
              outline="M-16-16h22l11 10v23q0 3-3 3h-30q-3 0-3-3v-30q0-3 3-3Z"
            />
            <path d="M6-15v10h10" fill={metal.recess} stroke={metal.rim} />
            <path
              d="m-7-2-4 4 4 4m7-8 4 4-4 4"
              stroke={metal.silver}
              strokeWidth="1.4"
            />
            <path d="M-10 12h18" stroke="#797979" />
          </motion.g>
        </g>
        <Plate metal={metal} outline="M58 81h30l8 6h48l-8 36H67q-4 0-5-4Z" />
        <path d="M65 86h20l8 6h43" stroke="#878787" strokeWidth=".8" />
        <text
          x="77"
          y="109"
          fontFamily="monospace"
          fontSize="8"
          letterSpacing="1.2"
          fill="#b1b1b1"
        >
          PROJECT
        </text>
        <Plate
          metal={metal}
          depth={3}
          outline="M256 99q0-3 4-3h15l5 5h30l5-5h17q3 0 3 3l-4 23q-1 5-6 5h-59q-5 0-6-5Z"
        />
        <path d="M268 119h14m3 0h7" stroke="#7c7c7c" />
        <circle
          cx="315"
          cy="113"
          r="7.3"
          fill={metal.recess}
          stroke={metal.rim}
        />
        <motion.path
          d="m311 113 2.7 2.5 5-5.7"
          stroke={metal.silver}
          strokeWidth="1.5"
          variants={cycle(
            { opacity: 0.85 },
            { opacity: [0.12, 0.12, 1, 1, 0.12] },
            { ...timing, times: [0, 0.69, 0.78, 0.9, 1] }
          )}
        />
      </g>
    </>
  )
}

function SubscribeUpdates(metal: Metal): ReactElement {
  return (
    <>
      <path d="M30 124h32m81 0h34" stroke="#414141" />
      <g filter={metal.shadow}>
        <path
          d="m88 122 13-56h6l14 56m-27-18h21m-18-13h15m-20 22 22-21m-18 4 19 16"
          stroke={metal.rim}
          strokeWidth="2.6"
        />
        <Plate metal={metal} outline="M78 122h52l5 8H73Z" />
        <circle cx="104" cy="63" r="7" fill={metal.face} stroke={metal.rim} />
        <circle cx="104" cy="63" r="2.7" fill={metal.silver} />
        {[18, 28, 38].map((r, index) => (
          <motion.path
            key={r}
            d={`M${104 - r * 0.77} ${63 - r * 0.64}q${-r * 0.48} ${r * 0.64} 0 ${r * 1.28}m${r * 1.54} ${-r * 1.28}q${r * 0.48} ${r * 0.64} 0 ${r * 1.28}`}
            stroke={metal.silver}
            strokeWidth="1.4"
            variants={cycle(
              { opacity: 0.56 - index * 0.12 },
              { opacity: [0.15, 0.73, 0.15] },
              { duration: 1.9, delay: index * 0.24, repeatDelay: 1.4 }
            )}
          />
        ))}
      </g>
    </>
  )
}

function LaunchTemplate(metal: Metal): ReactElement {
  return (
    <>
      <path d="M37 69h32l13 11m230 16h42" stroke="#484848" />
      <g filter={metal.shadow}>
        <g transform="rotate(-5 154 94)">
          <Plate
            metal={metal}
            outline="M86 47h119q6 0 6 6v75q0 6-6 6H86q-6 0-6-6V53q0-6 6-6Z"
          />
          <path d="M88 63h115" stroke={metal.rim} />
          <circle cx="92" cy="55" r="2" fill="#999" />
          <rect
            x="90"
            y="72"
            width="45"
            height="48"
            rx="3"
            fill={metal.recess}
          />
          <rect
            x="142"
            y="72"
            width="59"
            height="19"
            rx="3"
            fill={metal.recess}
          />
          <rect
            x="142"
            y="97"
            width="59"
            height="23"
            rx="3"
            fill={metal.recess}
          />
          <path d="m99 107 11-15 7 9 5-4 7 10Z" fill={metal.face} />
          <circle cx="123" cy="84" r="3" fill="#808080" />
        </g>
        <path d="M197 115q54 17 65-33" stroke="#777" strokeDasharray="2 5" />
        <motion.g
          variants={cycle(
            { x: 0, y: 0 },
            { x: [0, 5, 0], y: [0, -3, 0] },
            { duration: 3.2, repeatDelay: 0.8 }
          )}
        >
          <path
            d="m230 70 73-26-24 57-17-16-13 9 2-18Z"
            fill={metal.face}
            stroke={metal.rim}
          />
          <path
            d="m251 76 47-28-36 37-13 9Z"
            fill={metal.recess}
            stroke={metal.rim}
          />
          <path d="m235 70 16 6 47-28" stroke={metal.silver} opacity=".65" />
        </motion.g>
      </g>
    </>
  )
}

function RedeemVoucher(metal: Metal): ReactElement {
  return (
    <>
      <path d="M33 123h21m107-68h18" stroke="#454545" strokeDasharray="2 4" />
      <g transform="rotate(-12 104 90)" filter={metal.shadow}>
        <Plate
          metal={metal}
          outline="M51 65h76v50H51q-4 0-4-4v-16q9-5 0-10V69q0-4 4-4Z"
        />
        <path d="M56 73h59v34H56" stroke="#606060" />
        <circle
          cx="75"
          cy="83"
          r="3.5"
          stroke={metal.silver}
          strokeWidth="1.6"
        />
        <circle
          cx="88"
          cy="98"
          r="3.5"
          stroke={metal.silver}
          strokeWidth="1.6"
        />
        <path d="m73 99 17-18" stroke={metal.silver} strokeWidth="1.6" />
        <motion.g
          variants={cycle(
            { x: 0 },
            { x: [0, 4, 4, 0] },
            { duration: 2.6, repeatDelay: 1.3 }
          )}
        >
          <Plate
            metal={metal}
            outline="M130 65h22q4 0 4 4v16q-9 5 0 10v16q0 4-4 4h-22Z"
          />
          <path d="M134 70v40" stroke="#7b7b7b" strokeDasharray="2 3" />
          <path
            d="M140 77h9m-9 4h9m-9 4h6m-6 6h9m-9 3h9m-9 6h7"
            stroke={metal.rim}
            strokeWidth="1.5"
          />
        </motion.g>
      </g>
    </>
  )
}

function SendFeedback(metal: Metal): ReactElement {
  return (
    <>
      <path d="M29 118h19m114-60h16" stroke="#484848" />
      <g filter={metal.shadow}>
        <Plate
          metal={metal}
          outline="M64 55h73q7 0 7 7v41q0 7-7 7h-38l-19 16v-16H64q-7 0-7-7V62q0-7 7-7Z"
        />
        <path
          d="M69 69h48m-48 8h32m-32 9h19"
          stroke="#878787"
          strokeWidth="1.5"
        />
        <path d="M94 96q5-9 6-2t7-2q1 5 5 3" stroke={metal.silver} />
        <motion.g
          variants={cycle(
            { x: 0, y: 0 },
            { x: [0, 3, 6, 0], y: [0, -2, 0, 0] },
            { duration: 2.6, repeatDelay: 1.7 }
          )}
        >
          <path
            d="m109 97 5-13 35-34q3-3 7 1l2 2q2 3-1 6l-35 34Z"
            fill={metal.face}
            stroke={metal.rim}
          />
          <path d="m109 97 5-13 8 9Z" fill={metal.silver} />
          <path d="m143 57 8 8m-34 17 23-23" stroke="#838383" />
        </motion.g>
      </g>
    </>
  )
}

function SharePreview(metal: Metal): ReactElement {
  return (
    <>
      <path
        d="M37 86h32m93 55h29m115-77h38"
        stroke="#484848"
        strokeDasharray="2 5"
      />
      <g filter={metal.shadow}>
        <Plate
          metal={metal}
          outline="M82 47h126q7 0 7 7v70q0 6-7 6H82q-7 0-7-6V54q0-7 7-7Z"
        />
        <rect
          x="82"
          y="55"
          width="126"
          height="67"
          rx="4"
          fill={metal.recess}
        />
        <circle cx="176" cy="73" r="8" fill={metal.face} stroke={metal.rim} />
        <path
          d="m85 111 35-30 28 23 19-15 38 27H85Z"
          fill={metal.face}
          stroke={metal.rim}
        />
        <path d="m89 109 31-25 13 11" stroke="#909090" opacity=".6" />
        <g transform="rotate(4 278 100)">
          <Plate
            metal={metal}
            outline="M251 73h61q6 0 6 6v38q0 6-6 6h-61q-6 0-6-6V79q0-6 6-6Z"
          />
          <circle cx="266" cy="91" r="5" fill={metal.silver} />
          <path
            d="M256 107q1-8 10-8t10 8Z"
            fill={metal.face}
            stroke={metal.rim}
          />
          <path d="M283 89h23m-23 6h14m-14 8h18" stroke="#929292" />
        </g>
        <motion.path
          d="M185 93q17-32 65-28m-9-7 11 7-10 7"
          stroke={metal.silver}
          strokeWidth="1.7"
          variants={cycle(
            { opacity: 0.75 },
            { opacity: [0.55, 0.95, 0.55] },
            { duration: 2.2, repeatDelay: 1.5 }
          )}
        />
      </g>
    </>
  )
}

export const actionIllustrations = {
  "start-sandbox": { width: 400, Drawing: StartSandbox },
  "join-waitlist": { width: 208, Drawing: JoinWaitlist },
  "download-kit": { width: 208, Drawing: DownloadKit },
  "book-walkthrough": { width: 400, Drawing: BookWalkthrough },
  "claim-pass": { width: 208, Drawing: ClaimPass },
  "request-access": { width: 208, Drawing: RequestAccess },
  "import-project": { width: 400, Drawing: ImportProject },
  "subscribe-updates": { width: 208, Drawing: SubscribeUpdates },
  "launch-template": { width: 400, Drawing: LaunchTemplate },
  "redeem-voucher": { width: 208, Drawing: RedeemVoucher },
  "send-feedback": { width: 208, Drawing: SendFeedback },
  "share-preview": { width: 400, Drawing: SharePreview },
} satisfies Record<string, Illustration>

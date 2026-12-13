import * as motion from "motion/react-client"
import type { ReactElement } from "react"

import {
  Plate,
  cycle,
  type Illustration,
  type Metal,
} from "@/registry/components/graphite/materials"

function KeyboardShortcut(metal: Metal): ReactElement {
  const cap = "M6 0h37q6 0 8 7l4 30q1 7-6 8H5q-7 0-6-7L1 7q1-7 5-7Z"
  return (
    <>
      <path
        d="M17 112h23m124-48h26M47 132l116-12"
        stroke="#434343"
        strokeDasharray="2 5"
      />
      <g transform="translate(43 63) rotate(-6 61 25)">
        <rect
          x="-5"
          y="7"
          width="132"
          height="49"
          rx="10"
          fill={metal.recess}
          stroke={metal.rim}
        />
        <g filter={metal.shadow}>
          {[3, 66].map((x, index) => (
            <g key={x} transform={`translate(${x} 0)`}>
              <motion.g
                variants={cycle(
                  { y: 0 },
                  { y: [0, 0, 3, 3, 0] },
                  { duration: 1.25, delay: index * 0.19, repeatDelay: 3.4 }
                )}
              >
                <Plate outline={cap} metal={metal} depth={5} />
                <rect
                  x="4"
                  y="2"
                  width="44"
                  height="34"
                  rx="6"
                  fill={metal.face}
                  stroke={metal.rim}
                  strokeWidth=".65"
                />
                {index === 0 ? (
                  <path
                    d="M22 14h8v9h-8Zm0 0h-3a3 3 0 1 1 3-3Zm8 0v-3a3 3 0 1 1 3 3Zm0 9h3a3 3 0 1 1-3 3Zm-8 0v3a3 3 0 1 1-3-3Z"
                    stroke={metal.silver}
                    strokeWidth="1.8"
                  />
                ) : (
                  <path
                    d="M21 10v18m12-18-12 11m5-5 8 12"
                    stroke={metal.silver}
                    strokeWidth="2"
                  />
                )}
                <path d="M11 40h22" stroke="#696969" opacity=".5" />
              </motion.g>
            </g>
          ))}
        </g>
      </g>
    </>
  )
}

function CommandPalette(metal: Metal): ReactElement {
  return (
    <>
      <path
        d="M18 64h13m146 47h15M90 140h29"
        stroke="#4b4b4b"
        strokeDasharray="2 4"
      />
      <g filter={metal.shadow}>
        <rect
          x="38"
          y="43"
          width="132"
          height="90"
          rx="13"
          fill={metal.face}
          stroke={metal.rim}
        />
        <rect
          x="43"
          y="48"
          width="122"
          height="80"
          rx="9"
          fill={metal.recess}
        />
        <circle cx="56" cy="62" r="4" stroke={metal.silver} strokeWidth="1.5" />
        <path d="m59 65 4 4m8-6h26" stroke="#a2a2a2" strokeWidth="1.4" />
        <path d="M49 77h110" stroke="#434343" />
        <motion.rect
          x="49"
          y="81"
          width="110"
          height="16"
          rx="4"
          fill={metal.face}
          stroke={metal.rim}
          strokeWidth=".6"
          variants={cycle(
            { y: 0 },
            { y: [0, 0, 21, 21, 0] },
            { duration: 3.8, repeatDelay: 1.2 }
          )}
        />
        {[89, 110].map((y, index) => (
          <g key={y}>
            <path
              d={`M55 ${y - 3}l4 3-4 3`}
              stroke="#929292"
              strokeWidth="1.2"
            />
            <path
              d={`M65 ${y}h${index ? 30 : 42}`}
              stroke="#858585"
              strokeWidth="2"
            />
            <path d={`M142 ${y - 3}v4h-6m2-2-2 2 2 2`} stroke="#797979" />
          </g>
        ))}
      </g>
    </>
  )
}

function SharedCursor(metal: Metal): ReactElement {
  const pointer = "M0 0q-1-2 1-1l27 14q2 2-1 3l-10 2-4 10q-1 3-3 0Z"
  return (
    <>
      <path
        d="M29 113q11-27 36-19m78-47q24 0 37 22"
        stroke="#4c4c4c"
        strokeDasharray="2 4"
      />
      <g transform="rotate(-6 103 83)">
        <rect
          x="62"
          y="53"
          width="81"
          height="56"
          rx="2"
          fill={metal.recess}
          stroke="#707070"
          strokeDasharray="3 3"
        />
        <path
          d="m85 81 14-13 18 15-14 13Z"
          fill={metal.face}
          stroke={metal.rim}
        />
        {[
          [62, 53],
          [143, 53],
          [62, 109],
          [143, 109],
        ].map(([x, y]) => (
          <rect
            key={`${x}-${y}`}
            x={x - 2}
            y={y - 2}
            width="4"
            height="4"
            rx=".5"
            fill="#8b8b8b"
            stroke="#303030"
          />
        ))}
      </g>
      <g transform="translate(134 98)" filter={metal.shadow}>
        <motion.g
          variants={cycle(
            { x: 0, y: 0 },
            { x: [0, -8, -8, 0], y: [0, -4, -4, 0] },
            { duration: 3.2, repeatDelay: 1.7 }
          )}
        >
          <Plate
            outline={pointer}
            metal={metal}
            fill={metal.silver}
            depth={2}
          />
        </motion.g>
      </g>
      <g transform="translate(62 65) rotate(162)" filter={metal.shadow}>
        <Plate outline={pointer} metal={metal} depth={2} />
      </g>
    </>
  )
}

function TeamDirectory(metal: Metal): ReactElement {
  return (
    <>
      <path d="M43 43h314M43 138h314" stroke="#404040" strokeDasharray="1 5" />
      <rect
        x="56"
        y="48"
        width="288"
        height="5"
        rx="2.5"
        fill={metal.face}
        stroke={metal.rim}
        strokeWidth=".65"
      />
      {[105, 200, 295].map((x, index) => (
        <g key={x} transform={`translate(${x} 49)`}>
          <g filter={metal.shadow} transform={`rotate(${(index - 1) * 4})`}>
            <rect
              x="-32"
              y="11"
              width="64"
              height="79"
              rx="8"
              fill={index === 1 ? metal.face : metal.recess}
              stroke={metal.rim}
            />
            <rect x="-8" y="16" width="16" height="3" rx="1.5" fill="#222" />
            <path
              d="M-3 17V3q0-5 4-5t4 5v9"
              stroke="#929292"
              strokeWidth="2.3"
            />
            <circle
              cy="43"
              r="15"
              fill={metal.recess}
              stroke={metal.rim}
              strokeWidth=".7"
            />
            <circle cy="39" r="4.3" fill="#999" />
            <path d="M-8 50q1-8 8-8t8 8q-7 6-16 0Z" fill="#747474" />
            <path d="M-14 68h28m-23 7H9" stroke="#777" strokeWidth="1.6" />
            <motion.circle
              cx="23"
              cy="80"
              r="2.2"
              fill={metal.silver}
              variants={cycle(
                { opacity: 0.3 },
                { opacity: [0.3, 0.9, 0.3] },
                { duration: 1.6, delay: 0.45 * index, repeatDelay: 2.7 }
              )}
            />
          </g>
        </g>
      ))}
    </>
  )
}

function VersionStack(metal: Metal): ReactElement {
  const sheet = "M5 0h61l13 13v65q0 6-6 6H5q-5 0-5-5V6q0-6 5-6Z"
  return (
    <>
      <path
        d="M37 96h46m232 0h48M78 136h245"
        stroke="#454545"
        strokeDasharray="2 5"
      />
      {[114, 151, 188].map((x, index) => (
        <g
          key={x}
          transform={`translate(${x} ${57 - index * 6}) rotate(${(index - 1) * 7} 39 42)`}
        >
          <motion.g
            filter={metal.shadow}
            variants={cycle(
              { x: 0 },
              { x: [0, (index - 1) * 5, 0] },
              { duration: 3.4, repeatDelay: 1.8 }
            )}
          >
            <Plate
              outline={sheet}
              metal={metal}
              fill={index === 2 ? metal.face : metal.recess}
              depth={2}
            />
            <path d="M64 2v9q0 4 4 4h9" stroke={metal.rim} fill="#393939" />
            <path
              d="M11 54h43m-43 6h30m-30 6h36"
              stroke="#747474"
              strokeWidth="1.2"
            />
            <g stroke={index === 2 ? "#bcbcbc" : "#737373"} strokeWidth="2.5">
              {Array.from({ length: index + 1 }, (_, tick) => (
                <path key={tick} d={`M${12 + tick * 5} 16v8`} />
              ))}
            </g>
            <path d="M11 43h56" stroke={metal.rim} strokeWidth=".75" />
          </motion.g>
        </g>
      ))}
    </>
  )
}

function CommentThread(metal: Metal): ReactElement {
  return (
    <>
      <path
        d="M35 103v13q0 10 11 10h23m71-88h18q8 0 8 8v6"
        stroke="#494949"
        strokeDasharray="2 4"
      />
      <g filter={metal.shadow}>
        <Plate
          metal={metal}
          outline="M49 44h77q9 0 9 10v33q0 10-10 10H74l-17 13V97h-8q-10 0-10-10V54q0-10 10-10Z"
        />
        <path
          d="M52 61h41m-41 9h60m-60 9h28"
          stroke="#8a8a8a"
          strokeWidth="1.7"
        />
        <Plate
          metal={metal}
          fill={metal.recess}
          outline="M93 82h61q10 0 10 10v21q0 10-10 10h-5v11l-16-11H93q-10 0-10-10V92q0-10 10-10Z"
        />
        {[108, 123, 138].map((x, index) => (
          <motion.circle
            key={x}
            cx={x}
            cy="103"
            r="3.2"
            fill={metal.silver}
            variants={cycle(
              { opacity: 0.6 },
              { opacity: [0.6, 1, 0.6], cy: [103, 101, 103] },
              { duration: 1, delay: index * 0.18, repeatDelay: 2.1 }
            )}
          />
        ))}
      </g>
    </>
  )
}

function InviteLink(metal: Metal): ReactElement {
  return (
    <>
      <path
        d="M24 91h16m127 0h18M69 40l6 9m64 79 6 10"
        stroke="#494949"
        strokeDasharray="2 4"
      />
      <g transform="rotate(-32 104 88)" filter={metal.shadow}>
        <g strokeWidth="10" fill="none">
          <rect
            x="40"
            y="72"
            width="66"
            height="32"
            rx="16"
            stroke="#202020"
            transform="translate(0 3)"
          />
          <rect
            x="40"
            y="72"
            width="66"
            height="32"
            rx="16"
            stroke={metal.face}
          />
          <rect
            x="98"
            y="72"
            width="66"
            height="32"
            rx="16"
            stroke="#202020"
            transform="translate(0 3)"
          />
          <rect
            x="98"
            y="72"
            width="66"
            height="32"
            rx="16"
            stroke={metal.face}
          />
          <path
            d="M78 76h49q9 0 9 11t-9 11H78q-9 0-9-11t9-11Z"
            stroke={metal.silver}
            strokeWidth="6"
          />
          <path d="M97 79a16 16 0 0 1 4 14" stroke="#4c4c4c" strokeWidth="9" />
        </g>
        <motion.path
          d="M53 70h18m68 0h11"
          stroke="#aaa"
          variants={cycle(
            { opacity: 0.18 },
            { opacity: [0.18, 0.76, 0.18] },
            { duration: 2.6, repeatDelay: 1.5 }
          )}
        />
      </g>
    </>
  )
}

function DraftAutosave(metal: Metal): ReactElement {
  return (
    <>
      <path d="M41 135h97m14-84h18" stroke="#454545" strokeDasharray="1 4" />
      <g transform="rotate(-6 95 88)" filter={metal.shadow}>
        <Plate
          outline="M65 37h54l16 17v71q0 6-7 6H65q-7 0-7-7V44q0-7 7-7Z"
          metal={metal}
        />
        <path
          d="M117 39v13q0 4 4 4h12"
          fill={metal.recess}
          stroke={metal.rim}
        />
        <path
          d="M71 64h27m-27 9h46m-46 9h36"
          stroke="#898989"
          strokeWidth="1.6"
        />
        <path
          d="M73 109q5-11 9-7 3 4 4 1 3-7 6-3t10 0"
          stroke="#a4a4a4"
          strokeWidth="1.3"
        />
      </g>
      <g transform="translate(122 89) rotate(38)">
        <motion.g
          filter={metal.shadow}
          variants={cycle(
            { x: 0, y: 0 },
            { x: [0, 4, 8, 0], y: [0, -3, -1, 0] },
            { duration: 2.8, repeatDelay: 1.6 }
          )}
        >
          <rect
            x="-4"
            y="-28"
            width="8"
            height="45"
            rx="3"
            fill={metal.silver}
            stroke={metal.rim}
          />
          <path
            d="M-4 15H4l-3 10H-1Z"
            fill={metal.face}
            stroke={metal.rim}
            strokeWidth=".7"
          />
          <path d="M-2-21h4" stroke="#797979" />
        </motion.g>
      </g>
    </>
  )
}

function ApprovalFlow(metal: Metal): ReactElement {
  return (
    <>
      <path
        d="M44 118h56l16 12h160l17-12h63"
        stroke="#444"
        strokeDasharray="2 4"
      />
      <path d="M94 92h63m84 0h51" stroke="#525252" />
      <g filter={metal.shadow}>
        <g transform="rotate(-7 87 92)">
          <Plate
            metal={metal}
            outline="M66 60h29l11 11v48H66q-4 0-4-4V64q0-4 4-4Z"
          />
          <path
            d="M92 62v9h11M71 83h25m-25 9h18m-18 9h22"
            stroke="#818181"
            strokeWidth="1.3"
          />
        </g>
        <rect
          x="152"
          y="102"
          width="88"
          height="13"
          rx="6"
          fill={metal.recess}
          stroke={metal.rim}
        />
        <rect x="160" y="101" width="72" height="4" rx="2" fill="#6b6b6b" />
        <motion.g
          variants={cycle(
            { y: 0 },
            { y: [0, 0, 8, 8, 0] },
            { duration: 1.6, repeatDelay: 2.9 }
          )}
        >
          <Plate
            metal={metal}
            outline="M184 65q-9-4-9-11 0-13 21-13t21 13q0 7-9 11l-3 12q0 3 4 4l15 4q5 1 5 6v4h-66v-4q0-5 5-6l15-4q4-1 4-4Z"
          />
          <path d="M181 54q2-7 14-7" stroke="#979797" strokeWidth="1.2" />
          <path d="M166 92h60" stroke="#888" />
        </motion.g>
        <circle cx="308" cy="92" r="20" fill={metal.face} stroke={metal.rim} />
        <circle
          cx="308"
          cy="92"
          r="14"
          fill={metal.recess}
          stroke={metal.rim}
          strokeWidth=".7"
        />
        <path d="m301 92 5 5 9-11" stroke={metal.silver} strokeWidth="2.4" />
      </g>
      <path d="m131 89 4 3-4 3m130-6 4 3-4 3" stroke="#747474" />
    </>
  )
}

function AttachmentTray(metal: Metal): ReactElement {
  return (
    <>
      <path
        d="M41 136h126M84 36v11m47-17v10"
        stroke="#454545"
        strokeDasharray="2 4"
      />
      <g filter={metal.shadow}>
        <path
          d="m42 100 14-29q2-4 8-4h81q5 0 7 4l14 29Z"
          fill={metal.face}
          stroke={metal.rim}
        />
        <path
          d="m49 101 12-25h85l13 25Z"
          fill={metal.recess}
          stroke="#363636"
        />
        <g transform="translate(110 70) rotate(25)">
          <motion.g
            variants={cycle(
              { y: 0 },
              { y: [0, -5, 0] },
              { duration: 3.3, repeatDelay: 1.4 }
            )}
          >
            <path
              d="M-12 9v-24a12 12 0 0 1 24 0v38a8 8 0 0 1-16 0v-36a4 4 0 0 1 8 0v29"
              stroke="#252525"
              strokeWidth="5"
              transform="translate(0 2)"
            />
            <path
              d="M-12 9v-24a12 12 0 0 1 24 0v38a8 8 0 0 1-16 0v-36a4 4 0 0 1 8 0v29"
              stroke={metal.silver}
              strokeWidth="3.3"
            />
          </motion.g>
        </g>
        <Plate
          metal={metal}
          outline="M42 99h38q3 0 4 3l4 6h31l5-7q1-2 4-2h38l-6 21q-2 5-7 5H55q-6 0-8-5Z"
        />
        <path d="M93 117h21" stroke="#868686" strokeWidth="1.5" />
      </g>
    </>
  )
}

function CalendarSlot(metal: Metal): ReactElement {
  return (
    <>
      <path
        d="M32 74h14m118 28h18M78 141h46"
        stroke="#484848"
        strokeDasharray="2 4"
      />
      <g transform="rotate(-4 104 86)" filter={metal.shadow}>
        <rect
          x="55"
          y="47"
          width="98"
          height="84"
          rx="10"
          fill={metal.face}
          stroke={metal.rim}
        />
        <rect
          x="59"
          y="66"
          width="90"
          height="59"
          rx="5"
          fill={metal.recess}
          stroke={metal.rim}
          strokeWidth=".6"
        />
        {[76, 132].map((x) => (
          <g key={x}>
            <circle cx={x} cy="53" r="4" fill="#242424" />
            <rect
              x={x - 2}
              y="38"
              width="4"
              height="16"
              rx="2"
              fill={metal.silver}
            />
          </g>
        ))}
        {[77, 97, 117, 137].map((x) =>
          [81, 95, 109].map((y) => (
            <rect
              key={`${x}-${y}`}
              x={x - 4}
              y={y - 2}
              width="8"
              height="4"
              rx="1"
              fill="#636363"
            />
          ))
        )}
        <motion.g
          variants={cycle(
            { x: 0 },
            { x: [0, 0, 20, 20, 0] },
            { duration: 4.2, repeatDelay: 2 }
          )}
        >
          <rect
            x="86"
            y="88"
            width="21"
            height="14"
            rx="4"
            fill={metal.face}
            stroke={metal.silver}
            strokeWidth="1"
          />
          <path d="m93 95 2 2 5-5" stroke={metal.silver} strokeWidth="1.4" />
        </motion.g>
      </g>
    </>
  )
}

function NotificationBell(metal: Metal): ReactElement {
  return (
    <>
      <path
        d="M104 23v8m0 113v9M39 89h10m110 0h10"
        stroke="#484848"
        strokeDasharray="2 4"
      />
      <g filter={metal.shadow}>
        <circle cx="104" cy="44" r="7" fill={metal.face} stroke={metal.rim} />
        <g transform="translate(104 46)">
          <motion.g
            variants={cycle(
              { rotate: 0 },
              { rotate: [0, -4, 3, -1, 0] },
              { duration: 1.4, repeatDelay: 3.5 }
            )}
            style={{ originX: "0px", originY: "0px" }}
          >
            <circle cy="72" r="8" fill={metal.silver} />
            <Plate
              metal={metal}
              outline="M-35 63q9-10 9-30 0-28 26-28t26 28q0 20 9 30l2 4q1 4-3 5h-68q-4-1-3-5Z"
            />
            <path d="M-18 35q0-16 11-21" stroke="#9b9b9b" strokeWidth="1.25" />
            <path d="M-31 65q30 3 62 0" stroke={metal.rim} />
          </motion.g>
        </g>
      </g>
      <motion.path
        d="M62 60q-8 10-8 21m92-21q8 10 8 21"
        stroke="#888"
        strokeWidth="1.3"
        variants={cycle(
          { opacity: 0.2 },
          { opacity: [0.2, 0.7, 0.2] },
          { duration: 1.4, repeatDelay: 3.5 }
        )}
      />
    </>
  )
}

function TaskBoard(metal: Metal): ReactElement {
  return (
    <>
      <path
        d="M42 86h16m283 0h18M115 144h170"
        stroke="#474747"
        strokeDasharray="2 6"
      />
      <g filter={metal.shadow}>
        <rect
          x="68"
          y="40"
          width="264"
          height="95"
          rx="12"
          fill={metal.face}
          stroke={metal.rim}
        />
        {[77, 162, 247].map((x, index) => (
          <g key={x}>
            <rect
              x={x}
              y="48"
              width="76"
              height="78"
              rx="5"
              fill={metal.recess}
              stroke="#393939"
            />
            <circle
              cx={x + 9}
              cy="59"
              r="2.3"
              fill={index === 2 ? "#a4a4a4" : "#727272"}
            />
            <path
              d={`M${x + 16} 59h${20 + index * 3}`}
              stroke="#737373"
              strokeWidth="1.8"
            />
            <rect
              x={x + 6}
              y="70"
              width="63"
              height="18"
              rx="4"
              fill={metal.face}
              stroke={metal.rim}
              strokeWidth=".7"
            />
            <path
              d={`M${x + 13} 79h${25 - index * 3}`}
              stroke="#919191"
              strokeWidth="1.2"
            />
          </g>
        ))}
        <motion.g
          variants={cycle(
            { x: 0, y: 0 },
            { x: [0, 0, 85, 85, 0], y: [0, -3, -3, 0, 0] },
            { duration: 4.3, repeatDelay: 2.4 }
          )}
        >
          <rect
            x="83"
            y="95"
            width="63"
            height="20"
            rx="4"
            fill={metal.face}
            stroke="#858585"
            strokeWidth=".85"
          />
          <path d="M91 102h28m-28 5h16" stroke={metal.silver} strokeWidth="1" />
          <circle cx="137" cy="105" r="2" fill="#797979" />
        </motion.g>
      </g>
    </>
  )
}

function WorkspaceSearch(metal: Metal): ReactElement {
  return (
    <>
      <path
        d="M44 90h26m257 0h29M90 143h211"
        stroke="#474747"
        strokeDasharray="2 5"
      />
      <g filter={metal.shadow}>
        <g transform="rotate(-6 203 86)">
          <Plate
            metal={metal}
            outline="M93 50h51l11 9h142q7 0 7 7v51q0 8-8 8H94q-8 0-8-8V58q0-8 7-8Z"
          />
          {[103, 170, 237].map((x, index) => (
            <g key={x}>
              <rect
                x={x}
                y="71"
                width="53"
                height="40"
                rx="5"
                fill={metal.recess}
                stroke={metal.rim}
                strokeWidth=".7"
              />
              <path
                d={`M${x + 8} 82h${18 + index * 3}m-${18 + index * 3} 7h34m-34 7h21`}
                stroke="#777"
                strokeWidth="1.3"
              />
            </g>
          ))}
        </g>
        <motion.g
          variants={cycle(
            { x: 0 },
            { x: [0, 9, 9, 0] },
            { duration: 3.7, repeatDelay: 1.4 }
          )}
        >
          <path d="m221 103 23 23" stroke="#252525" strokeWidth="12" />
          <path d="m221 103 23 23" stroke={metal.face} strokeWidth="8" />
          <circle
            cx="202"
            cy="85"
            r="28"
            fill={metal.face}
            stroke={metal.rim}
          />
          <circle
            cx="202"
            cy="85"
            r="22.5"
            fill={metal.recess}
            stroke={metal.silver}
            strokeWidth=".8"
          />
          <path
            d="M187 81h26m-26 7h18m-18 6h23"
            stroke="#aeaeae"
            strokeWidth="1.7"
          />
          <path d="M184 78q4-10 14-12" stroke="#898989" strokeWidth="1.1" />
        </motion.g>
      </g>
    </>
  )
}

export const workspaceIllustrations = {
  "keyboard-shortcut": { width: 208, Drawing: KeyboardShortcut },
  "command-palette": { width: 208, Drawing: CommandPalette },
  "shared-cursor": { width: 208, Drawing: SharedCursor },
  "team-directory": { width: 400, Drawing: TeamDirectory },
  "version-stack": { width: 400, Drawing: VersionStack },
  "comment-thread": { width: 208, Drawing: CommentThread },
  "invite-link": { width: 208, Drawing: InviteLink },
  "draft-autosave": { width: 208, Drawing: DraftAutosave },
  "approval-flow": { width: 400, Drawing: ApprovalFlow },
  "attachment-tray": { width: 208, Drawing: AttachmentTray },
  "calendar-slot": { width: 208, Drawing: CalendarSlot },
  "notification-bell": { width: 208, Drawing: NotificationBell },
  "task-board": { width: 400, Drawing: TaskBoard },
  "workspace-search": { width: 400, Drawing: WorkspaceSearch },
} satisfies Record<string, Illustration>

import * as motion from "motion/react-client"
import type { ReactElement } from "react"

import {
  Contact,
  Plate,
  cycle,
  type Illustration,
  type Metal,
} from "@/registry/components/graphite/materials"

function Engraving({
  x,
  y,
  children,
}: {
  x: number
  y: number
  children: string
}): ReactElement {
  return (
    <text
      x={x}
      y={y}
      fill="#a2a2a2"
      textAnchor="middle"
      fontFamily="monospace"
      fontSize="6.4"
      letterSpacing="1"
    >
      {children}
    </text>
  )
}

function ApiGateway(metal: Metal): ReactElement {
  return (
    <>
      <g stroke="#3d3d3d">
        <path d="M21 92h24m311-1h23M200 23v10m0 112v11M104 40h27l13 13m112 70 12 12h25" />
        <path d="M68 39h27m213 99h28" strokeDasharray="1 4" />
      </g>
      <path
        d="M68 61h46q9 0 15 7l11 12h31M68 91h97M68 119h42q11 0 18-8l10-11h30M233 78h29l17-18h50M233 98h27l19 19h50"
        stroke="#151515"
        strokeWidth="4"
      />
      <path
        d="M68 60h46q9 0 15 7l11 12h31M68 90h97M68 118h42q11 0 18-8l10-11h30M233 77h29l17-18h50M233 97h27l19 19h50"
        stroke="#585858"
        strokeWidth="1.5"
      />
      {[
        ["GET", 60],
        ["PUT", 90],
        ["POST", 118],
      ].map(([name, y]) => (
        <g key={name} transform={`translate(66 ${y})`}>
          <rect x="-19" y="-6" width="38" height="15" rx="7.5" fill="#1a1a1a" />
          <rect
            x="-19"
            y="-8"
            width="38"
            height="15"
            rx="7.5"
            fill={metal.face}
            stroke={metal.rim}
          />
          <Engraving x={0} y={2}>
            {String(name)}
          </Engraving>
        </g>
      ))}
      {[59, 116].map((y) => (
        <Contact key={y} x={329} y={y} radius={8} metal={metal} />
      ))}
      <g filter={metal.shadow}>
        <Plate
          outline="M173 47h54l14 14v50l-15 16h-53l-14-15V62Z"
          metal={metal}
        />
        <circle
          cx="200"
          cy="87"
          r="28"
          fill={metal.recess}
          stroke={metal.rim}
        />
        <g transform="translate(200 87)">
          <motion.g
            variants={cycle(
              { rotate: 0 },
              { rotate: [0, 18, 18, 0] },
              { duration: 3.9, repeatDelay: 1.4 }
            )}
          >
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <path
                key={deg}
                transform={`rotate(${deg})`}
                d="M-4-21q11-2 18 7L5-6l-8-1 8-8Z"
                fill={metal.face}
                stroke={metal.rim}
                strokeWidth=".7"
              />
            ))}
          </motion.g>
        </g>
        <circle cx="200" cy="87" r="4.5" fill={metal.silver} />
      </g>
    </>
  )
}

function WebhookRelay(metal: Metal): ReactElement {
  return (
    <>
      <path d="M22 112h13m133-31h18M67 31l-4-7m95 112 7 8" stroke="#414141" />
      <g transform="rotate(-19 104 88)" filter={metal.shadow}>
        <path
          d="M65 106q-8-1-14 7l-8 11q-5 7-12 5"
          stroke="#141414"
          strokeWidth="8"
        />
        <path
          d="M65 104q-8-1-14 7l-8 11q-5 7-12 5"
          stroke={metal.face}
          strokeWidth="6"
        />
        <Plate
          outline="M65 94h16l18-8v34l-18-8H65q-6 0-6-6v-6q0-6 6-6Z"
          metal={metal}
        />
        <Plate
          outline="m99 87 27-23q3-3 5 1v65q-1 4-5 1l-27-12Z"
          metal={metal}
        />
        <ellipse
          cx="131"
          cy="98"
          rx="7"
          ry="34"
          fill={metal.recess}
          stroke={metal.rim}
        />
        <path d="M135 90q11 7 0 16" stroke={metal.silver} strokeWidth="1.9" />
        <path d="M71 98v9m4-9v9" stroke="#797979" />
        {[0, 1, 2].map((i) => (
          <motion.path
            key={i}
            d={`M${142 + i * 8} ${88 - i * 6}q${8 + i * 4} ${10 + i * 6} 0 ${20 + i * 12}`}
            stroke={i === 0 ? metal.silver : "#747474"}
            variants={cycle(
              { opacity: 0.38 },
              { opacity: [0.25, 0.82, 0.25] },
              { duration: 2.3, delay: i * 0.25, repeatDelay: 1.8 }
            )}
          />
        ))}
      </g>
    </>
  )
}

function AdapterPlug(metal: Metal): ReactElement {
  return (
    <>
      <path
        d="M38 135q3-19 21-23l29-7m43-50 24-1q14 0 19-14"
        stroke="#191919"
        strokeWidth="8"
      />
      <path
        d="M38 135q3-19 21-23l29-7m43-50 24-1q14 0 19-14"
        stroke={metal.face}
        strokeWidth="5"
      />
      <g transform="rotate(-30 104 87)" filter={metal.shadow}>
        <Plate outline="M47 76h12v23H47q-4 0-4-4V80q0-4 4-4Z" metal={metal} />
        <motion.g
          variants={cycle(
            { x: 0 },
            { x: [0, 7, 7, 0] },
            { duration: 3.8, repeatDelay: 1.6 }
          )}
        >
          <Plate
            outline="M63 63h28q6 0 6 6v34q0 6-6 6H63l-9-10V74Z"
            metal={metal}
          />
          <path d="M97 72h14v7H97m0 14h14v7H97" fill={metal.silver} />
          <path d="M63 75v21m5-24v26" stroke="#292929" strokeWidth="2" />
        </motion.g>
        <Plate
          outline="M123 62h18l15 11v24l-15 12h-18q-4 0-4-5V67q0-5 4-5Z"
          metal={metal}
        />
        <path
          d="M119 66q9 4 9 20t-9 19"
          fill={metal.recess}
          stroke={metal.rim}
        />
        <path d="M140 76v20m4-18v16" stroke="#5f5f5f" strokeWidth="1.5" />
      </g>
      <path d="m69 43 6-4m70 97 6-4M31 94h8m131-10h9" stroke="#484848" />
    </>
  )
}

function QueueBuffer(metal: Metal): ReactElement {
  return (
    <>
      <path
        d="M27 123h12l12 10h109m-128-20h9m92-71h22l11 10"
        stroke="#414141"
      />
      <g filter={metal.shadow}>
        <Plate
          outline="m39 100 26-21h98l9 9v18l-23 20H47l-8-8Z"
          metal={metal}
        />
        <path d="m45 99 22-16h87l-18 16Z" fill={metal.recess} stroke="#333" />
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(${54 + i * 23} 0)`}>
            <motion.g
              variants={cycle(
                { y: 0 },
                { y: [0, -4, 0] },
                { duration: 1.9, delay: i * 0.22, repeatDelay: 2.5 }
              )}
            >
              <Plate
                outline="m0 94 3-40q0-4 4-6l11-6q4-2 4 2l-3 42q0 4-3 6l-12 7q-4 2-4-5Z"
                metal={metal}
                depth={2}
              />
              <path d="m8 57 8-4m-9 11 6-3" stroke="#8d8d8d" />
            </motion.g>
          </g>
        ))}
        <path d="M60 112h47" stroke="#262626" strokeWidth="4" />
        <path d="M61 111h29" stroke="#737373" strokeWidth="1.5" />
        <circle cx="133" cy="112" r="1.8" fill={metal.silver} />
      </g>
    </>
  )
}

function TrafficSplitter(metal: Metal): ReactElement {
  const track =
    "M40 88h131q22 0 41-12l44-27q12-7 29-7h63M171 88q22 0 41 12l44 27q12 7 29 7h63"
  return (
    <>
      <path
        d="M24 72h86m181-45h30m-39 122h38"
        stroke="#414141"
        strokeDasharray="2 5"
      />
      <path d={track} stroke="#151515" strokeWidth="12" />
      <path d={track} stroke={metal.rim} strokeWidth="8" />
      <path d={track} stroke="#262626" strokeWidth="5" />
      <g filter={metal.shadow}>
        <Plate
          outline="M124 80q28 0 51-8l26-13q9-4 18 3l23 19q8 6 0 14l-23 20q-8 7-17 3l-26-13q-24-10-52-10Z"
          metal={metal}
        />
        <circle
          cx="213"
          cy="88"
          r="15"
          fill={metal.recess}
          stroke={metal.rim}
        />
        <g transform="translate(213 88)">
          <motion.g
            variants={cycle(
              { rotate: -16 },
              { rotate: [-16, -16, 16, 16, -16] },
              { duration: 5.4, repeatDelay: 1.3 }
            )}
          >
            <path d="m-6-3 16-1 7 4-7 4-16-1Z" fill={metal.silver} />
          </motion.g>
        </g>
      </g>
      <g fill="#5b5b5b">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <circle key={i} cx={47 + i * 8} cy="88" r="1.2" />
        ))}
      </g>
      <Contact x={348} y={42} radius={8} metal={metal} lit />
      <Contact x={348} y={134} radius={8} metal={metal} />
    </>
  )
}

function EdgeRegion(metal: Metal): ReactElement {
  return (
    <>
      <path d="M27 91h13m129 0h13m-79-69v9m-5 119h10" stroke="#4a4a4a" />
      <g filter={metal.shadow} transform="rotate(-16 104 87)">
        <circle cx="104" cy="88" r="47" fill={metal.face} stroke={metal.rim} />
        <g stroke="#272727" strokeWidth="1.3">
          <ellipse cx="104" cy="88" rx="25" ry="46" />
          <path d="M104 42v91M61 69q43 17 86 0M61 107q43-16 86 0M58 87q44 8 92 0" />
        </g>
        <path d="M71 61q17-15 32-15" stroke="#8b8b8b" opacity=".54" />
      </g>
      <path
        d="M51 111c-22 8-26 7-25 13 3 13 59 2 109-28 41-24 60-52 43-52-8 0-17 1-28 5"
        stroke="#696969"
        strokeWidth="1.1"
      />
      <motion.circle
        r="2.8"
        fill={metal.silver}
        variants={cycle(
          { cx: 90, cy: 117, opacity: 0.5 },
          {
            cx: [90, 115, 139, 158, 170],
            cy: [117, 107, 93, 79, 65],
            opacity: [0, 0.85, 1, 0.7, 0],
          },
          { duration: 3.3, repeatDelay: 1.7 }
        )}
      />
      <Contact x={135} y={68} radius={5} metal={metal} lit />
    </>
  )
}

function ObjectStorage(metal: Metal): ReactElement {
  return (
    <>
      <path
        d="m35 111 63 32q6 3 12 0l63-31m-36 26 20-10M105 21v9"
        stroke="#494949"
      />
      <g filter={metal.shadow}>
        <Plate outline="m51 67 54-25 51 24v47l-52 24-53-25Z" metal={metal} />
        <path
          d="m104 89 52-23v47l-52 24Z"
          fill={metal.recess}
          stroke={metal.rim}
        />
        <path
          d="m51 67 54-25 51 24-52 24Z"
          fill={metal.face}
          stroke={metal.rim}
        />
        <path
          d="m67 67 37-17 37 17-37 16Z"
          fill={metal.recess}
          stroke="#424242"
        />
        <motion.g
          variants={cycle(
            { y: 0 },
            { y: [0, -7, -7, 0] },
            { duration: 4.1, repeatDelay: 1.4 }
          )}
        >
          <path
            d="m82 50 23-11 23 10v15l-23 12-23-11Z"
            fill={metal.face}
            stroke={metal.rim}
          />
          <path
            d="m82 50 22 10 24-11m-24 11v15"
            stroke="#858585"
            strokeWidth=".8"
          />
          <path d="m89 53 23-11 6 3-23 11Z" fill={metal.silver} />
        </motion.g>
        <path d="m59 88 32 15m-32-8 22 11" stroke="#727272" />
        <path d="m119 108 22-10" stroke="#5e5e5e" strokeWidth="3" />
      </g>
    </>
  )
}

function RetryWindow(metal: Metal): ReactElement {
  return (
    <>
      <path d="M34 88h10m120 0h10M105 26v9m0 109v8" stroke="#494949" />
      <path d="M141 129a55 55 0 1 0-78-5" stroke="#444" strokeDasharray="1 5" />
      <g filter={metal.shadow}>
        <path
          d="M72 125c-26-22-24-62 4-79 28-18 63-6 74 21"
          stroke="#171717"
          strokeWidth="10"
        />
        <path
          d="M72 122c-26-22-24-62 4-79 28-18 63-6 74 21"
          stroke={metal.face}
          strokeWidth="9"
        />
        <path d="m142 65 12 7 1-14" fill={metal.face} stroke={metal.rim} />
        <Plate
          outline="M80 57h48q4 0 4 4v5q0 3-4 4h-3q-2 8-8 13l-6 5 7 6q7 6 8 14h3q4 1 4 5v4q0 4-4 4H80q-4 0-4-4v-4q0-4 4-5h3q1-8 8-14l6-6-6-5q-6-5-8-13h-3q-4-1-4-4v-5q0-4 4-4Z"
          metal={metal}
        />
        <path
          d="M91 69h27q-2 8-8 12l-6 5-6-5q-5-5-7-12Zm0 39q2-8 7-12l6-6 6 6q6 4 8 12Z"
          fill={metal.recess}
        />
        <path d="m96 74 16 0-8 9Z" fill={metal.silver} />
        <path d="m96 107 8-6 8 6Z" fill="#999" />
        <motion.circle
          r="1.3"
          fill={metal.silver}
          variants={cycle(
            { cy: 89, opacity: 0 },
            { cy: [87, 99, 102], opacity: [0, 1, 0] },
            { duration: 1.25, repeatDelay: 1.5 }
          )}
          cx="104"
        />
      </g>
    </>
  )
}

function ServiceMesh(metal: Metal): ReactElement {
  const nodes = [
    [64, 94],
    [126, 44],
    [144, 125],
    [207, 80],
    [262, 36],
    [293, 119],
    [346, 80],
  ]
  const links =
    "M64 94l62-50 18 81-80-31 143-14-81-36m18 81 63-45 55-44 31 83-86-39 139 0-84-44m31 83 53-39m-202 45 149-6"
  return (
    <>
      <g stroke="#3a3a3a">
        <ellipse cx="204" cy="91" rx="169" ry="55" strokeDasharray="1 7" />
        <path d="M35 94h8m314 0h11m-162 38v16" />
      </g>
      <path
        d={links}
        stroke="#181818"
        strokeWidth="3.5"
        transform="translate(0 2)"
      />
      <path d={links} stroke="#575757" strokeWidth="1.2" />
      <g filter={metal.shadow}>
        {nodes.map(([x, y], index) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <Plate
              outline={
                index === 3
                  ? "M0-21 22-9v21L0 24l-22-12V-9Z"
                  : "M0-12 13-5V7L0 14l-13-7V-5Z"
              }
              metal={metal}
              depth={2}
            />
            <path
              d={
                index === 3
                  ? "m-21-9 21 12 21-12M0 3v20"
                  : "m-12-5 12 7 12-7M0 2v11"
              }
              stroke="#848484"
              strokeWidth=".7"
            />
            <ellipse
              cy={index === 3 ? -8 : -5}
              rx={index === 3 ? 5 : 2.5}
              ry={index === 3 ? 2.7 : 1.5}
              fill={index === 3 ? metal.silver : "#757575"}
            />
          </g>
        ))}
      </g>
      <motion.circle
        r="2.1"
        fill={metal.silver}
        variants={cycle(
          { cx: 74, cy: 93, opacity: 0 },
          {
            cx: [74, 186, 207, 250],
            cy: [93, 82, 80, 46],
            opacity: [0, 0.86, 0.8, 0],
          },
          { duration: 3.25, times: [0, 0.65, 0.73, 1], repeatDelay: 2.8 }
        )}
      />
    </>
  )
}

function StreamPipeline(metal: Metal): ReactElement {
  const flow =
    "M40 104h91q11 0 19-8l19-18q8-7 20-7h55q13 0 22 7l18 14q7 6 22 6h52"
  return (
    <>
      <path
        d="M40 119h84l18-6m165-27h40M187 34h27m6 0h15"
        stroke="#464646"
        strokeDasharray="2 4"
      />
      <path
        d={flow}
        stroke="#111"
        strokeWidth="13"
        transform="translate(0 3)"
      />
      <path d={flow} stroke={metal.face} strokeWidth="12" />
      <path
        d={flow}
        stroke="#6c6c6c"
        strokeWidth=".85"
        transform="translate(0 -3)"
      />
      <g filter={metal.shadow}>
        {[75, 112, 310].map((x) => (
          <g key={x} transform={`translate(${x} ${x > 300 ? 98 : 104})`}>
            <Plate
              outline="M-5-13q0-3 3-3h5q3 0 3 3v25q0 3-3 3h-5q-3 0-3-3Z"
              metal={metal}
              depth={2}
            />
          </g>
        ))}
        <Plate
          outline="M179 49h64l11 11v28l-12 12h-63l-11-12V61Z"
          metal={metal}
        />
        <rect
          x="179"
          y="62"
          width="63"
          height="23"
          rx="9"
          fill={metal.recess}
          stroke={metal.rim}
        />
        {[0, 1, 2, 3, 4].map((i) => (
          <motion.path
            key={i}
            d={`m${186 + i * 10} 68 5 6-5 6`}
            stroke={metal.silver}
            strokeWidth="2.1"
            variants={cycle(
              { opacity: 0.3 },
              { opacity: [0.24, 0.88, 0.24] },
              { duration: 1.8, delay: i * 0.18, repeatDelay: 2.2 }
            )}
          />
        ))}
        <path d="M184 93h12m3 0h4" stroke="#626262" />
      </g>
      <path d="M39 101v6m318-12v6" stroke={metal.silver} strokeWidth="2" />
    </>
  )
}

function PackageRegistry(metal: Metal): ReactElement {
  return (
    <>
      <path d="M27 118h11m136-16h9m-122 34h92" stroke="#444" />
      <path d="M56 36h91" stroke="#454545" strokeDasharray="1 6" />
      <g filter={metal.shadow}>
        <Plate outline="M47 50h112q5 0 5 5v67H45V55q0-5 2-5Z" metal={metal} />
        <rect
          x="53"
          y="58"
          width="102"
          height="57"
          rx="3"
          fill={metal.recess}
        />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${60 + i * 29} 0)`}>
            <motion.g
              variants={
                i === 1
                  ? cycle(
                      { y: 0 },
                      { y: [0, -6, -6, 0] },
                      { duration: 3.5, repeatDelay: 2.8 }
                    )
                  : undefined
              }
            >
              <Plate
                outline="M3 62h17q4 0 4 4v45H0V65q0-3 3-3Z"
                metal={metal}
                depth={2}
              />
              <rect
                x="4"
                y="70"
                width="15"
                height="11"
                rx="1.5"
                fill={metal.recess}
              />
              <path d="M7 74h8m-8 3h5" stroke="#929292" strokeWidth=".9" />
              <circle
                cx="12"
                cy="99"
                r="3.7"
                fill={metal.recess}
                stroke={metal.rim}
              />
            </motion.g>
          </g>
        ))}
        <Plate outline="M41 114h126v9l-5 5H46l-5-5Z" metal={metal} depth={2} />
        <path d="M55 120h26" stroke="#626262" />
        <circle cx="151" cy="120" r="1.5" fill={metal.silver} />
      </g>
    </>
  )
}

function JobScheduler(metal: Metal): ReactElement {
  return (
    <>
      <path d="M31 106h10m129-39h10M54 142h97m-46-122v7" stroke="#414141" />
      <g filter={metal.shadow}>
        <Plate
          outline="M56 46h89q8 0 8 8v65l-11 11H56q-8 0-8-8V54q0-8 8-8Z"
          metal={metal}
        />
        <path d="M50 66h101" stroke="#262626" strokeWidth="2" />
        {[66, 86, 106, 126].map((x) => (
          <rect
            key={x}
            x={x}
            y="39"
            width="4"
            height="14"
            rx="2"
            fill={metal.silver}
          />
        ))}
        {[0, 1, 2].map((row) => (
          <g key={row} transform={`translate(0 ${row * 13})`}>
            {[63, 77, 91, 105, 119].map((x) => (
              <rect
                key={x}
                x={x}
                y="76"
                width="7"
                height="6"
                rx="1"
                fill={metal.recess}
                stroke="#4f4f4f"
                strokeWidth=".6"
              />
            ))}
          </g>
        ))}
        <circle
          cx="138"
          cy="111"
          r="23"
          fill={metal.face}
          stroke={metal.rim}
          strokeWidth="1.2"
        />
        <circle cx="138" cy="111" r="17" fill={metal.recess} stroke="#505050" />
        <g transform="translate(138 111)">
          <motion.path
            d="M-6 3 0 0v-12"
            stroke={metal.silver}
            strokeWidth="1.8"
            variants={cycle(
              { rotate: 0 },
              { rotate: [0, 30, 30, 0] },
              { duration: 4.4, repeatDelay: 1.7 }
            )}
          />
          <circle r="2" fill="#b4b4b4" />
        </g>
      </g>
    </>
  )
}

function SchemaDiff(metal: Metal): ReactElement {
  return (
    <>
      <path d="M22 93h12m139 0h12M98 23v9m4 107v12" stroke="#444" />
      <g filter={metal.shadow}>
        <g transform="rotate(-8 75 86)">
          <Plate
            outline="M51 42h31l13 14v55q0 5-5 5H51q-5 0-5-5V47q0-5 5-5Z"
            metal={metal}
          />
          <path d="M82 43v13h12" stroke={metal.rim} />
          <path
            d="M53 66h18m-17 9h32m-32 8h23m-23 8h29"
            stroke="#838383"
            strokeWidth="1.3"
          />
        </g>
        <Plate
          outline="M97 66h44l14 14v49q0 5-5 5H97q-6 0-6-6V72q0-6 6-6Z"
          metal={metal}
        />
        <path d="M141 67v13h13" stroke={metal.rim} />
        <rect x="99" y="86" width="46" height="34" rx="5" fill={metal.recess} />
        <path d="M104 96h6m6 0h20" stroke="#898989" strokeWidth="1.4" />
        <motion.path
          d="M104 109h6m-3-3v6m9-3h16"
          stroke={metal.silver}
          strokeWidth="1.5"
          variants={cycle(
            { opacity: 0.75 },
            { opacity: [0.48, 1, 0.48] },
            { duration: 3, repeatDelay: 1.4 }
          )}
        />
      </g>
      <path d="M60 122v7q0 5 5 5h14m-3-3 3 3-3 3" stroke="#777" />
    </>
  )
}

function ReplicaSync(metal: Metal): ReactElement {
  return (
    <>
      <path
        d="M66 142h51m163 0h56m-267-104h34m184 0h39"
        stroke="#414141"
        strokeDasharray="2 5"
      />
      <path
        d="M126 60h21q14 0 25 10l20 14q9 7 21 7h48m-135 21h30q13 0 23-7l29-22q9-7 22-7h33"
        stroke="#151515"
        strokeWidth="4"
      />
      <path
        d="M126 59h21q14 0 25 10l20 14q9 7 21 7h48m-135 21h30q13 0 23-7l29-22q9-7 22-7h33"
        stroke="#626262"
        strokeWidth="1.2"
      />
      {[103, 295].map((x, index) => (
        <g key={x} transform={`translate(${x} 83)`} filter={metal.shadow}>
          <path
            d="M-34-29q34-15 68 0v54q-2 14-34 14t-34-14Z"
            fill={metal.face}
            stroke={metal.rim}
          />
          <ellipse
            cy="-29"
            rx="34"
            ry="11"
            fill={metal.face}
            stroke={metal.rim}
          />
          <ellipse
            cy="-29"
            rx="21"
            ry="5.5"
            fill={metal.recess}
            stroke="#565656"
          />
          <path
            d="M-34-12c4 15 65 15 68 0m-68 17c4 15 65 15 68 0m-68 17c4 15 65 15 68 0"
            stroke="#262626"
            strokeWidth="2.5"
          />
          <path
            d="M-26-10q8 4 19 5m-19 13q8 4 19 5m-19 13q8 4 19 5"
            stroke="#747474"
          />
          <circle
            cx="22"
            cy="21"
            r="2"
            fill={index === 0 ? metal.silver : "#929292"}
          />
        </g>
      ))}
      <motion.circle
        r="2.4"
        fill={metal.silver}
        variants={cycle(
          { cx: 138, cy: 59, opacity: 0 },
          {
            cx: [138, 153, 190, 210, 252],
            cy: [59, 59, 81, 90, 90],
            opacity: [0, 0.82, 0.9, 0.75, 0],
          },
          { duration: 2.8, repeatDelay: 2.1 }
        )}
      />
      <motion.circle
        r="2"
        fill={metal.silver}
        variants={cycle(
          { cx: 252, cy: 75, opacity: 0 },
          {
            cx: [252, 229, 181, 160, 140],
            cy: [75, 75, 103, 111, 111],
            opacity: [0, 0.75, 0.82, 0.7, 0],
          },
          { duration: 2.8, delay: 1.5, repeatDelay: 2.1 }
        )}
      />
    </>
  )
}

export const systemsIllustrations = {
  "api-gateway": { width: 400, Drawing: ApiGateway },
  "webhook-relay": { width: 208, Drawing: WebhookRelay },
  "adapter-plug": { width: 208, Drawing: AdapterPlug },
  "queue-buffer": { width: 208, Drawing: QueueBuffer },
  "traffic-splitter": { width: 400, Drawing: TrafficSplitter },
  "edge-region": { width: 208, Drawing: EdgeRegion },
  "object-storage": { width: 208, Drawing: ObjectStorage },
  "retry-window": { width: 208, Drawing: RetryWindow },
  "service-mesh": { width: 400, Drawing: ServiceMesh },
  "stream-pipeline": { width: 400, Drawing: StreamPipeline },
  "package-registry": { width: 208, Drawing: PackageRegistry },
  "job-scheduler": { width: 208, Drawing: JobScheduler },
  "schema-diff": { width: 208, Drawing: SchemaDiff },
  "replica-sync": { width: 400, Drawing: ReplicaSync },
} satisfies Record<string, Illustration>

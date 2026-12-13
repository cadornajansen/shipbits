import * as motion from "motion/react-client"
import { useId, type ReactElement } from "react"

import { actionIllustrations } from "@/registry/components/graphite/actions"
import { demoIllustrations } from "@/registry/components/graphite/demos"
import { insightsIllustrations } from "@/registry/components/graphite/insights"
import {
  Contact,
  Plate,
  cycle,
  graphiteFinish,
  type Illustration,
  type Metal,
} from "@/registry/components/graphite/materials"
import { systemsIllustrations } from "@/registry/components/graphite/systems"
import { pricingIllustrations } from "@/registry/components/graphite/pricing"
import { referenceIllustrations } from "@/registry/components/graphite/reference"
import { utilityIllustrations } from "@/registry/components/graphite/utilities"
import { workspaceIllustrations } from "@/registry/components/graphite/workspace"
import { GraphitePlayback } from "./playback"
import type { GraphiteMotif } from "@/registry/components/graphite/graphite-cards"

function MetalDefinitions({
  prefix,
  finish,
}: {
  prefix: string
  finish: Metal["finish"]
}): ReactElement {
  return (
    <defs>
      <radialGradient id={`${prefix}-face`} cx="30%" cy="-12%" r="126%">
        <stop stopColor={finish.face[0]} />
        <stop offset=".36" stopColor={finish.face[1]} />
        <stop offset=".76" stopColor={finish.face[2]} />
        <stop offset="1" stopColor={finish.face[3]} />
      </radialGradient>
      <linearGradient id={`${prefix}-rim`} x1="8%" y1="0%" x2="72%" y2="100%">
        <stop stopColor={finish.rim[0]} stopOpacity=".73" />
        <stop offset=".32" stopColor={finish.rim[1]} stopOpacity=".45" />
        <stop offset=".72" stopColor={finish.rim[2]} stopOpacity=".32" />
        <stop offset="1" stopColor={finish.rim[3]} stopOpacity=".44" />
      </linearGradient>
      <linearGradient
        id={`${prefix}-recess`}
        x1="0%"
        y1="0%"
        x2="24%"
        y2="100%"
      >
        <stop stopColor={finish.recess[0]} />
        <stop offset=".57" stopColor={finish.recess[1]} />
        <stop offset="1" stopColor={finish.recess[2]} />
      </linearGradient>
      <linearGradient id={`${prefix}-silver`} x1="0%" y1="0%" x2="95%" y2="75%">
        <stop stopColor={finish.highlight[0]} />
        <stop offset=".32" stopColor={finish.highlight[1]} />
        <stop offset=".49" stopColor={finish.highlight[2]} />
        <stop offset=".76" stopColor={finish.highlight[3]} />
        <stop offset="1" stopColor={finish.highlight[4]} />
      </linearGradient>
      <filter
        id={`${prefix}-shadow`}
        x="-25%"
        y="-30%"
        width="150%"
        height="170%"
        colorInterpolationFilters="sRGB"
      >
        <feDropShadow
          dx="0"
          dy={finish.shadow.y}
          stdDeviation={finish.shadow.blur}
          floodColor={finish.shadow.color}
          floodOpacity={finish.shadow.opacity}
        />
      </filter>
    </defs>
  )
}

function DependencyMap(metal: Metal): ReactElement {
  const routes =
    "M69 57h34l25 26h43 M79 122h28l23-24h41 M229 78h33l30-28h34 M229 100h36l22 21h41"
  const hub =
    "M196 46q4-2 8 0l28 16q5 3 5 9v33q0 6-5 9l-28 16q-4 2-8 0l-28-16q-5-3-5-9V71q0-6 5-9Z"

  return (
    <>
      <g stroke="#4b4b4b" opacity=".36">
        <path d="M15 91h27m318 0h25M200 12v18m0 116v17" />
        <path
          d="M111 45c42-38 132-39 179 1m-2 86c-51 35-125 38-174 0"
          strokeDasharray="1 5"
        />
        <path d="M55 40h53l25 26h12m134 44 24 23h44" />
      </g>
      <path d={routes} stroke="#191919" strokeWidth="3" />
      <path d={routes} stroke={metal.finish.trace} strokeWidth="1.1" />
      <motion.circle
        r="2.4"
        fill={metal.silver}
        variants={cycle(
          { cx: 70, cy: 57, opacity: 0 },
          {
            cx: [70, 103, 128, 166, 235, 262, 292, 323],
            cy: [57, 57, 83, 83, 78, 78, 50, 50],
            opacity: [0, 0.72, 0.8, 0.3, 0.2, 0.76, 0.7, 0],
          },
          {
            duration: 3.4,
            times: [0, 0.13, 0.25, 0.39, 0.58, 0.7, 0.84, 1],
            repeatDelay: 2.4,
          }
        )}
      />
      <g filter={metal.shadow}>
        {[
          [60, 57],
          [70, 122],
          [328, 50],
          [333, 121],
        ].map(([x, y], index) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <rect
              x="-13"
              y="-10"
              width="26"
              height="24"
              rx="8"
              fill="#272727"
            />
            <rect
              x="-13"
              y="-12"
              width="26"
              height="24"
              rx="8"
              fill={metal.face}
              stroke={metal.rim}
              strokeWidth=".8"
            />
            {index < 2 ? (
              <circle r="3" fill={index === 0 ? "#858585" : "#656565"} />
            ) : (
              <path d="M-4-3v6m4-8v10m4-8v6" stroke="#777" strokeWidth="1.4" />
            )}
          </g>
        ))}
        <Plate outline={hub} metal={metal} depth={4} />
        <path
          d="M197 56q3-2 6 0l23 13q3 2 3 6v26q0 4-3 6l-23 13q-3 2-6 0l-23-13q-3-2-3-6V75q0-4 3-6Z"
          fill={metal.recess}
        />
        <circle
          cx="200"
          cy="88"
          r="17.5"
          fill={metal.face}
          stroke={metal.rim}
        />
        <circle cx="200" cy="88" r="7.5" fill={metal.silver} />
      </g>
      <g fill="#707070">
        <circle cx="116" cy="113" r="1.4" />
        <circle cx="277" cy="111" r="1.4" />
      </g>
    </>
  )
}

function BuildArtifact(metal: Metal): ReactElement {
  return (
    <>
      <g stroke="#4a4a4a" opacity=".53">
        <path d="m25 112 72 31q7 3 13 0l72-31" />
        <path d="m40 121 58 25q6 2 11 0l58-25M103 21v9" strokeDasharray="2 5" />
        <path d="m23 79 13-6m136 0 12 6" />
      </g>
      <g filter={metal.shadow}>
        <path
          d="m50 64 53 20 54-20v47q0 4-4 6l-46 20q-4 2-8 0l-45-20q-4-2-4-6Z"
          fill={metal.face}
          stroke={metal.rim}
        />
        <path
          d="m104 85 53-20v46q0 4-4 6l-49 21Z"
          fill={metal.recess}
          stroke="#393939"
        />
        <path d="m53 64 50-21 51 21-51 22Z" fill="#1c1c1c" />
        <path
          d="m61 100 1 8m4-6 1 8m3-6 1 8m4-6 1 8"
          stroke="#777"
          strokeWidth="1.3"
        />
        <path d="m137 104 10-4m-10 8 7-3" stroke="#5f5f5f" />
        <motion.g
          variants={cycle(
            { y: 0 },
            { y: [0, -4, -4, 0] },
            {
              duration: 3,
              times: [0, 0.38, 0.58, 1],
              delay: 0.7,
              repeatDelay: 3.3,
            }
          )}
        >
          <Plate
            metal={metal}
            depth={2}
            outline="m51 61 48-21q4-2 8 0l48 21q5 2 0 5l-48 21q-4 2-8 0L51 66q-5-3 0-5Z"
          />
          <path d="m68 53 9-4 54 24-9 4Z" fill={metal.silver} opacity=".64" />
          <path d="m122 77 9-4v13l-4-1-5 5Z" fill="#777" />
          <path
            d="m57 62 39-17m17 32 5-2"
            stroke="#a4a4a4"
            strokeOpacity=".32"
          />
        </motion.g>
      </g>
    </>
  )
}

function AccessCheck(metal: Metal): ReactElement {
  return (
    <>
      <g stroke="#454545" opacity=".58">
        <path d="M10 88h34l13-13h14m72 24h16l11-11h28" />
        <path
          d="M43 62a66 66 0 0 1 105-27m13 83a65 65 0 0 1-84 29"
          strokeDasharray="1 5"
        />
      </g>
      <g filter={metal.shadow}>
        <g transform="rotate(-4 103 88)">
          <Plate
            metal={metal}
            outline="M77 31h46l13 13v80q0 12-12 12H77q-12 0-12-12V43q0-12 12-12Z"
          />
          <rect
            x="90"
            y="38"
            width="21"
            height="4"
            rx="2"
            fill={metal.recess}
            stroke="#5a5a5a"
            strokeWidth=".65"
          />
          <rect
            x="74"
            y="51"
            width="54"
            height="65"
            rx="9"
            fill={metal.recess}
          />
          <g stroke={metal.silver} strokeOpacity=".68" strokeWidth="1.25">
            <path d="M82 86c-2-15 8-25 20-25 11 0 20 8 20 19" />
            <path d="M85 94c2-7-2-14 3-21 4-6 13-9 21-5 7 3 10 10 9 17" />
            <path d="M88 101c5-9 1-15 4-22 2-6 8-9 14-7 7 2 10 9 7 18" />
            <path d="M93 104c5-7 5-15 4-19 0-6 3-9 7-8 5 1 6 6 5 12-1 6-3 12-5 16" />
            <path d="M98 106c4-5 7-14 6-22" />
          </g>
          <motion.g
            variants={cycle(
              { y: 0, opacity: 0 },
              { y: [0, 3, 40, 43], opacity: [0, 0.55, 0.55, 0] },
              {
                duration: 2.6,
                times: [0, 0.14, 0.86, 1],
                delay: 1.35,
                repeatDelay: 3.6,
              }
            )}
          >
            <rect
              x="79"
              y="60"
              width="44"
              height="4"
              rx="2"
              fill="#a7a7a7"
              opacity=".13"
            />
            <path d="M79 63h44" stroke="#c4c4c4" />
          </motion.g>
          <path d="M77 125h15m4 0h5" stroke="#737373" />
        </g>
        <circle cx="135" cy="112" r="16" fill={metal.face} stroke={metal.rim} />
        <circle cx="135" cy="112" r="12" fill={metal.recess} />
        <path d="m129 112 4 4 9-10" stroke={metal.silver} strokeWidth="1.8" />
      </g>
    </>
  )
}

function BranchHistory(metal: Metal): ReactElement {
  const branch = "M65 116c0-15 10-22 23-28l29-14c14-6 20-15 20-29V33"
  const fork = `M65 133V44 ${branch}`

  return (
    <>
      <g stroke="#484848" opacity=".47">
        <path
          d="M38 46h15m-15 48h15m-15 39h15m25-88h80m-31 31h31m-80 57h80"
          strokeDasharray="1 5"
        />
        <path d="M34 40v96m113-106h12m-6-6v12" />
        <path d="M76 128c0-18 13-27 27-33l22-10q25-12 25-38" />
      </g>
      <g filter={metal.shadow}>
        <path d={fork} stroke="#202020" strokeWidth="8" />
        <path d={fork} stroke={metal.rim} strokeWidth="5.5" />
        <path d={fork} stroke="#505050" strokeWidth="2.3" />
        <motion.path
          d={branch}
          stroke="#c1c1c1"
          strokeWidth="1.6"
          strokeDasharray="10 170"
          variants={cycle(
            { strokeDashoffset: 11, opacity: 0 },
            {
              strokeDashoffset: [11, 0, -117, -131],
              opacity: [0, 0.75, 0.75, 0],
            },
            {
              duration: 2.9,
              times: [0, 0.12, 0.88, 1],
              delay: 1.1,
              repeatDelay: 2.8,
            }
          )}
        />
        <Contact x={65} y={133} radius={8} metal={metal} />
        <Contact x={65} y={95} radius={8} metal={metal} />
        <Contact x={65} y={45} radius={8} metal={metal} />
        <Contact x={113} y={76} radius={6} metal={metal} />
        <Contact x={137} y={35} radius={10} metal={metal} lit />
      </g>
    </>
  )
}

function RuntimeSignal(metal: Metal): ReactElement {
  const calm =
    "M60 88h40c9 0 10-5 16-5s7 5 14 5c9 0 12-23 19-23s10 42 18 42 10-32 17-32 9 21 16 21 8-13 15-13 8 5 16 5h38"
  const peak =
    "M60 88h40c9 0 10-8 16-8s7 8 14 8c9 0 12-32 19-32s10 60 18 60 10-44 17-44 9 27 16 27 8-18 15-18 8 7 16 7h38"

  return (
    <>
      <g stroke="#464646" opacity=".5">
        <path d="M12 88h17m338 0h21M68 140h26m211 0h27" />
        <path
          d="M27 66c0-22 14-34 40-34h51m166 0h50c25 0 37 13 37 35"
          strokeDasharray="2 5"
        />
      </g>
      <g filter={metal.shadow}>
        <Plate
          metal={metal}
          depth={4}
          outline="M58 40h283q18 0 18 18v54q0 20-20 20H58q-22 0-22-20V60q0-20 22-20Z"
        />
        <rect
          x="46"
          y="48"
          width="237"
          height="75"
          rx="13"
          fill={metal.recess}
          stroke="#292929"
        />
        <g stroke="#676767" strokeOpacity=".34" strokeWidth=".85">
          {[76, 98, 120, 142, 164, 186, 208, 230, 252].map((x) => (
            <path key={x} d={`M${x} 56v59`} strokeDasharray="1 5" />
          ))}
          {[66, 87, 108].map((y) => (
            <path key={y} d={`M56 ${y}h215`} strokeDasharray="1 5" />
          ))}
        </g>
        <path d="M57 88h215" stroke="#454545" strokeWidth=".7" />
        <motion.path
          d={calm}
          stroke={metal.silver}
          strokeWidth="1.65"
          variants={cycle(
            { d: calm },
            { d: [calm, peak, calm] },
            { duration: 3.6, times: [0, 0.43, 1], delay: 0.3, repeatDelay: 1.4 }
          )}
        />
        <path d="M292 53v64" stroke="#333" />
        <path
          d="M300 85a22 22 0 1 1 43 0"
          stroke="#686868"
          strokeDasharray="1 4"
          strokeWidth="1.7"
        />
        <circle cx="321" cy="83" r="17.5" fill={metal.recess} />
        <circle
          cx="321"
          cy="82"
          r="14.5"
          fill={metal.face}
          stroke={metal.rim}
        />
        <g transform="translate(321 82)">
          <motion.path
            d="m3-4 4-5"
            stroke={metal.silver}
            strokeWidth="1.8"
            style={{ originX: "0px", originY: "0px" }}
            variants={cycle(
              { rotate: 0 },
              { rotate: [0, 9, 0] },
              {
                duration: 3.6,
                times: [0, 0.5, 1],
                delay: 0.3,
                repeatDelay: 1.4,
              }
            )}
          />
        </g>
        <path d="M310 113h22m-18 3h14" stroke="#292929" strokeWidth="1.6" />
      </g>
    </>
  )
}

function DeployTarget(metal: Metal): ReactElement {
  return (
    <>
      <g stroke="#494949" opacity=".62">
        <ellipse cx="104" cy="119" rx="71" ry="22" strokeDasharray="1 5" />
        <path d="M22 119h14m136 0h13m-81 25v9m0-135v8" />
        <path d="M36 86c9-21 34-33 63-38m33-1c14 1 29 5 38 11" opacity=".43" />
      </g>
      <g filter={metal.shadow}>
        <ellipse
          cx="104"
          cy="123"
          rx="56"
          ry="15.5"
          fill="#262626"
          stroke="#202020"
        />
        <ellipse
          cx="104"
          cy="119"
          rx="56"
          ry="15.5"
          fill={metal.face}
          stroke={metal.rim}
        />
        <ellipse
          cx="104"
          cy="119"
          rx="41"
          ry="10.5"
          fill={metal.recess}
          stroke="#515151"
          strokeWidth=".8"
        />
        <ellipse
          cx="104"
          cy="119"
          rx="19"
          ry="4.5"
          stroke="#626262"
          strokeWidth=".8"
        />
        <motion.ellipse
          cx="104"
          cy="119"
          stroke="#b8b8b8"
          strokeWidth=".85"
          variants={cycle(
            { rx: 9, ry: 2.3, opacity: 0 },
            {
              rx: [9, 9, 46, 48],
              ry: [2.3, 2.3, 12, 12.5],
              opacity: [0, 0.6, 0.12, 0],
            },
            {
              duration: 3.6,
              times: [0, 0.42, 0.88, 1],
              delay: 0.6,
              repeatDelay: 2.2,
            }
          )}
        />
        <path d="M104 106v13" stroke="#858585" strokeDasharray="2 3" />
        <motion.g
          variants={cycle(
            { y: 0 },
            { y: [0, 3.5, 0, 0] },
            {
              duration: 3.6,
              times: [0, 0.42, 0.85, 1],
              delay: 0.6,
              repeatDelay: 2.2,
            }
          )}
        >
          <Plate
            metal={metal}
            outline="M104 29c-17 0-29 12-29 28 0 16 15 33 26 46q3 4 6 0c12-14 26-31 26-46 0-16-12-28-29-28Z"
          />
          <circle cx="104" cy="57" r="16" fill={metal.recess} />
          <circle cx="104" cy="57" r="10.5" stroke={metal.rim} />
          <circle cx="104" cy="57" r="4.2" fill={metal.silver} />
          <path d="M85 47q6-11 18-13" stroke="#a8a8a8" strokeOpacity=".32" />
        </motion.g>
      </g>
    </>
  )
}

function CacheLayers(metal: Metal): ReactElement {
  const cassette =
    "M40 65l30-24q3-3 8-3h82q9 0 4 6l-28 25q-3 3-8 3H45q-10 0-5-7Z"
  return (
    <>
      <g stroke="#494949" opacity=".51">
        <path d="M29 77v41l19 16h88l43-34V55" strokeDasharray="2 5" />
        <path d="M58 134v6m90-17 7 4m-78-95v6" />
      </g>
      <g filter={metal.shadow}>
        <path
          d="M55 65v55m76-60v57m24-77v55"
          stroke="#474747"
          strokeWidth="2.3"
        />
        {[
          { offset: 48, lift: 0 },
          { offset: 24, lift: -2.2 },
          { offset: 0, lift: -5.5 },
        ].map(({ offset, lift }) => (
          <g key={offset} transform={`translate(0 ${offset})`}>
            <motion.g
              variants={
                lift === 0
                  ? undefined
                  : cycle(
                      { y: 0 },
                      { y: [0, lift, lift, 0] },
                      {
                        duration: 3.9,
                        times: [0, 0.4, 0.58, 1],
                        delay: 0.9,
                        repeatDelay: 2.6,
                      }
                    )
              }
            >
              <Plate outline={cassette} metal={metal} depth={5} />
              <path d="M49 74h16m5 0h3" stroke="#888" strokeOpacity=".45" />
              <path d="m144 65 10-9" stroke="#686868" strokeWidth="1.25" />
              {offset === 0 && (
                <>
                  <path
                    d="m60 61 19-15h59l-19 15Z"
                    fill={metal.recess}
                    stroke="#515151"
                    strokeWidth=".8"
                  />
                  <path
                    d="m80 55 7-5h14m-13 8 7-5h13m-8 5 7-5h6"
                    stroke={metal.silver}
                    strokeOpacity=".7"
                  />
                  <circle cx="145" cy="44" r="1.6" fill={metal.silver} />
                </>
              )}
            </motion.g>
          </g>
        ))}
      </g>
    </>
  )
}

function ReviewQueue(metal: Metal): ReactElement {
  const slip = "M62 69q0-8 8-8h64l11 11v40H62Z"
  return (
    <>
      <g stroke="#494949" opacity=".51">
        <path
          d="M29 90h21m108 0h22M43 121l9 16h101l10-16"
          strokeDasharray="2 5"
        />
        <path d="M110 29h33l10 11m-49-20v7" />
      </g>
      <g filter={metal.shadow}>
        <path
          d="m43 100 12-24h96l15 24-15 15H56Z"
          fill={metal.recess}
          stroke={metal.rim}
        />
        {[-24, -12].map((offset) => (
          <g key={offset} transform={`translate(${-offset / 4} ${offset})`}>
            <Plate metal={metal} outline={slip} depth={2} />
            <path d="M70 67h22" stroke="#888" strokeOpacity=".38" />
          </g>
        ))}
        <motion.g
          variants={cycle(
            { y: 0 },
            { y: [0, -6, -6, 1, 0] },
            {
              duration: 3.1,
              times: [0, 0.32, 0.48, 0.81, 1],
              delay: 1.6,
              repeatDelay: 2.7,
            }
          )}
        >
          <Plate metal={metal} outline={slip} depth={2} />
          <rect
            x="72"
            y="77"
            width="11"
            height="11"
            rx="3"
            fill={metal.recess}
          />
          <path
            d="m74 82 2.5 2.5 4-5"
            stroke={metal.silver}
            strokeWidth="1.25"
          />
          <path d="M89 79h36m-36 6h20" stroke="#858585" strokeWidth="1.2" />
        </motion.g>
        <Plate
          metal={metal}
          depth={3}
          outline="M44 99h30q2 0 4 2l7 7h36l7-7q2-2 4-2h32l-6 24q-1 5-7 5H58q-7 0-8-5Z"
        />
        <rect
          x="91"
          y="116"
          width="26"
          height="3.5"
          rx="1.75"
          fill={metal.recess}
          stroke="#515151"
          strokeWidth=".7"
        />
      </g>
    </>
  )
}

function ReleaseTimeline(metal: Metal): ReactElement {
  return (
    <>
      <g stroke="#494949" opacity=".47">
        <path
          d="M20 94h20m318 0h23M49 55h21m266 0h18m-293 62h280"
          strokeDasharray="2 5"
        />
        <path d="M26 106q0 23 23 23h21m266 0h15q21 0 21-20" />
      </g>
      <g filter={metal.shadow}>
        <Plate
          metal={metal}
          outline="M56 80h287a13 13 0 0 1 0 26H56a13 13 0 0 1 0-26Z"
        />
        <rect
          x="50"
          y="85"
          width="299"
          height="15"
          rx="7.5"
          fill={metal.recess}
        />
        <path d="M58 92h285" stroke="#5a5a5a" strokeWidth="1.2" />
        {[74, 152, 230].map((x, index) => (
          <g key={x} transform={`translate(${x} 92)`}>
            <path d="M0-7v-32" stroke="#292929" strokeWidth="3" />
            <path d="M0-7v-32" stroke="#646464" strokeWidth="1.15" />
            <Plate
              metal={metal}
              depth={2}
              outline="M-4-50h18q2 0 3 2l4 5-4 5q-1 2-3 2H-4q-4 0-4-4v-6q0-4 4-4Z"
            />
            {Array.from({ length: index + 1 }, (_, tick) => (
              <path key={tick} d={`M${tick * 4} -45v4`} stroke="#989898" />
            ))}
            <Contact x={0} y={0} radius={5.5} metal={metal} />
          </g>
        ))}
        <circle
          cx="320"
          cy="92"
          r="19"
          fill={metal.recess}
          stroke={metal.rim}
        />
        <circle cx="320" cy="92" r="14" fill={metal.face} stroke={metal.rim} />
        <path d="m319 85 8 7-8 7-6-6v-7Z" fill={metal.silver} opacity=".8" />
        <circle cx="316.5" cy="88.5" r="1.1" fill="#444" />
        <motion.circle
          cy="92"
          r="2.5"
          fill={metal.silver}
          variants={cycle(
            { cx: 74, opacity: 0 },
            {
              cx: [74, 74, 152, 152, 230, 230, 299, 299],
              opacity: [0, 0.85, 0.85, 0.7, 0.85, 0.7, 0.75, 0],
            },
            {
              duration: 4.8,
              times: [0, 0.08, 0.3, 0.38, 0.59, 0.67, 0.9, 1],
              delay: 0.35,
              repeatDelay: 2,
            }
          )}
        />
      </g>
      <g stroke="#545454" opacity=".72">
        <path d="M64 128h277" strokeWidth=".8" />
        {Array.from({ length: 20 }, (_, tick) => (
          <path
            key={tick}
            d={`M${65 + tick * 14} 128v${tick % 4 === 0 ? -5 : -2}`}
            strokeWidth=".8"
          />
        ))}
      </g>
    </>
  )
}

const illustrations: Record<GraphiteMotif, Illustration> = {
  "dependency-map": { width: 400, Drawing: DependencyMap },
  "build-artifact": { width: 208, Drawing: BuildArtifact },
  "access-check": { width: 208, Drawing: AccessCheck },
  "branch-history": { width: 208, Drawing: BranchHistory },
  "runtime-signal": { width: 400, Drawing: RuntimeSignal },
  "deploy-target": { width: 208, Drawing: DeployTarget },
  "cache-layers": { width: 208, Drawing: CacheLayers },
  "review-queue": { width: 208, Drawing: ReviewQueue },
  "release-timeline": { width: 400, Drawing: ReleaseTimeline },
  ...systemsIllustrations,
  ...workspaceIllustrations,
  ...insightsIllustrations,
  ...pricingIllustrations,
  ...actionIllustrations,
  ...demoIllustrations,
  ...referenceIllustrations,
  ...utilityIllustrations,
}

type GraphiteArtworkProps = {
  motif: GraphiteMotif
  label: string
  animated?: boolean
}

export function GraphiteArtwork({
  motif,
  label,
  animated = true,
}: GraphiteArtworkProps): ReactElement {
  const prefix = useId()
  const { width, Drawing, description } = illustrations[motif]
  const metal: Metal = {
    finish: graphiteFinish,
    face: `url(#${prefix}-face)`,
    rim: `url(#${prefix}-rim)`,
    recess: `url(#${prefix}-recess)`,
    silver: `url(#${prefix}-silver)`,
    shadow: `url(#${prefix}-shadow)`,
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${width} 176`}
      role="img"
      aria-labelledby={`${prefix}-title`}
      aria-describedby={description ? `${prefix}-description` : undefined}
      focusable="false"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="block size-full min-h-0 min-w-0 select-none"
    >
      <title id={`${prefix}-title`}>{label}</title>
      {description && <desc id={`${prefix}-description`}>{description}</desc>}
      <MetalDefinitions prefix={prefix} finish={metal.finish} />
      <g className="origin-center scale-90">
        <GraphitePlayback enabled={animated}>
          <Drawing {...metal} />
        </GraphitePlayback>
      </g>
    </svg>
  )
}

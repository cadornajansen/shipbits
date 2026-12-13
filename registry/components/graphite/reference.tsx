import * as motion from "motion/react-client"
import type { ReactElement } from "react"

import {
  cycle,
  Plate,
  type Illustration,
  type Metal,
} from "@/registry/components/graphite/materials"

function StatusLegend(metal: Metal): ReactElement {
  const indicators = [
    { x: 115, label: "Queued", symbol: "M-4 0h8" },
    { x: 200, label: "Active", symbol: "m-3-5 7 5-7 5Z" },
    { x: 285, label: "Done", symbol: "m-5 0 3 3 7-7" },
  ]
  return (
    <>
      <path
        d="M27 82h28m290 0h28M64 126h272"
        stroke="#424242"
        strokeDasharray="1 5"
      />
      <g filter={metal.shadow}>
        <Plate
          metal={metal}
          outline="M76 49h248q11 0 11 11v52q0 9-9 9H74q-9 0-9-9V60q0-11 11-11Z"
        />
        <path d="M157 61v48m86-48v48" stroke="#282828" />
        {indicators.map(({ x, label, symbol }) => (
          <g key={label} transform={`translate(${x} 76)`}>
            <circle r="16" fill={metal.recess} stroke={metal.rim} />
            <circle
              r="11"
              fill={metal.face}
              stroke="#494949"
              strokeWidth=".65"
            />
            <path d={symbol} stroke={metal.silver} strokeWidth="1.7" />
            <text y="31" textAnchor="middle" fill="#b5b5b5" fontSize="10">
              {label}
            </text>
          </g>
        ))}
      </g>
      <motion.circle
        cx="200"
        cy="76"
        r="17.5"
        stroke={metal.silver}
        strokeWidth=".8"
        variants={cycle(
          { opacity: 0.12 },
          { opacity: [0.12, 0.5, 0.12] },
          { duration: 3.2, repeatDelay: 1.6 }
        )}
      />
    </>
  )
}

function TimeZones(metal: Metal): ReactElement {
  return (
    <>
      <path
        d="M17 90h21m131 0h22M52 135h104"
        stroke="#424242"
        strokeDasharray="2 4"
      />
      <g filter={metal.shadow}>
        <Plate
          metal={metal}
          outline="M43 52q0-9 9-9h103q9 0 9 9v62q0 10-10 10H53q-10 0-10-10Z"
        />
        {[
          { x: 75, hour: -65, label: "UTC" },
          { x: 132, hour: 175, label: "UTC+8" },
        ].map(({ x, hour, label }) => (
          <g key={x} transform={`translate(${x} 77)`}>
            <circle r="23" fill={metal.recess} stroke={metal.rim} />
            {Array.from({ length: 12 }, (_, i) => (
              <path
                key={i}
                d="M0-18v2"
                transform={`rotate(${i * 30})`}
                stroke="#777"
              />
            ))}
            <path
              d="M0 0v-10"
              transform={`rotate(${hour})`}
              stroke={metal.silver}
              strokeWidth="2.2"
            />
            <motion.g
              variants={cycle(
                { rotate: 36 },
                { rotate: [36, 42, 36] },
                { duration: 5, repeatDelay: 2 }
              )}
            >
              <circle r="15" fill="none" />
              <path d="M0 0v-14" stroke="#adadad" strokeWidth="1.2" />
            </motion.g>
            <circle r="2" fill={metal.silver} />
            <text
              y="36"
              textAnchor="middle"
              fill="#aaa"
              fontSize="8"
              className="font-mono"
            >
              {label}
            </text>
          </g>
        ))}
      </g>
    </>
  )
}

function FormatKey(metal: Metal): ReactElement {
  return (
    <>
      <path
        d="M25 107h15m125-47h19M79 143h67"
        stroke="#414141"
        strokeDasharray="2 4"
      />
      <g transform="translate(62 40)" filter={metal.shadow}>
        {[
          { angle: -19, label: "CSV" },
          { angle: 0, label: "TXT" },
          { angle: 19, label: "JSON" },
        ].map(({ angle, label }) => (
          <g key={label} transform={`rotate(${angle} 12 84)`}>
            <Plate
              metal={metal}
              depth={2}
              outline="M6 0h46l9 9v75q0 8-8 8H8q-8 0-8-8V6q0-6 6-6Z"
            />
            <path d="M7 8h27m-27 5h17" stroke="#8a8a8a" strokeOpacity=".65" />
            <rect
              x="7"
              y="26"
              width="47"
              height="26"
              rx="3"
              fill={metal.recess}
            />
            <text
              x="30.5"
              y="43"
              textAnchor="middle"
              fill="#c7c7c7"
              fontSize="11"
              className="font-mono"
            >
              {label}
            </text>
            <path d="M9 62h35m-35 5h22" stroke="#777" />
          </g>
        ))}
        <circle cx="12" cy="84" r="4" fill={metal.silver} stroke="#2f2f2f" />
        <motion.path
          d="m10 85 4-2"
          stroke="#555"
          variants={cycle(
            { opacity: 0.45 },
            { opacity: [0.45, 0.95, 0.45] },
            { duration: 3.2, repeatDelay: 2 }
          )}
        />
      </g>
    </>
  )
}

function DataRetention(metal: Metal): ReactElement {
  return (
    <>
      <path
        d="M27 123h17m120 0h18M50 131h106"
        stroke="#484848"
        strokeDasharray="1 4"
      />
      <g filter={metal.shadow}>
        <Plate
          metal={metal}
          outline="M43 65h23l9-11h66q7 0 7 7v11h11q8 0 7 8l-8 34q-1 6-8 6H53q-6 0-7-6l-9-40q-2-9 6-9Z"
        />
        <path d="M48 71h111" stroke="#949494" strokeOpacity=".45" />
        <rect
          x="68"
          y="80"
          width="67"
          height="31"
          rx="5"
          fill={metal.recess}
          stroke={metal.rim}
        />
        <text
          x="101.5"
          y="100"
          textAnchor="middle"
          fill="#c9c9c9"
          className="font-mono"
          fontSize="13"
        >
          30 DAYS
        </text>
        <path d="M84 46h37m-32-6h26" stroke="#656565" strokeWidth="2" />
        <motion.path
          d="M89 34h25"
          stroke={metal.silver}
          strokeWidth="2"
          variants={cycle(
            { y: 0, opacity: 0.5 },
            { y: [0, 5, 5, 0], opacity: [0.5, 0, 0, 0.5] },
            { duration: 3.6, repeatDelay: 1.6 }
          )}
        />
      </g>
    </>
  )
}

function CompatibilityTable(metal: Metal): ReactElement {
  const columns = ["Web", "CLI", "API"]
  return (
    <>
      <path
        d="M22 87h34m288 0h34m-299 53h240"
        stroke="#414141"
        strokeDasharray="2 5"
      />
      <g filter={metal.shadow}>
        <Plate
          metal={metal}
          outline="M80 37h240q12 0 12 12v75q0 10-10 10H78q-10 0-10-10V49q0-12 12-12Z"
        />
        <rect
          x="77"
          y="46"
          width="246"
          height="79"
          rx="6"
          fill={metal.recess}
        />
        <g className="font-mono" fontSize="11" fill="#c0c0c0">
          <text x="90" y="89">
            v1
          </text>
          <text x="90" y="113">
            v2
          </text>
          {columns.map((column, i) => (
            <g key={column} transform={`translate(${163 + i * 63} 0)`}>
              <text y="64" textAnchor="middle">
                {column}
              </text>
              <path
                d={i === 2 ? "M-4 85h8" : "m-5 85 3 3 7-8"}
                stroke="#858585"
                fill="none"
                strokeWidth="1.7"
              />
              <path
                d="m-5 110 3 3 7-8"
                stroke={metal.silver}
                fill="none"
                strokeWidth="1.7"
              />
            </g>
          ))}
        </g>
        <path d="M85 71h231M85 96h231" stroke="#454545" strokeWidth=".7" />
        <motion.rect
          x="271"
          y="99"
          width="36"
          height="19"
          rx="4"
          stroke="#8e8e8e"
          variants={cycle(
            { opacity: 0.25 },
            { opacity: [0.25, 0.65, 0.25] },
            { duration: 3.8, repeatDelay: 1.2 }
          )}
        />
      </g>
    </>
  )
}

export const referenceIllustrations = {
  "status-legend": { width: 400, Drawing: StatusLegend },
  "time-zones": { width: 208, Drawing: TimeZones },
  "format-key": { width: 208, Drawing: FormatKey },
  "data-retention": { width: 208, Drawing: DataRetention },
  "compatibility-table": { width: 400, Drawing: CompatibilityTable },
} satisfies Record<string, Illustration>

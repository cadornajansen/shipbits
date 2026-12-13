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
  size = 9,
}: {
  x: number
  y: number
  children: string
  size?: number
}): ReactElement {
  return (
    <text
      x={x}
      y={y}
      fill="#c2c2c2"
      textAnchor="middle"
      fontFamily="monospace"
      fontSize={size}
      letterSpacing=".7"
    >
      {children}
    </text>
  )
}

function PlanLadder(metal: Metal): ReactElement {
  return (
    <>
      <path d="M50 133h297M86 135v4m73-4v4m73-4v4m72-4v4" stroke="#444" />
      <g filter={metal.shadow}>
        <Plate metal={metal} outline="M80 112h64V85h66V58h69V39h38v89H80Z" />
        <path d="M82 114h64V87h66V60h69V41h32" stroke="#777" strokeWidth=".8" />
        <path
          d="M93 121h35m32-27h34m34-27h34"
          stroke="#313131"
          strokeWidth="2"
        />
        <motion.g
          variants={cycle(
            { x: 0, y: 0 },
            {
              x: [0, 0, 66, 66, 132, 132, 0],
              y: [0, -8, -27, -35, -54, -54, 0],
              opacity: [0.9, 0.9, 0.9, 0.9, 0.9, 0, 0.9],
            },
            { duration: 5.2, repeatDelay: 2 }
          )}
        >
          <circle
            cx="111"
            cy="103"
            r="7"
            fill={metal.silver}
            stroke={metal.rim}
          />
        </motion.g>
      </g>
      <Engraving x={112} y={150}>
        SOLO
      </Engraving>
      <Engraving x={178} y={150}>
        TEAM
      </Engraving>
      <Engraving x={245} y={150}>
        SCALE
      </Engraving>
    </>
  )
}

function SeatBundle(metal: Metal): ReactElement {
  return (
    <>
      <path d="M32 129h144m-132 4h119" stroke="#424242" />
      {[
        { x: 44, y: 80 },
        { x: 117, y: 80 },
        { x: 80, y: 55 },
      ].map(({ x, y }, i) => (
        <g key={x} transform={`translate(${x} ${y})`} filter={metal.shadow}>
          <motion.g
            variants={cycle(
              { y: 0 },
              { y: [0, -3, 0] },
              { duration: 2.4, delay: i * 0.3, repeatDelay: 3 }
            )}
          >
            <Plate
              metal={metal}
              outline="M4 6q0-6 7-6h22q7 0 7 6v20l5 8q2 5-3 5H3q-5 0-3-5l4-8Z"
            />
            <path d="M6 28h32M7 40v7m28-7v7" stroke="#828282" strokeWidth="2" />
            <path
              d="M14 7h15"
              stroke={i === 2 ? metal.finish.engraving : "#737373"}
            />
          </motion.g>
        </g>
      ))}
    </>
  )
}

function AnnualSavings(metal: Metal): ReactElement {
  return (
    <g filter={metal.shadow} transform="rotate(-8 104 88)">
      <Plate
        metal={metal}
        outline="M42 55h124v22a10 10 0 0 0 0 20v23H42V98a10 10 0 0 0 0-20Z"
      />
      <path d="M130 61v52" stroke="#898989" strokeDasharray="2 4" />
      <Engraving x={87} y={79}>
        ANNUAL
      </Engraving>
      <text
        x="86"
        y="104"
        textAnchor="middle"
        fill={metal.silver}
        fontFamily="sans-serif"
        fontWeight="600"
        fontSize="24"
      >
        12 mo
      </text>
      <motion.path
        d="m141 90 4 4 9-12"
        stroke={metal.silver}
        strokeWidth="2.6"
        variants={cycle(
          { opacity: 0.8 },
          { opacity: [0.6, 1, 0.6] },
          { duration: 2.6, repeatDelay: 2 }
        )}
      />
    </g>
  )
}

function CreditWallet(metal: Metal): ReactElement {
  return (
    <>
      <path d="M25 119h17l7 7m110-71 10-10h11" stroke="#424242" />
      <g filter={metal.shadow}>
        <motion.g
          variants={cycle(
            { y: 0 },
            { y: [0, -8, -8, 0] },
            { duration: 3.5, repeatDelay: 2 }
          )}
        >
          <g transform="rotate(-11 101 78)">
            <rect
              x="63"
              y="48"
              width="79"
              height="49"
              rx="6"
              fill={metal.silver}
              stroke={metal.rim}
            />
            <rect x="65" y="57" width="75" height="7" fill="#434343" />
          </g>
        </motion.g>
        <Plate
          metal={metal}
          outline="M53 73q0-9 10-9h79q9 0 9 10v46q0 9-10 9H63q-10 0-10-10Z"
        />
        <path d="M60 78v38q0 6 6 6h37" stroke="#777" strokeDasharray="2 3" />
        <rect
          x="115"
          y="85"
          width="42"
          height="21"
          rx="9"
          fill={metal.recess}
          stroke={metal.rim}
        />
        <Contact x={127} y={95} radius={4} metal={metal} lit />
      </g>
    </>
  )
}

function VolumeBreaks(metal: Metal): ReactElement {
  return (
    <>
      <path d="M74 122h257M86 108v4m73-4v4m77-4v4" stroke="#494949" />
      <g filter={metal.shadow}>
        <Plate metal={metal} outline="M77 54h78v18h73v18h91v27H77Z" />
        <path
          d="M78 56h75v18h73v18h90"
          stroke={metal.silver}
          strokeWidth="1.35"
        />
        <path d="M156 83v22m74-4v5" stroke="#6f6f6f" strokeDasharray="1 3" />
        <motion.circle
          r="3.4"
          fill={metal.silver}
          variants={cycle(
            { cx: 94, cy: 49, opacity: 0.8 },
            {
              cx: [94, 148, 161, 222, 235, 303],
              cy: [49, 49, 67, 67, 85, 85],
              opacity: [0, 0.9, 0.9, 0.9, 0.9, 0],
            },
            { duration: 4.6, repeatDelay: 2 }
          )}
        />
      </g>
      <Engraving x={115} y={139}>
        1–99
      </Engraving>
      <Engraving x={190} y={139}>
        100–999
      </Engraving>
      <Engraving x={272} y={139}>
        1K+
      </Engraving>
    </>
  )
}

function TrialPeriod(metal: Metal): ReactElement {
  return (
    <g filter={metal.shadow}>
      <Plate
        metal={metal}
        outline="M68 46h72q7 0 7 8v72q0 7-7 7H68q-7 0-7-7V54q0-8 7-8Z"
      />
      <path d="M62 66h84" stroke={metal.rim} />
      <path d="M79 42v11m50-11v11" stroke="#9b9b9b" strokeWidth="3.5" />
      <text
        x="103"
        y="106"
        fontSize="35"
        fontFamily="sans-serif"
        fontWeight="550"
        textAnchor="middle"
        fill={metal.silver}
      >
        14
      </text>
      <Engraving x={103} y={120} size={8}>
        TRIAL DAYS
      </Engraving>
      <motion.path
        d="M121 133h19q7 0 7-8v-17Z"
        fill={metal.recess}
        stroke={metal.rim}
        variants={cycle(
          { opacity: 0.75 },
          { opacity: [0.6, 1, 0.6] },
          { duration: 2.9, repeatDelay: 1.9 }
        )}
      />
    </g>
  )
}

function PrepaidBalance(metal: Metal): ReactElement {
  return (
    <>
      <path d="M28 123h155" stroke="#444" />
      <g filter={metal.shadow}>
        {[
          { x: 82, y: 113, r: 33 },
          { x: 82, y: 105, r: 33 },
          { x: 82, y: 97, r: 33 },
          { x: 126, y: 112, r: 28 },
          { x: 126, y: 104, r: 28 },
        ].map(({ x, y, r }) => (
          <g key={x + "-" + y}>
            <path
              d={`M${x - r} ${y - 4}a${r} 9 0 0 1 ${r * 2} 0v5a${r} 9 0 0 1 -${r * 2} 0Z`}
              fill={metal.face}
              stroke={metal.rim}
            />
            <ellipse
              cx={x}
              cy={y - 4}
              rx={r}
              ry="8.5"
              fill={metal.face}
              stroke={metal.rim}
            />
          </g>
        ))}
        <motion.g
          variants={cycle(
            { y: 0 },
            { y: [0, -4, 0] },
            { duration: 2.8, repeatDelay: 1.8 }
          )}
        >
          <g transform="rotate(-17 115 72)">
            <ellipse
              cx="116"
              cy="72"
              rx="24"
              ry="31"
              fill={metal.face}
              stroke={metal.rim}
            />
            <ellipse
              cx="113"
              cy="71"
              rx="23"
              ry="31"
              fill={metal.face}
              stroke={metal.rim}
            />
            <ellipse
              cx="113"
              cy="71"
              rx="18"
              ry="25"
              fill={metal.recess}
              stroke="#646464"
            />
            <path d="m114 55-10 17h9l-3 13 13-20h-10Z" fill={metal.silver} />
          </g>
        </motion.g>
      </g>
    </>
  )
}

function PriceQuote(metal: Metal): ReactElement {
  return (
    <g filter={metal.shadow}>
      <g transform="rotate(-7 100 86)">
        <Plate
          metal={metal}
          outline="M70 35h54l15 16v86H70q-5 0-5-5V40q0-5 5-5Z"
        />
        <path d="M123 36v16h15" fill={metal.recess} stroke={metal.rim} />
        <Engraving x={95} y={63}>
          QUOTE
        </Engraving>
        <path
          d="M77 76h44m-44 9h25m9 0h10m-44 10h20m14 0h10m-44 13h45"
          stroke="#898989"
          strokeWidth="1.3"
        />
      </g>
      <motion.g
        variants={cycle(
          { y: 0 },
          { y: [0, -3, 0] },
          { duration: 3.4, repeatDelay: 2.2 }
        )}
      >
        <path
          d="m118 121 5-17 28-32q3-4 8 0l2 2q3 3 0 7l-29 32Z"
          fill={metal.face}
          stroke={metal.rim}
        />
        <path d="m118 121 5-15 7 6Z" fill={metal.silver} />
        <path d="m129 104 24-27" stroke="#8b8b8b" />
      </motion.g>
    </g>
  )
}

function PlanComparison(metal: Metal): ReactElement {
  return (
    <g filter={metal.shadow}>
      <Plate
        metal={metal}
        outline="M98 38h204q8 0 8 8v82q0 8-8 8H98q-8 0-8-8V46q0-8 8-8Z"
      />
      <rect x="99" y="46" width="202" height="80" rx="4" fill={metal.recess} />
      <path
        d="M165 47v78m69-78v78m-134-54h200m-195 21h189m-189 16h189"
        stroke="#444"
      />
      <Engraving x={133} y={62}>
        BASIC
      </Engraving>
      <Engraving x={200} y={62}>
        PLUS
      </Engraving>
      <Engraving x={267} y={62}>
        PRO
      </Engraving>
      {[133, 200, 267].map((x, i) => (
        <g key={x} transform={`translate(${x} 0)`}>
          {[81, 99, 116].map((y, row) =>
            row <= i ? (
              <path
                key={y}
                d={`m-5 ${y} 3 3 7-7`}
                stroke={metal.silver}
                strokeWidth="1.6"
              />
            ) : (
              <path key={y} d={`M-3 ${y}h6`} stroke="#666" />
            )
          )}
        </g>
      ))}
      <motion.path
        d="M236 69h61"
        stroke="#bcbcbc"
        variants={cycle(
          { opacity: 0.65 },
          { opacity: [0.5, 1, 0.5] },
          { duration: 3, repeatDelay: 2 }
        )}
      />
    </g>
  )
}

function InvoiceSplit(metal: Metal): ReactElement {
  const route = "M155 88h37q9 0 14-6l21-17h32m-68 23q9 0 15 6l21 17h32"
  return (
    <>
      <path d={route} stroke="#161616" strokeWidth="4" />
      <path d={route} stroke="#727272" strokeWidth="1.4" />
      <g filter={metal.shadow}>
        <Plate
          metal={metal}
          outline="M87 43h65v86l-5-4-5 4-5-4-5 4-5-4-5 4-5-4-5 4-5-4-5 4-5-4-5 4-5-4Z"
        />
        <Engraving x={120} y={67}>
          TOTAL
        </Engraving>
        <path
          d="M98 77h43m-43 9h24m6 0h13m-43 10h18m12 0h13"
          stroke="#929292"
        />
        {[65, 111].map((y, i) => (
          <g key={y}>
            <rect
              x="247"
              y={y - 12}
              width="70"
              height="26"
              rx="12"
              fill={metal.face}
              stroke={metal.rim}
            />
            <circle
              cx="260"
              cy={y + 1}
              r="4"
              fill={metal.silver}
              opacity={i === 0 ? 1 : 0.6}
            />
            <Engraving x={286} y={y + 4}>
              {i === 0 ? "60%" : "40%"}
            </Engraving>
          </g>
        ))}
      </g>
      <motion.circle
        r="2.4"
        fill={metal.silver}
        variants={cycle(
          { cx: 192, cy: 88, opacity: 0.8 },
          {
            cx: [157, 192, 205, 227, 246],
            cy: [88, 88, 82, 65, 65],
            opacity: [0, 0.9, 0.9, 0.9, 0],
          },
          { duration: 2.5, repeatDelay: 2.5 }
        )}
      />
    </>
  )
}

function SpendCap(metal: Metal): ReactElement {
  return (
    <>
      <path d="M31 107h18m114 0h14" stroke="#494949" />
      <g filter={metal.shadow}>
        <Plate
          metal={metal}
          outline="M49 103a55 55 0 0 1 110 0v11q0 6-6 6H55q-6 0-6-6Z"
        />
        <path
          d="M60 103a44 44 0 0 1 88 0"
          fill={metal.recess}
          stroke={metal.rim}
        />
        {[0, 25, 50, 75, 100, 125, 150, 175].map((a) => (
          <path
            key={a}
            d="M66 103h5"
            transform={`rotate(${a} 104 103)`}
            stroke="#8c8c8c"
          />
        ))}
        <g transform="translate(104 103)">
          <motion.g
            variants={cycle(
              { rotate: 0 },
              { rotate: [-5, 6, 6, -5] },
              { duration: 3.6, repeatDelay: 2.1 }
            )}
          >
            <path d="m-2-2 28-25-23 29Z" fill={metal.silver} />
          </motion.g>
        </g>
        <Contact metal={metal} x={104} y={103} radius={6} lit />
        <path d="m136 68 9-8" stroke="#b8b8b8" strokeWidth="3.2" />
      </g>
      <Engraving x={104} y={139}>
        SPEND LIMIT
      </Engraving>
    </>
  )
}

function OverageRate(metal: Metal): ReactElement {
  return (
    <>
      <path d="M36 49h136m-135 79h135" stroke="#3e3e3e" strokeDasharray="2 5" />
      <g filter={metal.shadow} transform="rotate(-6 104 88)">
        <Plate
          metal={metal}
          outline="M49 61h105q8 0 8 8v39q0 8-8 8H49q-6 0-6-6V67q0-6 6-6Z"
        />
        <rect
          x="51"
          y="69"
          width="103"
          height="36"
          rx="4"
          fill={metal.recess}
          stroke={metal.rim}
        />
        <path d="M76 70v34m25-34v34m25-34v34" stroke="#4d4d4d" />
        {[65, 89, 114].map((x, i) => (
          <Engraving key={x} x={x} y={94} size={19}>
            {i === 2 ? "1" : "0"}
          </Engraving>
        ))}
        <motion.g
          variants={cycle(
            { y: 0, opacity: 0.9 },
            { y: [0, -1, 0], opacity: [0.7, 1, 0.7] },
            { duration: 1.8, repeatDelay: 2.4 }
          )}
        >
          <Engraving x={139} y={94} size={19}>
            +
          </Engraving>
        </motion.g>
      </g>
      <Engraving x={104} y={139}>
        EXTRA UNITS
      </Engraving>
    </>
  )
}

function AddonMenu(metal: Metal): ReactElement {
  const timing = {
    duration: 4.8,
    times: [0, 0.14, 0.34, 0.52, 0.69, 0.76, 1],
    repeatDelay: 1.8,
  }
  const connected = cycle(
    { opacity: 1 },
    { opacity: [1, 1, 0, 0, 0, 1, 1] },
    timing
  )
  const disconnected = cycle(
    { opacity: 0 },
    { opacity: [0, 0, 1, 1, 1, 0, 0] },
    timing
  )

  return (
    <>
      <g stroke="#464646" strokeWidth=".8">
        <path d="M28 72h16l8 8h15m-35 31h14l8-8h13m255-12h43" />
        <path d="M239 67v-8h64m-62 62v8h66" strokeDasharray="2 4" />
      </g>

      <g filter={metal.shadow}>
        <Plate
          metal={metal}
          depth={4}
          outline="M73 36h140l12 12v76l-11 12H73q-9 0-9-9V45q0-9 9-9Z"
        />
        <rect
          x="72"
          y="44"
          width="140"
          height="82"
          rx="6"
          fill={metal.recess}
          stroke={metal.rim}
          strokeWidth=".7"
        />
        <text
          x="82"
          y="61"
          fill="#b2b2b2"
          fontSize="9"
          letterSpacing="1.3"
          fontFamily="monospace"
        >
          ADD-ONS
        </text>
        <g
          fontSize="8.5"
          fontFamily="monospace"
          fill="#adadad"
          textAnchor="end"
        >
          <motion.text x="202" y="61" variants={disconnected}>
            01 ACTIVE
          </motion.text>
          <motion.text x="202" y="61" variants={connected}>
            02 ACTIVE
          </motion.text>
        </g>
        <path
          d="M82 68h120m-120 27h120"
          stroke="#535353"
          strokeOpacity=".6"
          strokeWidth=".75"
        />
        <g
          fontFamily="sans-serif"
          fontWeight="500"
          fontSize="12"
          fill="#cbcbcb"
        >
          <text x="82" y="86">
            Team seats
          </text>
          <text x="82" y="114">
            Storage
          </text>
        </g>
        <rect
          x="185"
          y="74"
          width="17"
          height="17"
          rx="5"
          fill={metal.face}
          stroke={metal.rim}
          strokeWidth=".7"
        />
        <path d="m189 82 3 3 6-6" stroke="#bdbdbd" strokeWidth="1.6" />
        <rect
          x="185"
          y="101"
          width="17"
          height="17"
          rx="5"
          fill={metal.face}
          stroke={metal.rim}
          strokeWidth=".7"
        />
        <motion.path
          d="M189.5 109.5h8m-4-4v8"
          stroke="#9b9b9b"
          strokeWidth="1.2"
          variants={disconnected}
        />
        <motion.path
          d="m189 109 3 3 6-6"
          stroke={metal.silver}
          strokeWidth="1.7"
          variants={connected}
        />

        <rect
          x="217"
          y="66"
          width="17"
          height="52"
          rx="4"
          fill="#171717"
          stroke={metal.rim}
        />
        <path d="M221 73v38m4-38v38" stroke="#454545" strokeWidth="1.2" />
        <motion.g
          variants={cycle({ x: 0 }, { x: [0, 0, 26, 26, 2, 0, 0] }, timing)}
        >
          <path
            d="M223 78h25v28h-25q-2 0-2-2V80q0-2 2-2Z"
            fill="#353535"
            stroke="#555"
          />
          {[82, 88, 94, 100].map((y) => (
            <path
              key={y}
              d={`M223 ${y}h18`}
              stroke="#969696"
              strokeWidth="2.3"
            />
          ))}
          <Plate
            metal={metal}
            depth={3}
            outline="M232 70h72l9 9v26l-9 9h-72q-3 0-3-3V73q0-3 3-3Z"
          />
          <path d="M235 74v35m4-35v35" stroke="#777" strokeWidth=".85" />
          <rect
            x="246"
            y="78"
            width="52"
            height="28"
            rx="4"
            fill={metal.recess}
            stroke={metal.rim}
            strokeWidth=".8"
          />
          <text
            x="272"
            y="96.5"
            fill="#d4d4d4"
            textAnchor="middle"
            fontFamily="monospace"
            fontSize="10.5"
            fontWeight="600"
          >
            100 GB
          </text>
          <circle
            cx="305"
            cy="92"
            r="2"
            fill="#313131"
            stroke="#646464"
            strokeWidth=".7"
          />
          <motion.circle
            cx="305"
            cy="92"
            r="1.5"
            fill={metal.silver}
            variants={connected}
          />
        </motion.g>
        <rect
          x="218"
          y="69"
          width="6"
          height="46"
          rx="2.5"
          fill={metal.face}
          stroke={metal.rim}
          strokeWidth=".8"
        />
      </g>
    </>
  )
}

export const pricingIllustrations = {
  "plan-ladder": { width: 400, Drawing: PlanLadder },
  "seat-bundle": { width: 208, Drawing: SeatBundle },
  "annual-savings": { width: 208, Drawing: AnnualSavings },
  "credit-wallet": { width: 208, Drawing: CreditWallet },
  "volume-breaks": { width: 400, Drawing: VolumeBreaks },
  "trial-period": { width: 208, Drawing: TrialPeriod },
  "prepaid-balance": { width: 208, Drawing: PrepaidBalance },
  "price-quote": { width: 208, Drawing: PriceQuote },
  "plan-comparison": { width: 400, Drawing: PlanComparison },
  "invoice-split": { width: 400, Drawing: InvoiceSplit },
  "spend-cap": { width: 208, Drawing: SpendCap },
  "overage-rate": { width: 208, Drawing: OverageRate },
  "addon-menu": { width: 400, Drawing: AddonMenu },
} satisfies Record<string, Illustration>

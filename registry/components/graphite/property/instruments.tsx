import * as motion from "motion/react-client"
import type { ReactElement } from "react"

import { cycle } from "@/registry/components/graphite/materials"
import type { PropertyInk } from "./materials"

const heights = [40, 71, 114, 89, 102]

export function ViewingActivity({ ink }: { ink: PropertyInk }): ReactElement {
  const charcoal = `${ink.id}-analytics-charcoal`
  const apricot = `${ink.id}-analytics-apricot`

  return (
    <>
      <defs>
        <linearGradient id={charcoal} x1="18%" y1="0%" x2="75%" y2="100%">
          <stop stopColor={ink.tone.panelTop} />
          <stop offset=".58" stopColor={ink.tone.panel} />
          <stop offset="1" stopColor={ink.tone.recess} />
        </linearGradient>
        <linearGradient id={apricot} x1="18%" y1="0%" x2="69%" y2="100%">
          <stop stopColor={ink.tone.flare} />
          <stop offset=".44" stopColor={ink.tone.accentEdge} />
          <stop offset="1" stopColor={ink.tone.accentBase} />
        </linearGradient>
      </defs>
      {heights.map((height, index) => (
        <rect
          key={height}
          x={35 + index * 32}
          y={151 - height}
          width="23"
          height={height}
          rx="11.5"
          fill={`url(#${index === 2 ? apricot : charcoal})`}
          stroke={ink.tone.rim}
          strokeWidth=".6"
        />
      ))}
      <motion.g
        variants={cycle(
          { y: 0 },
          { y: [0, -1.5, 0] },
          { duration: 2.8, repeatDelay: 2 }
        )}
      >
        <rect
          x="90"
          y="7"
          width="41"
          height="21"
          rx="5"
          fill={ink.tone.accent}
        />
        <path d="m106 27 4.5 4 4.5-4" fill={ink.tone.accent} />
        <text
          x="110.5"
          y="22.2"
          textAnchor="middle"
          fontSize="13"
          fontWeight="600"
          fill={ink.tone.onAccent}
        >
          +2K
        </text>
      </motion.g>
    </>
  )
}

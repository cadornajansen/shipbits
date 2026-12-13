import * as motion from "motion/react-client"
import type { ReactElement } from "react"
import { cycle } from "@/registry/components/graphite/materials"
import type { PropertyInk } from "./materials"

type StudioProps = { ink: PropertyInk }

export function ListingStudio({ ink }: StudioProps): ReactElement {
  const sheet = `${ink.id}-folio`
  const paper = `${ink.id}-model`
  const illuminated = `${ink.id}-relay`
  return (
    <>
      <defs>
        <linearGradient id={sheet} x1="0%" y1="5%" x2="86%" y2="92%">
          <stop stopColor={ink.tone.panelTop} />
          <stop offset=".25" stopColor={ink.tone.panel} />
          <stop offset=".69" stopColor={ink.tone.recess} />
          <stop offset="1" stopColor={ink.tone.undercoat} />
        </linearGradient>
        <linearGradient id={paper} x1="15%" y1="5%" x2="83%" y2="100%">
          <stop stopColor={ink.tone.metalLight} />
          <stop offset=".18" stopColor={ink.tone.metal} />
          <stop offset=".66" stopColor={ink.tone.metalDark} />
          <stop offset="1" stopColor={ink.tone.metalDark} />
        </linearGradient>
        <radialGradient id={illuminated}>
          <stop stopColor={ink.tone.accentEdge} stopOpacity=".32" />
          <stop
            offset=".35"
            stopColor={ink.tone.accentBase}
            stopOpacity=".15"
          />
          <stop offset="1" stopColor={ink.tone.accentBase} stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse
        cx="220"
        cy="109"
        rx="72"
        ry="68"
        fill={`url(#${illuminated})`}
      />
      <g fill={`url(#${sheet})`}>
        <path d="M4 50q0-7 6-5l59 16v90l-59 18q-6 2-6-5Z" opacity=".34" />
        <path d="M33 39q0-7 6-5l72 20v102l-72 24q-6 2-6-5Z" opacity=".62" />
        <path d="M64 36q0-8 7-6l63 18v115l-63 23q-7 2-7-5Z" opacity=".78" />
        <path d="M436 50q0-7-6-5l-59 16v90l59 18q6 2 6-5Z" opacity=".34" />
        <path d="M407 39q0-7-6-5l-72 20v102l72 24q6 2 6-5Z" opacity=".62" />
        <path d="M376 36q0-8-7-6l-63 18v115l63 23q7 2 7-5Z" opacity=".78" />
      </g>
      <path
        d="M175 109h19q8 0 12 4m28 0q4-4 12-4h19"
        stroke={ink.tone.trace}
        opacity=".68"
        strokeWidth="1.25"
        strokeDasharray=".2 3"
        strokeLinecap="round"
      />
      <g filter={ink.shade}>
        <path
          d="M88 39q0-8 7-6l72 22q5 1.5 5 7v91q0 6-5 8l-72 23q-7 2-7-5Z"
          stroke={ink.tone.rim}
          strokeWidth=".6"
          fill={`url(#${sheet})`}
        />
        <path
          d="M352 39q0-8-7-6l-72 22q-5 1.5-5 7v91q0 6 5 8l72 23q7 2 7-5Z"
          stroke={ink.tone.rim}
          strokeWidth=".6"
          fill={`url(#${sheet})`}
        />
        <path
          d="m104 91 26-32q1-1.4 3-.5l3 2.4 21 33v36q0 3-3 4l-47 12q-3 .8-3-2Z"
          fill={ink.tone.metalDark}
        />
        <path
          d="m110 93 24-31q1.1-1.1 2.1.5l23 33v35q0 3-3 4l-43 10q-3 .8-3-2Z"
          fill={`url(#${paper})`}
        />
        <path
          d="m110 94 25-32 12 16"
          stroke={ink.tone.metalLight}
          opacity=".34"
          strokeWidth=".7"
        />
        <path
          d="m286 94 20-28q1.5-2.3 3-.4l21 21v55l-44-10Z"
          fill={ink.tone.recess}
        />
        <path
          d="m286 94 20-28q1.5-2.3 3-.4l21 21"
          stroke={ink.tone.metalDark}
          strokeOpacity=".42"
          strokeWidth=".8"
        />
        <path d="m311 115 9 1v13l-9-1.6Z" fill={ink.tone.trace} />
        <path
          d="m312 116 7 1v11l-7-1.5Z"
          fill={ink.tone.accentBase}
          opacity=".58"
        />
      </g>
      <g fill={ink.tone.accent}>
        <circle cx="177" cy="109" r="1.6" />
        <circle cx="263" cy="109" r="1.6" />
      </g>
      <circle
        cx="220"
        cy="109"
        r="10.5"
        fill={ink.tone.undercoat}
        opacity=".66"
      />
      <circle
        cx="220"
        cy="109"
        r="8.2"
        fill={ink.tone.panel}
        stroke={ink.tone.trace}
        strokeWidth=".85"
      />
      <motion.path
        d="M216 109h7m-3-3 3 3-3 3"
        stroke={ink.tone.flare}
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        variants={cycle(
          { x: 0 },
          { x: [0, 0, 1.3, 0] },
          { duration: 3.5, repeatDelay: 1 }
        )}
      />
    </>
  )
}

export function SolarOrbit({ ink }: StudioProps): ReactElement {
  const surface = `${ink.id}-market-sphere`
  const seam = `${ink.id}-market-emboss`
  const pill = `${ink.id}-market-label`
  return (
    <>
      <defs>
        <radialGradient id={surface} cx="35%" cy="13%" r="88%">
          <stop stopColor={ink.tone.metalDark} />
          <stop offset=".27" stopColor={ink.tone.panelTop} />
          <stop offset=".7" stopColor={ink.tone.panel} />
          <stop offset=".94" stopColor={ink.tone.recess} />
          <stop offset="1" stopColor={ink.tone.recess} />
        </radialGradient>
        <linearGradient id={seam} x1="83%" y1="0%" x2="35%" y2="100%">
          <stop stopColor={ink.tone.metalDark} />
          <stop offset=".5" stopColor={ink.tone.panel} />
          <stop offset="1" stopColor="#191919" />
        </linearGradient>
        <linearGradient id={pill} x1="15%" y1="0%" x2="80%" y2="100%">
          <stop stopColor={ink.tone.flare} />
          <stop offset=".47" stopColor={ink.tone.accentEdge} />
          <stop offset="1" stopColor={ink.tone.accentBase} />
        </linearGradient>
      </defs>
      <circle
        cx="100"
        cy="88"
        r="63"
        fill={`url(#${surface})`}
        stroke={ink.tone.rim}
        strokeWidth=".75"
      />
      <path
        d="M88 26c25 11 39 30 34 50-5 17-26 20-30 35-4 15 5 29 14 39 39-5 61-34 56-70-4-28-25-51-52-54Z"
        fill={`url(#${seam})`}
        opacity=".78"
      />
      <path
        d="M125 60c5 24-10 31-23 40-18 12-14 30 1 48"
        stroke={ink.tone.metal}
        strokeWidth=".8"
        opacity=".22"
      />
      <circle cx="78" cy="78" r="6.8" fill={ink.tone.metalDark} />
      <circle cx="78" cy="77" r="2.1" fill={ink.tone.accent} />
      <circle cx="62" cy="109" r="3.3" fill={ink.tone.panelTop} />
      <circle cx="114" cy="112" r="3.1" fill={ink.tone.panelTop} />
      <g filter={ink.shade}>
        <rect
          x="23"
          y="36"
          width="99"
          height="29"
          rx="14.5"
          fill={`url(#${pill})`}
        />
        <path d="m33 49 5.5-4.7 5.5 4.7v6.3H33Z" fill={ink.tone.ivory} />
        <text
          x="52"
          y="54.6"
          fontSize="11.2"
          fill={ink.tone.onAccent}
          fontWeight="600"
        >
          BZ House
        </text>
      </g>
      <motion.g
        variants={cycle(
          { y: 0 },
          { y: [0, -2.2, 0] },
          { duration: 5.3, repeatDelay: 1 }
        )}
      >
        <circle cx="147" cy="30" r="3" fill={ink.ember} />
        <circle cx="30" cy="106" r="2.4" fill={ink.ember} />
        <circle
          cx="163"
          cy="143"
          r="4.6"
          fill={ink.ember}

        />
      </motion.g>
    </>
  )
}

export function AccessHub({ ink }: StudioProps): ReactElement {
  const base = `${ink.id}-hub-pad`
  const enamel = `${ink.id}-hub-enamel`
  const house = `${ink.id}-hub-house`
  return (
    <>
      <defs>
        <linearGradient id={base} x1="27%" y1="0%" x2="72%" y2="94%">
          <stop stopColor={ink.tone.panelTop} />
          <stop offset=".29" stopColor={ink.tone.panel} />
          <stop offset="1" stopColor={ink.tone.recess} />
        </linearGradient>
        <linearGradient id={enamel} x1="20%" y1="0%" x2="62%" y2="100%">
          <stop stopColor={ink.tone.flare} />
          <stop offset=".38" stopColor={ink.tone.accent} />
          <stop offset=".75" stopColor={ink.tone.accentEdge} />
          <stop offset="1" stopColor={ink.tone.accentBase} />
        </linearGradient>
        <linearGradient id={house} x1="30%" y1="0%" x2="61%" y2="100%">
          <stop stopColor={ink.tone.ivory} />
          <stop offset=".55" stopColor={ink.tone.paper} />
          <stop offset="1" stopColor={ink.tone.paperShade} />
        </linearGradient>
      </defs>
      <path
        d="M50 87h240"
        stroke={ink.tone.trace}
        strokeWidth="1"
        strokeDasharray=".45 3"
        strokeLinecap="round"
      />
      <circle
        cx="170"
        cy="85"
        r="64"
        fill={`url(#${base})`}
        stroke={ink.tone.rim}
        strokeWidth=".75"
      />
      <g filter={ink.shade}>
        <rect
          x="132"
          y="42"
          width="76"
          height="83"
          rx="16"
          fill={ink.tone.accentBase}
        />
        <rect
          x="132"
          y="38"
          width="76"
          height="81"
          rx="15"
          fill={`url(#${enamel})`}
        />
        <path
          d="M145 71.5 168 51q1.6-1.4 3.1 0L195 72v27q0 6-6 6h-38q-6 0-6-6Z"
          fill={ink.tone.accentEdge}
          transform="translate(0 2.7)"
        />
        <path
          d="M145 71.5 168 51q1.6-1.4 3.1 0L195 72v27q0 6-6 6h-38q-6 0-6-6Z"
          fill={`url(#${house})`}
        />
        <rect
          x="172"
          y="72"
          width="28"
          height="11"
          rx="5.5"
          fill={ink.tone.ivory}
        />
        <circle cx="178" cy="77.5" r="3.4" fill={ink.tone.metalDark} />
        <circle cx="178" cy="76.7" r=".9" fill={ink.tone.paper} />
        <path
          d="M176.4 79q1.6-2.3 3.2 0"
          stroke={ink.tone.paper}
          strokeWidth=".8"
        />
        <path
          d="M184 76.6h10m-10 2.5h6"
          stroke={ink.tone.paperShade}
          strokeWidth=".9"
          strokeLinecap="round"
        />
        <rect
          x="141"
          y="85"
          width="27"
          height="10"
          rx="5"
          fill={ink.tone.ivory}
        />
        <circle cx="146.2" cy="90" r="3" fill={ink.tone.accent} />
        <path
          d="M145 90h2.4m-1.2-1.2v2.4"
          stroke={ink.tone.ivory}
          strokeWidth=".7"
        />
        <path
          d="M152 89h10m-10 2.3h5"
          stroke={ink.tone.paperShade}
          strokeWidth=".8"
        />
      </g>
      <g fill={`url(#${base})`}>
        <circle cx="43" cy="93" r="19" />
        <circle cx="297" cy="73" r="19" />
      </g>
      <circle cx="43" cy="88.7" r="3.4" fill={ink.pale} />
      <path d="M37 98q.5-5.8 6-5.8t6 5.8q-6 2.2-12 0Z" fill={ink.pale} />
      <path d="m291 72 5.4-5 5 4.8v6h-10.4Z" fill={ink.pale} />
      <circle
        cx="300.5"
        cy="76"
        r="3.2"
        fill={ink.tone.metalDark}
        stroke={ink.tone.paper}
        strokeWidth="1"
      />
      <path d="m303 78.5 2.3 2.4" stroke={ink.tone.paper} strokeWidth="1.3" />
      {[102, 238].map((x, i) => (
        <motion.g
          key={x}
          variants={cycle(
            { opacity: 0.8 },
            { opacity: [0.8, 0.8, 1, 0.8] },
            { duration: 3.7, delay: i * 0.53, repeatDelay: 0.7 }
          )}
        >
          <circle
            cx={x}
            cy="85"
            r="7.6"
            fill={ink.tone.recess}
            stroke={ink.tone.trace}
            strokeWidth="1"
          />
          <path
            d={`m${x + 1.3} 80.9-4.2 4.7h2.5l-.9 3.4 4.1-4.8h-2.5Z`}

            fill={ink.tone.accent}
          />
        </motion.g>
      ))}
    </>
  )
}

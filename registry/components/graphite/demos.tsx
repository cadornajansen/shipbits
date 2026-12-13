import * as motion from "motion/react-client"
import type { ReactElement } from "react"

import {
  Contact,
  Plate,
  cycle,
  type Illustration,
  type Metal,
} from "@/registry/components/graphite/materials"

function CurveEditor(metal: Metal): ReactElement {
  // Each frame drives the Bézier control point, its tangent and the physical handle.
  const positions = [
    [228, 105],
    [228, 105],
    [195, 50],
    [195, 50],
    [228, 105],
    [228, 105],
  ] as const
  const curve = positions.map(([x, y]) => `M110 117C158 117 ${x} ${y} 272 64`)
  const tangent = positions.map(([x, y]) => `M272 64L${x} ${y}`)
  const timing = { duration: 4.8, times: [0, 0.14, 0.43, 0.61, 0.89, 1] }
  return (
    <g filter={metal.shadow}>
      <Plate
        metal={metal}
        depth={4}
        outline="M86 27h225q13 0 15 13v88q0 13-13 14H86q-13 0-13-13V40q0-13 13-13Z"
      />
      <rect
        x="83"
        y="36"
        width="220"
        height="97"
        rx="8"
        fill={metal.recess}
        stroke="#252525"
        strokeWidth="2"
      />
      <path d="M89 38h207m-211 84V46" stroke="#828282" strokeOpacity=".27" />
      <g stroke="#535353" strokeWidth=".85" opacity=".72">
        <path d="M104 101h4m-4-20h4m-4-19h4m16 62v-3m27 3v-3m27 3v-3m27 3v-3m27 3v-3m27 3v-3m27 3v-3" />
        <path d="M109 81h172" strokeDasharray="1 7" opacity=".55" />
      </g>
      <path d="M110 117h48" stroke="#767676" strokeWidth="1" />
      <circle cx="158" cy="117" r="2.5" fill={metal.face} stroke="#a0a0a0" />
      <motion.path
        d={tangent[0]}
        stroke="#858585"
        strokeWidth="1.1"
        variants={cycle({ d: tangent[0] }, { d: tangent }, timing)}
      />
      <motion.path
        d={curve[0]}
        stroke={metal.silver}
        strokeWidth="2.4"
        variants={cycle({ d: curve[0] }, { d: curve }, timing)}
      />
      <Contact x={110} y={117} radius={3.8} metal={metal} lit />
      <Contact x={272} y={64} radius={3.8} metal={metal} lit />
      <motion.g
        variants={cycle(
          { x: positions[0][0], y: positions[0][1] },
          { x: positions.map(([x]) => x), y: positions.map(([, y]) => y) },
          timing
        )}
      >
        <circle r="7.5" fill="#363636" stroke="#8b8b8b" strokeWidth=".8" />
        <circle r="3.2" fill={metal.silver} />
        <path
          d="m5 4 4 15 3-5 5-2Z"
          fill="#333"
          stroke="#bababa"
          strokeWidth=".9"
        />
      </motion.g>
      <rect
        x="309"
        y="62"
        width="8"
        height="46"
        rx="4"
        fill={metal.recess}
        stroke="#565656"
        strokeWidth=".7"
      />
      <path d="M312 72h2m-2 4h2m-2 4h2" stroke="#777" strokeWidth=".8" />
      <circle cx="313" cy="100" r="1.7" fill="#aaa" />
    </g>
  )
}

function ScrubPreview(metal: Metal): ReactElement {
  return (
    <g filter={metal.shadow}>
      <Plate
        metal={metal}
        outline="M81 52h238q8 0 8 8v54q0 8-8 8H81q-8 0-8-8V60q0-8 8-8Z"
      />
      {Array.from({ length: 21 }, (_, i) => (
        <g key={i} fill="#252525">
          <rect x={81 + i * 11.6} y="56" width="5" height="4" rx="1" />
          <rect x={81 + i * 11.6} y="114" width="5" height="4" rx="1" />
        </g>
      ))}
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${82 + i * 60} 64)`}>
          <rect width="56" height="46" rx="3" fill={metal.recess} />
          <circle cx={15 + i * 5} cy={15 - i} r="5" fill={metal.face} />
          <path
            d={`M2 43l${15 + i * 2}-17 9 10 9-6 17 13Z`}
            fill={metal.face}
          />
        </g>
      ))}
      <motion.g
        variants={cycle(
          { x: 0 },
          { x: [0, 59, 118, 0] },
          { duration: 5, repeatDelay: 1 }
        )}
      >
        <path d="M135 51v72" stroke={metal.silver} strokeWidth="1.8" />
        <path d="M128 41h14v7l-7 7-7-7Z" fill={metal.silver} />
      </motion.g>
    </g>
  )
}

function CropHandles(metal: Metal): ReactElement {
  return (
    <g filter={metal.shadow}>
      <Plate metal={metal} outline="M54 41h100q5 0 5 6v84H49V47q0-6 5-6Z" />
      <rect x="55" y="48" width="98" height="74" rx="3" fill={metal.recess} />
      <circle cx="121" cy="68" r="10" fill={metal.face} />
      <path d="m56 115 25-29 16 15 13-10 35 30H56Z" fill={metal.face} />
      <motion.g
        variants={cycle(
          { x: 0, y: 0 },
          { x: [0, 5, 0], y: [0, -3, 0] },
          { duration: 3.7, repeatDelay: 1.2 }
        )}
      >
        <rect
          x="65"
          y="56"
          width="77"
          height="57"
          stroke="#838383"
          strokeDasharray="2 4"
        />
        <path
          d="M63 66V54h13m56 0h12v12m0 37v12h-12m-56 0H63v-12"
          stroke={metal.silver}
          strokeWidth="2.5"
        />
      </motion.g>
    </g>
  )
}

function ThresholdSlider(metal: Metal): ReactElement {
  return (
    <g filter={metal.shadow}>
      <Plate
        metal={metal}
        outline="M44 48h120q6 0 6 6v65q0 6-6 6H44q-6 0-6-6V54q0-6 6-6Z"
        fill={metal.recess}
      />
      {[7, 13, 18, 29, 36, 30, 25, 15, 19, 11, 9, 5].map((h, i) => (
        <rect
          key={i}
          x={51 + i * 9}
          y={98 - h}
          width="6"
          height={h}
          rx="1.5"
          fill={i < 6 ? metal.face : "#393939"}
        />
      ))}
      <path d="M49 105h111" stroke="#565656" />
      <motion.g
        variants={cycle(
          { x: 0 },
          { x: [0, 16, 0] },
          { duration: 3.8, repeatDelay: 1.1 }
        )}
      >
        <path d="M102 56v49" stroke="#c1c1c1" strokeWidth="1.2" />
        <path d="m102 102 5 6v6H97v-6Z" fill={metal.silver} />
      </motion.g>
    </g>
  )
}

function LiveDiff(metal: Metal): ReactElement {
  return (
    <g filter={metal.shadow}>
      {[0, 1].map((i) => (
        <g key={i} transform={`translate(${78 + i * 145} 39)`}>
          <Plate
            metal={metal}
            outline="M6 0h80l15 15v74q0 6-6 6H6q-6 0-6-6V6q0-6 6-6Z"
          />
          <path d="M85 2v15h13" stroke="#757575" />
          <path
            d="M14 24h43m-43 10h61m-61 29h51m-51 10h34"
            stroke="#7c7c7c"
            strokeWidth="2"
          />
          <rect
            x="8"
            y="41"
            width="84"
            height="14"
            rx="3"
            fill={metal.recess}
          />
          <path
            d={i ? "M15 48h7m-3.5-3.5v7m11-3.5h44" : "M15 48h7m8 0h35"}
            stroke={metal.silver}
            strokeWidth="1.2"
          />
        </g>
      ))}
      <path d="M185 85h32" stroke="#555" strokeDasharray="2 3" />
      <motion.path
        d="m194 80 6 5-6 5"
        stroke={metal.silver}
        variants={cycle(
          { x: 0 },
          { x: [0, 8, 0] },
          { duration: 2.5, repeatDelay: 1.5 }
        )}
      />
    </g>
  )
}

function SnapGuides(metal: Metal): ReactElement {
  const timing = { duration: 4.6, times: [0, 0.12, 0.32, 0.44, 0.64, 0.7, 1] }
  return (
    <>
      <path
        d="M30 128h53m7 0h13m-1-2v5m65-13h10"
        stroke="#414141"
        strokeWidth=".8"
      />
      <g filter={metal.shadow}>
        <Plate
          metal={metal}
          depth={3}
          fill={metal.recess}
          outline="M51 59h34q6 0 6 6v32q0 4 4 4h7v17H51q-7 0-7-7V66q0-7 7-7Z"
        />
        <path d="M47 78V67q0-5 5-5h17" stroke="#717171" strokeWidth=".8" />
        <circle cx="67" cy="87" r="6.5" stroke="#515151" fill="#252525" />
        <path d="M64 87h6m-3-3v6" stroke="#7b7b7b" strokeWidth="1" />
      </g>
      <motion.g
        variants={cycle(
          { opacity: 0.72 },
          { opacity: [0.72, 0.4, 0.12, 0.12, 0.22, 0.95, 0.72] },
          timing
        )}
      >
        <path
          d="M102 38v94M28 118h145"
          stroke="#a7a7a7"
          strokeWidth=".9"
          strokeDasharray="2 3"
        />
        <path d="M97 118h10m-5-5v10" stroke={metal.silver} strokeWidth="1.3" />
      </motion.g>
      <motion.g
        variants={cycle(
          { x: 0, y: 0 },
          { x: [0, 0, 17, 17, 3, 0, 0], y: [0, 0, -21, -21, -4, 0, 0] },
          timing
        )}
      >
        <g filter={metal.shadow}>
          <Plate
            metal={metal}
            depth={3}
            outline="M108 73h39q6 0 6 6v33q0 6-6 6h-39q-6 0-6-6V79q0-6 6-6Z"
          />
          <rect
            x="108"
            y="79"
            width="39"
            height="32"
            rx="3"
            fill={metal.recess}
          />
          <path
            d="M115 89h17m-17 5h24m-24 5h12"
            stroke={metal.silver}
            strokeOpacity=".68"
            strokeWidth="1.15"
          />
        </g>
        <path
          d="M102 80v-7h7m37 0h7v7m0 31v7h-7m-37 0h-7v-7"
          stroke="#b0b0b0"
          strokeWidth=".95"
        />
        <rect
          x="100"
          y="116"
          width="4"
          height="4"
          rx=".8"
          fill={metal.silver}
        />
      </motion.g>
    </>
  )
}

function LayerBlend(metal: Metal): ReactElement {
  const slab =
    "M53 73 98 48q5-3 10 0l47 25q5 3 0 6l-47 26q-5 3-10 0L53 79q-5-3 0-6Z"
  return (
    <g filter={metal.shadow}>
      <g transform="translate(0 25)">
        <Plate metal={metal} outline={slab} />
      </g>
      <motion.g
        variants={cycle(
          { y: 0 },
          { y: [0, 12, 0] },
          { duration: 4, repeatDelay: 0.8 }
        )}
      >
        <path d={slab} fill={metal.face} fillOpacity=".78" stroke={metal.rim} />
        <ellipse cx="98" cy="76" rx="18" ry="10" fill="#929292" opacity=".5" />
        <ellipse
          cx="112"
          cy="76"
          rx="18"
          ry="10"
          fill={metal.silver}
          opacity=".5"
        />
      </motion.g>
    </g>
  )
}

export const demoIllustrations = {
  "curve-editor": { width: 400, Drawing: CurveEditor },
  "scrub-preview": { width: 400, Drawing: ScrubPreview },
  "crop-handles": { width: 208, Drawing: CropHandles },
  "threshold-slider": { width: 208, Drawing: ThresholdSlider },
  "live-diff": { width: 400, Drawing: LiveDiff },
  "snap-guides": { width: 208, Drawing: SnapGuides },
  "layer-blend": { width: 208, Drawing: LayerBlend },
} satisfies Record<string, Illustration>

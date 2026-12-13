import { useId, type ReactElement } from "react"
import { motion, type MotionValue } from "motion/react"
import type { GrainMetric } from "./metrics"

// Each mesh has a different light source and a pocket of deeper color.
const palettes = {
  ember: {
    base: "bg-[linear-gradient(145deg,#fe5426,#750d16_59%,#b83c10)]",
    mesh: "bg-[radial-gradient(ellipse_48%_31%_at_37%_83%,#ffc787_0%,#f99153_41%,transparent_93%),radial-gradient(ellipse_26%_43%_at_90%_22%,#230708_0%,transparent_92%),radial-gradient(ellipse_48%_39%_at_63%_25%,#590b13_20%,#731013_49%,transparent_94%),radial-gradient(ellipse_47%_53%_at_8%_17%,#ff6139_8%,transparent_85%),linear-gradient(163deg,#e33318_27%,#d42a13_53%,#fd7030_71%,#841621)]",
    duration: 18,
  },
  grove: {
    base: "bg-[linear-gradient(145deg,#83ce42,#0a574e_54%,#172906)]",
    mesh: "bg-[radial-gradient(ellipse_44%_33%_at_43%_10%,#70efaa_6%,#44d79c_35%,transparent_85%),radial-gradient(ellipse_36%_41%_at_61%_68%,#084652_16%,transparent_88%),radial-gradient(ellipse_42%_45%_at_51%_51%,#218466_22%,#177458_56%,transparent_96%),radial-gradient(ellipse_25%_50%_at_9%_73%,#c1ed51_6%,transparent_98%),radial-gradient(ellipse_37%_37%_at_81%_10%,#affe23_5%,transparent_93%),linear-gradient(139deg,#b8e225_3%,#49ce70_28%,#8aca29_48%,#0f3119_69%,#0a1603_84%)]",
    duration: 22,
  },
  iris: {
    base: "bg-[linear-gradient(135deg,#8c89fc,#211773_54%,#3766e6)]",
    mesh: "bg-[radial-gradient(ellipse_44%_35%_at_71%_76%,#fcc9ef_0%,#be95ff_32%,transparent_93%),radial-gradient(ellipse_47%_59%_at_69%_20%,#110943_4%,#262073_44%,transparent_92%),radial-gradient(ellipse_53%_49%_at_20%_13%,#92b7ff_7%,#4a58ed_50%,transparent_96%),linear-gradient(152deg,#aca4ff,#3940db_41%,#5343bf_58%,#151346_84%)]",
    duration: 14,
  },
}

function Grain({ amount }: { amount: number }): ReactElement {
  const id = useId()
  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute inset-0 size-full"
      style={{ opacity: amount }}
    >
      <defs>
        <filter
          id={id + "-noise"}
          x="0"
          y="0"
          width="100%"
          height="100%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency=".83"
            numOctaves="3"
            stitchTiles="stitch"
          />
          {/* Use one noise channel for all three colors, with uniform opacity. */}
          <feColorMatrix
            type="matrix"
            values="0 0 0 1.55 -0.275
                                                0 0 0 1.55 -0.275
                                                0 0 0 1.55 -0.275
                                                0 0 0 0 1"
          />
        </filter>
        <pattern
          id={id + "-tile"}
          width="112"
          height="112"
          patternUnits="userSpaceOnUse"
        >
          <rect width="112" height="112" filter={`url(#${id}-noise)`} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id}-tile)`} />
    </svg>
  )
}

export type FaceProps = {
  card: GrainMetric
  corner: number | string
  grain: number
  speed: number
  playing: boolean
  contentOffset?: string | MotionValue<string>
}

export function CardFace({
  card,
  corner,
  grain,
  speed,
  playing,
  contentOffset = "0%",
}: FaceProps): ReactElement {
  const palette = palettes[card.tone]
  const drift = playing && speed > 0
  return (
    <span
      style={{ borderRadius: corner }}
      className={`@container pointer-events-none relative isolate block aspect-[11/10] w-full overflow-hidden text-left font-sans text-white select-none ${palette.base}`}
    >
      <motion.span
        className={`absolute -inset-[14%] ${palette.mesh}`}
        initial={false}
        animate={
          drift
            ? {
                x: ["0%", "4%", "-3%", "0%"],
                y: ["0%", "-3%", "4%", "0%"],
                rotate: [0, 4, -3, 0],
              }
            : { x: "0%", y: "0%", rotate: 0 }
        }
        transition={
          drift
            ? {
                duration: palette.duration / speed,
                repeat: Infinity,
                ease: "easeInOut",
              }
            : { duration: 0 }
        }
      />
      <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,#08031918_24%,transparent_52%,transparent_61%,#0d021963_90%,#0805197d)]" />
      {playing && (
        <span className="absolute inset-0 bg-[radial-gradient(circle_at_var(--light-x,50%)_var(--light-y,50%),#ffffff24,transparent_65%)] opacity-0 transition-opacity duration-300 group-hover/metric:opacity-100" />
      )}
      <Grain amount={grain} />
      <motion.span
        className="absolute inset-0 flex flex-col px-[12cqw] py-[8.2cqw] [text-shadow:0_1px_4px_#17091b30]"
        style={{ x: contentOffset }}
      >
        <span className="flex items-center justify-between gap-[2cqw]">
          <span className="truncate text-[5.7cqw] leading-[1.2] font-medium tracking-[-0.025em] @max-[135px]:text-[8.7cqw]">
            {card.label}
          </span>
          {card.status && (
            <span className="max-w-[44%] truncate rounded-full bg-white/12 px-[3.2cqw] py-[1.75cqw] font-mono text-[3.85cqw] leading-none font-medium tracking-[0.065em] uppercase shadow-[inset_0_0_0_1px_#ffffff30] @max-[135px]:absolute @max-[135px]:bottom-[7.5cqw] @max-[135px]:max-w-full @max-[135px]:text-[6.5cqw]">
              {card.status}
            </span>
          )}
        </span>
        <span className="mt-[4.7cqw] flex items-baseline gap-[2.6cqw]">
          <span className="truncate text-[20cqw] leading-[1.05] font-medium tracking-[-0.07em] tabular-nums @max-[135px]:text-[24cqw]">
            {card.value}
          </span>
          <span className="max-w-[34%] truncate text-[6cqw] leading-none font-medium tracking-[-0.03em] text-white/80 @max-[135px]:text-[9cqw]">
            {card.unit}
          </span>
        </span>
        <span className="mt-auto line-clamp-2 max-w-[80%] text-[5cqw] leading-[1.25] font-medium tracking-[-0.012em] text-balance text-white/95 @max-[135px]:hidden">
          {card.description}
        </span>
      </motion.span>
    </span>
  )
}

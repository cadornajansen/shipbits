import type { TargetAndTransition, Transition, Variants } from "motion/react"
import type { ReactElement } from "react"

type MaterialFinish = {
  face: readonly [string, string, string, string]
  rim: readonly [string, string, string, string]
  recess: readonly [string, string, string]
  highlight: readonly [string, string, string, string, string]
  intensity: readonly [string, string, string, string, string, string]
  satin: readonly [string, string, string, string, string, string]
  base: string
  underside: string
  trace: string
  engraving: string
  relief: number
  edgeWidth: number
  shadow: { y: number; blur: number; color: string; opacity: number }
}

export const graphiteFinish: MaterialFinish = {
  face: ["#5c5c5c", "#4b4b4b", "#393939", "#2d2d2d"],
  rim: ["#959595", "#737373", "#414141", "#626262"],
  recess: ["#1c1c1c", "#252525", "#323232"],
  highlight: ["#858585", "#bcbcbc", "#d4d4d4", "#a4a4a4", "#777777"],
  intensity: ["#292929", "#393939", "#444444", "#565656", "#707070", "#919191"],
  satin: ["#363636", "#515151", "#5b5b5b", "#434343", "#303030", "#383838"],
  base: "#242424",
  underside: "#1a1a1a",
  trace: "#515151",
  engraving: "#737373",
  relief: 1,
  edgeWidth: 0.85,
  shadow: { y: 4, blur: 3.4, color: "#090909", opacity: 0.48 },
}

export type Metal = {
  finish: MaterialFinish
  face: string
  rim: string
  recess: string
  silver: string
  shadow: string
}

export function cycle(
  still: TargetAndTransition,
  frames: TargetAndTransition,
  timing: Transition
): Variants {
  return {
    still: { ...still, transition: { duration: 0 } },
    loop: {
      ...frames,
      transition: {
        type: "tween",
        ease: "easeInOut",
        repeat: Infinity,
        ...timing,
      },
    },
  }
}

export type Illustration = {
  width: number
  description?: string
  Drawing: (metal: Metal) => ReactElement
}

type PlateProps = {
  outline: string
  metal: Metal
  fill?: string
  depth?: number
}

export function Plate({
  outline,
  metal,
  fill = metal.face,
  depth = 3,
}: PlateProps): ReactElement {
  return (
    <>
      <path
        d={outline}
        transform={`translate(0 ${depth * metal.finish.relief})`}
        fill={metal.finish.base}
        stroke={metal.finish.underside}
        strokeWidth=".9"
      />
      <path
        d={outline}
        fill={fill}
        stroke={metal.rim}
        strokeWidth={metal.finish.edgeWidth}
      />
    </>
  )
}

type ContactProps = {
  x: number
  y: number
  radius: number
  metal: Metal
  lit?: boolean
}

export function Contact({
  x,
  y,
  radius,
  metal,
  lit = false,
}: ContactProps): ReactElement {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cy="1.5" r={radius} fill="#151515" />
      <circle r={radius} fill={metal.face} stroke={metal.rim} />
      <circle r={radius * 0.48} fill={lit ? metal.silver : metal.recess} />
    </g>
  )
}

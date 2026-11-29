import type { ReactElement } from "react"

type Paint = {
  panelTop: string
  panel: string
  recess: string
  metalLight: string
  metal: string
  metalDark: string
  ivory: string
  paper: string
  paperShade: string
  flare: string
  accent: string
  accentEdge: string
  accentBase: string
  trace: string
  undercoat: string
  onAccent: string
  rim: string
}

const graphitePaint: Paint = {
  panelTop: "#414141",
  panel: "#2d2d2d",
  recess: "#191919",
  metalLight: "#cfcfcf",
  metal: "#8e8e8e",
  metalDark: "#505050",
  ivory: "#f0f0f0",
  paper: "#d4d4d4",
  paperShade: "#ababab",
  flare: "#e7e7e7",
  accent: "#bcbcbc",
  accentEdge: "#909090",
  accentBase: "#5e5e5e",
  trace: "#767676",
  undercoat: "#363636",
  onAccent: "#242424",
  rim: "#747474",
}

export type PropertyInk = {
  id: string
  tone: Paint
  ember: string
  pale: string
  halo: string
  shade: string
}

export function propertyInk(id: string): PropertyInk {
  const paint = (name: string): string => `url(#${id}-${name})`
  return {
    id,
    tone: graphitePaint,
    ember: paint("ember"),
    pale: paint("pale"),
    halo: paint("halo"),
    shade: paint("shade"),
  }
}

export function PropertyMaterials({ ink }: { ink: PropertyInk }): ReactElement {
  const { id, tone } = ink
  return (
    <defs>
      <linearGradient id={`${id}-ember`} x1="14%" y1="0%" x2="70%" y2="100%">
        <stop stopColor={tone.flare} />
        <stop offset=".28" stopColor={tone.accent} />
        <stop offset=".7" stopColor={tone.accentEdge} />
        <stop offset="1" stopColor={tone.accentBase} />
      </linearGradient>
      <linearGradient id={`${id}-pale`} x1="0%" y1="0%" x2="83%" y2="100%">
        <stop stopColor={tone.ivory} />
        <stop offset=".35" stopColor={tone.paper} />
        <stop offset=".66" stopColor={tone.paperShade} />
        <stop offset=".88" stopColor={tone.paper} />
        <stop offset="1" stopColor={tone.metal} />
      </linearGradient>
      <radialGradient id={`${id}-halo`}>
        <stop stopColor={tone.accent} stopOpacity=".45" />
        <stop offset=".45" stopColor={tone.accentEdge} stopOpacity=".17" />
        <stop offset="1" stopColor={tone.accentBase} stopOpacity="0" />
      </radialGradient>
      <filter
        id={`${id}-shade`}
        x="-35%"
        y="-35%"
        width="170%"
        height="185%"
        colorInterpolationFilters="sRGB"
      >
        <feDropShadow
          dx="0"
          dy="3"
          stdDeviation="3"
          floodColor="#080808"
          floodOpacity=".58"
        />
      </filter>
    </defs>
  )
}

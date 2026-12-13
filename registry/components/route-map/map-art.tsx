import { memo, useId, type ReactElement } from "react"
import {
  borders,
  highwayCount,
  land,
  localRoads,
  rivers,
  roads,
  secondaryEnd,
} from "./geography"

// Labels and paths share a 1060 × 1060 kilometre viewBox.
export const cities = {
  Nantes: [312, 501],
  Paris: [598, 328],
  Brest: [97, 358],
  Rennes: [300, 405],
  Caen: [400, 286],
  Rouen: [506, 260],
  Reims: [724, 275],
  Dijon: [804, 486],
  Lille: [651, 127],
  Lyon: [796, 661],
  Tours: [480, 480],
  "Le Mans": [442, 415],
  Angers: [386, 473],
  "La Rochelle": [337, 618],
  Poitiers: [447, 574],
  Orléans: [562, 428],
  Nancy: [875, 331],
  Strasbourg: [998, 336],
  Brussels: [739, 94],
  Geneva: [895, 609],
  Cologne: [917, 79],
  Amiens: [594, 207],
  Calais: [561, 94],
  Luxembourg: [870, 232],
  "St-Malo": [277, 341],
  Bourges: [609, 518],
  Limoges: [520, 660],
  Lorient: [176, 433],
  Troyes: [725, 379],
  Bern: [985, 519],
} as const
export type City = keyof typeof cities
export const names = Object.keys(cities) as City[]

const primary = new Set<City>([
  "Paris",
  "Lille",
  "Brest",
  "Rennes",
  "Nantes",
  "Lyon",
  "Dijon",
  "Brussels",
  "Reims",
])
const paths = roads.map((line) => "M" + line.join(" "))
const highways = paths.slice(0, highwayCount).join("")
const secondary = paths.slice(highwayCount, secondaryEnd).join("")
const streets = paths.slice(secondaryEnd).join("") + localRoads

// The static cartography stays in place while the interactive route redraws.
export const MapArt = memo(function MapArt(): ReactElement {
  const id = useId()
  return (
    <svg
      aria-hidden
      viewBox="0 0 1060 1060"
      className="pointer-events-none absolute inset-0 size-full"
    >
      <defs>
        <linearGradient id={id + "sea"} x2=".72" y2="1">
          <stop stopColor="#90d3ff" />
          <stop offset=".6" stopColor="#78bff6" />
          <stop offset="1" stopColor="#bce6f7" />
        </linearGradient>
        <linearGradient id={id + "fields"} x2=".3" y2="1">
          <stop stopColor="#d1ecab" />
          <stop offset=".52" stopColor="#e3f5ba" />
          <stop offset="1" stopColor="#b0e3a0" />
        </linearGradient>
        <filter
          id={id + "woods"}
          colorInterpolationFilters="sRGB"
          x="0"
          y="0"
          width="100%"
          height="100%"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency=".009 .013"
            numOctaves="4"
            seed="29"
          />
          <feColorMatrix values="0 0 0 0 .31  0 0 0 0 .68  0 0 0 0 .36  1.5 .4 0 0 -.86" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
        <path id={id + "land"} d={land} />
      </defs>
      <rect width="1060" height="1060" fill={`url(#${id}sea)`} />
      <use
        href={`#${id}land`}
        fill={`url(#${id}fields)`}
        stroke="#b2edda"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <use href={`#${id}land`} filter={`url(#${id}woods)`} />
      <g fill="none" strokeLinejoin="round" strokeLinecap="round">
        <path d={rivers} stroke="#83bce7" strokeWidth="2.5" />
        <path
          d={borders}
          stroke="#a1919a"
          strokeWidth="2.9"
          strokeDasharray="7 5"
        />
        <path d={streets} stroke="#a6aca3" strokeWidth="1.65" opacity=".9" />
        <path d={secondary} stroke="#a0a9a5" strokeWidth="3.4" />
        <path d={secondary} stroke="#fafbe7" strokeWidth="1.85" />
        <path d={highways} stroke="#99a4a3" strokeWidth="4.8" />
        <path d={highways} stroke="#fffce8" strokeWidth="3" />
      </g>
      <g
        fill="#325f86"
        fontSize="17"
        fontStyle="italic"
        textAnchor="middle"
        letterSpacing="3"
      >
        <text transform="translate(267 203) rotate(-11)">English Channel</text>
        <text x="171" y="600">
          Bay of Biscay
        </text>
      </g>
      <g
        fill="#637561"
        fontSize="20"
        letterSpacing="4"
        fontWeight="600"
        textAnchor="middle"
      >
        <text x="677" y="574">
          FRANCE
        </text>
        <text x="751" y="174" fontSize="16">
          BELGIUM
        </text>
      </g>
      <g
        style={{ paintOrder: "stroke" }}
        stroke="#ffffffc7"
        strokeWidth="5"
        strokeLinejoin="round"
        fill="#364339"
        fontSize="22"
        fontWeight="500"
      >
        <text x="444" y="54" fontSize="28" fontWeight="700">
          London
        </text>
        <text x="76" y="142">
          Plymouth
        </text>
        <text x="355" y="102">
          Brighton
        </text>
        <text x="183" y="37">
          Cardiff
        </text>
        <text x="350" y="759">
          Bordeaux
        </text>
        {names.map((name) => {
          const [x, y] = cities[name]
          const large = primary.has(name)
          const left =
            x > 900 ||
            name === "Nantes" ||
            name === "Calais" ||
            name === "Caen" ||
            name === "Lorient"
          const below =
            name === "Angers" ||
            name === "Orléans" ||
            name === "Rennes" ||
            name === "Tours" ||
            name === "Reims" ||
            name === "Luxembourg"
          return (
            <g key={name} transform={`translate(${x} ${y})`}>
              <circle r={large ? 5.8 : 4.1} strokeWidth={3} fill="#46554a" />
              <text
                x={
                  name === "Nantes"
                    ? -58
                    : name === "Paris"
                      ? 38
                      : name === "Le Mans"
                        ? -30
                        : below
                          ? 0
                          : left
                            ? -10
                            : 10
                }
                y={name === "Le Mans" ? -18 : below ? 29 : 7}
                textAnchor={below ? "middle" : left ? "end" : "start"}
                fill={large ? "#202c28" : "#475346"}
                fontSize={name === "Paris" ? 31 : large ? 25 : 21}
                fontWeight={large ? 700 : 500}
              >
                {name}
              </text>
            </g>
          )
        })}
      </g>
    </svg>
  )
})

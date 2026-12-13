import type { ReactElement } from "react"
import {
  Bell,
  Layers,
  ListChecks,
  Orbit,
  Plane,
  SlidersHorizontal,
} from "lucide-react"
import type { CatalogId } from "@/registry/catalog/catalog"

// A 400-unit shelf keeps the lean and contact points proportional on small screens.
export const books = [
  {
    title: "Cards",
    ids: [
      "wallet",
      "grain-cards",
      "pricing-card",
      "shimmer-cards",
      "storage-meter",
    ],
    Icon: Layers,
    left: 12,
    width: 52,
    height: 187,
    binding: "graphite",
  },
  {
    title: "Controls",
    ids: [
      "mono-dock",
      "rolling-ruler",
      "goo-tabs",
      "smooth-accordion",
      "color-picker",
    ],
    Icon: SlidersHorizontal,
    left: 64,
    width: 60,
    height: 226,
    binding: "silver",
  },
  {
    title: "Forms",
    ids: ["motion-form", "file-upload", "signature-card", "search-modal"],
    Icon: ListChecks,
    left: 124,
    width: 47,
    height: 199,
    binding: "black",
  },
  {
    title: "Feedback",
    ids: [
      "staggered-notifications",
      "github-star",
      "confetti-burst",
      "cookie-crunch",
    ],
    Icon: Bell,
    left: 171,
    width: 57,
    height: 211,
    binding: "graphite",
  },
  {
    title: "Motion",
    ids: ["liquid-venom-button", "word-roll", "goo-morph"],
    Icon: Orbit,
    left: 228,
    width: 55,
    height: 193,
    binding: "silver",
  },
  {
    title: "Travel",
    ids: [
      "route-map",
      "boarding-pass",
      "flight-tracker",
      "glass-weather",
      "metal-clock",
      "photo-calendar",
    ],
    Icon: Plane,
    left: 325,
    width: 48,
    height: 214,
    binding: "black",
  },
] as const satisfies readonly {
  title: string
  ids: readonly CatalogId[]
  Icon: typeof Plane
  left: number
  width: number
  height: number
  binding: "black" | "graphite" | "silver"
}[]

const bindings = {
  graphite:
    "bg-[linear-gradient(90deg,#1d1f24,#414348_5%,#53565c_12%,#46494e_22%,#33363a_63%,#2c2d31_88%,#1b1c20_97%,#111215)] text-[#eeeef0]",
  silver:
    "bg-[linear-gradient(90deg,#696a71,#b7b8be_4%,#eff0f4_10%,#e5e6eb_21%,#d2d3d8_50%,#bfc1c7_87%,#a6a7ae_94%,#686a71)] text-[#222329]",
  black:
    "bg-[linear-gradient(90deg,#111215,#282a2e_5%,#383a3e_12%,#282a2d_24%,#1c1d21_60%,#19191c_86%,#121215_96%,#08090a)] text-[#f2f2f3]",
}

// Draw the same geometry as the finished spines. SVG starts on first paint,
// independent of when React hydrates the buttons.
export function BookBlueprint(): ReactElement {
  return (
    <svg
      aria-hidden
      viewBox="0 0 400 226"
      fill="none"
      stroke="currentColor"
      strokeWidth=".85"
      className="pointer-events-none absolute inset-0 size-full animate-[shelf-construction_820ms_ease-out] overflow-visible text-[#acc4da]/80 transition-opacity duration-200 ease-out group-focus-within/books:hidden group-data-ready/books:opacity-0 motion-reduce:hidden"
    >
      <defs>
        <pattern
          id="shelf-grid"
          width="12"
          height="12"
          patternUnits="userSpaceOnUse"
        >
          <circle
            cx="1"
            cy="1"
            r=".8"
            fill="currentColor"
            stroke="none"
            opacity=".4"
          />
        </pattern>
      </defs>
      <rect
        y="-18"
        width="400"
        height="259"
        fill="url(#shelf-grid)"
        stroke="none"
      />
      <path
        d="M0 0H400 M0 226H400 M12 -12V238 M388 -12V238 M0 184H400"
        strokeDasharray="3 4"
        opacity=".55"
      />
      <path d="M6 0H18 M12 -6V6 M382 0H394 M388 -6V6 M6 226H18 M12 220V232 M382 226H394 M388 220V232" />
      <path
        d="M0 226H400 M0 0H400"
        pathLength="1"
        strokeDasharray="1"
        className="animate-[shelf-trace_320ms_ease-out_both]"
      />
      {books.map(({ left, width, height, title, Icon }, index) => {
        const delay = index * 48
        const outline = `M0 ${height - 6}V6Q0 0 6 0H${width - 6}Q${width} 0 ${width} 6V${height - 6}q0 6 -6 6H6Q0 ${height} 0 ${height - 6}Z`
        return (
          <g
            key={title}
            transform={`translate(${left} 226) rotate(${title === "Travel" ? -12.55 : 0}) translate(0 ${-height})`}
          >
            <path d={outline} opacity=".28" />
            <path
              d={outline}
              pathLength="1"
              strokeDasharray="1"
              className="animate-[shelf-trace_380ms_ease-out_both]"
              style={{ animationDelay: delay + "ms" }}
            />
            <circle r="1.8" fill="currentColor" stroke="none" opacity="0">
              <animateMotion
                path={outline}
                begin={delay + "ms"}
                dur="380ms"
                calcMode="spline"
                keyTimes="0;1"
                keySplines="0 0 .58 1"
              />
              <animate
                attributeName="opacity"
                values="0;1;1;0"
                begin={delay + "ms"}
                dur="380ms"
              />
            </circle>
            <path
              d={`M-4 ${height - 42}h${width + 8} M4 -4V${height + 4}`}
              opacity=".55"
              strokeDasharray="2 3"
            />
            <rect x="-2" y="-2" width="4" height="4" fill="#16191d" />
            <Icon
              x={width / 2 - 9}
              y="17"
              width="18"
              height="18"
              strokeWidth={1.5}
            />
            <g stroke="none" fill="currentColor">
              <text
                x={width / 2}
                y="-7"
                textAnchor="middle"
                fontSize="7"
                className="font-mono"
                opacity=".75"
              >
                {width} × {height}
              </text>
              <text
                x={width / 2}
                y="48"
                writingMode="vertical-rl"
                fontSize="18"
                fontWeight="500"
              >
                {title}
              </text>
              <text
                x={width / 2}
                y={height - 13}
                textAnchor="middle"
                fontSize="11"
                className="font-mono"
              >
                0{index + 1}
              </text>
            </g>
          </g>
        )
      })}
      <g opacity="0">
        <animateTransform
          attributeName="transform"
          type="translate"
          from="0 0"
          to="400 0"
          dur="680ms"
        />
        <animate attributeName="opacity" values="0;1;1;0" dur="680ms" />
        <path d="M0 -16V240" stroke="#8ecaff" />
        <path d="M-9 -5H9M0 -14V4" />
        <circle cy="-5" r="5" />
      </g>
    </svg>
  )
}

export function BookCover({
  index,
  open,
}: {
  index: number
  open: boolean
}): ReactElement {
  const { title, Icon, binding } = books[index]
  const silver = binding === "silver"
  const foil = index === 1 || index === 5
  return (
    <>
      <span
        className={`absolute inset-0 flex flex-col items-center overflow-hidden rounded-[1.55cqw] shadow-[inset_0_1px_1px_#ffffff50,inset_0_-2px_1px_#0006,2px_0_4px_#0007] ${bindings[binding]}`}
      >
        <svg
          aria-hidden
          viewBox="0 0 48 200"
          preserveAspectRatio="none"
          className="absolute inset-0 size-full"
          data-t-generate-skip=""
        >
          <path
            d="M3 2 Q24 0 45 2 M3 198 Q24 196 45 198"
            fill="none"
            stroke="#fff"
            strokeOpacity=".18"
          />
          <path
            d="M3 3 Q24 1 45 3 M3 199 Q24 197 45 199"
            fill="none"
            stroke="#000"
            strokeOpacity=".3"
          />
        </svg>
        <span
          className="absolute inset-0 bg-[repeating-linear-gradient(0deg,#ffffff0b_0px,transparent_1px,transparent_2px),repeating-linear-gradient(90deg,#0000000a_0px,transparent_1px,transparent_2px)]"
          data-t-generate-skip=""
        />
        <Icon
          className={`absolute top-[4.25cqw] size-[4.5cqw] ${silver ? "text-[#272930]" : "text-[#ececef]"}`}
          strokeWidth={1.8}
        />
        <span className="absolute top-[12cqw] text-[4.55cqw] leading-none font-semibold tracking-[-.035em] [writing-mode:vertical-rl]">
          {title}
        </span>
        <span
          className={`absolute inset-x-0 bottom-[10.5cqw] shadow-[0_1px_0_#ffffff25,0_-1px_0_#0002] ${foil ? "h-[1.5cqw] bg-[linear-gradient(90deg,#014087,#4b9fff_12%,#0071fc_42%,#005cd6_88%,#003479)]" : "h-px bg-current opacity-35"}`}
        />
        <span className="absolute bottom-[3.25cqw] font-mono text-[2.85cqw] leading-none font-medium tracking-wider opacity-85">
          0{index + 1}
        </span>
      </span>
      <span
        data-t-generate-skip=""
        className={`absolute inset-y-[.3cqw] left-full flex w-[34cqw] origin-left rotate-y-90 flex-col items-start justify-between rounded-r-[1cqw] border border-white/10 p-[3cqw] pl-[4cqw] shadow-[inset_1.4cqw_0_1.6cqw_-.9cqw_#0008,inset_0_1px_#ffffff22] backface-hidden ${silver ? "bg-linear-to-br from-[#dadbe0] to-[#93959c] text-[#24262b]" : "bg-linear-to-br from-[#303136] to-[#111215] text-white"}`}
      >
        <span className="absolute inset-y-0 left-[1.7cqw] w-px bg-black/35 shadow-[1px_0_#fff2]" />
        <span
          data-open={open}
          className="flex size-full flex-col items-start justify-between opacity-0 data-[open=true]:opacity-100 motion-safe:transition-opacity motion-safe:data-[open=true]:delay-75"
        >
          <span className="font-mono text-[2.6cqw] tracking-widest uppercase">
            Shipbits / 0{index + 1}
          </span>
          <Icon className="size-[10cqw] self-center" strokeWidth={1.3} />
          <span className="text-[5cqw] font-semibold tracking-tight">
            {title}
          </span>
        </span>
      </span>
    </>
  )
}

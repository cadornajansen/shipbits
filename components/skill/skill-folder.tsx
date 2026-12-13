import { useId, type ReactElement } from "react"
import { LayoutPanelLeft, MousePointer2, Spline } from "lucide-react"
import type { DesignSkill } from "@/lib/design-skills"

const covers = {
  "better-interface": {
    Icon: LayoutPanelLeft,
    light: "#c7baff",
    mid: "#9b83ff",
    deep: "#6e50d5",
    ink: "#48348f",
  },
  "better-animations": {
    Icon: Spline,
    light: "#ffcb8f",
    mid: "#ff974d",
    deep: "#f26627",
    ink: "#9e350c",
  },
  "better-interactions": {
    Icon: MousePointer2,
    light: "#a1f4d4",
    mid: "#51d6af",
    deep: "#16a489",
    ink: "#065f50",
  },
}

export function SkillFolder({
  name,
}: {
  name: DesignSkill["name"]
}): ReactElement {
  const id = useId()
  const { Icon, light, mid, deep, ink } = covers[name]
  return (
    <span
      aria-hidden
      className="relative isolate block h-[142px] w-[180px] shrink-0 perspective-[430px] motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-(--site-ease) motion-safe:group-hover/folder:-translate-y-1 motion-safe:group-focus-visible/folder:-translate-y-1"
    >
      <span className="absolute inset-x-2 bottom-0 h-4 rounded-[50%] bg-black/65 blur-[10px]" />
      <svg viewBox="0 0 180 142" className="absolute inset-0 size-full">
        <defs>
          <linearGradient id={id} x1="0" x2="0.2" y1="0" y2="1">
            <stop stopColor={light} />
            <stop offset=".18" stopColor={mid} />
            <stop offset=".65" stopColor={deep} />
            <stop offset="1" stopColor={ink} />
          </linearGradient>
        </defs>
        <path
          d="M5 24Q5 8 21 8H63C74 8 75 21 88 21H158Q175 21 175 38V118Q175 134 159 134H21Q5 134 5 118Z"
          fill={`url(#${id})`}
          stroke={light}
          strokeWidth="1.2"
        />
        <path
          d="M6 43Q6 28 21 28H158Q174 28 174 43V108H6Z"
          fill={ink}
          opacity=".62"
        />
      </svg>
      <span className="absolute inset-x-[14px] top-[32px] h-[93px] -rotate-3 rounded-[11px] bg-linear-to-b from-[#ddd] to-[#a8a8ab] shadow-[0_-1px_2px_#0002] motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-(--site-ease) motion-safe:group-hover/folder:-translate-y-3 motion-safe:group-hover/folder:-rotate-6 motion-safe:group-focus-visible/folder:-translate-y-3" />
      <span className="absolute inset-x-[15px] top-[36px] h-[90px] rotate-[2deg] rounded-[11px] bg-linear-to-b from-white to-zinc-300 px-3 pt-[7px] text-left font-mono text-[10px] font-medium tracking-tight text-[#777] shadow-[0_-1px_5px_#0002] motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-(--site-ease) motion-safe:group-hover/folder:-translate-y-7 motion-safe:group-hover/folder:rotate-[6deg] motion-safe:group-focus-visible/folder:-translate-y-7">
        SKILL.md
        <span className="mt-1.5 block h-[3px] w-4/5 rounded-full bg-black/10" />
        <span className="mt-1.5 block h-[3px] w-2/3 rounded-full bg-black/10" />
      </span>
      <span
        style={{
          background: `linear-gradient(155deg, ${light} 0%, ${mid} 46%, ${deep} 105%)`,
          color: ink,
        }}
        className="absolute inset-x-0 bottom-2 grid h-[93px] origin-bottom -rotate-x-[12deg] place-items-center rounded-[16px] shadow-[inset_0_1.5px_1px_#ffffffa6,inset_0_-2px_2px_#0002,0_-3px_8px_#0002,0_3px_6px_#0004] motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-(--site-ease) motion-safe:group-hover/folder:-rotate-x-[29deg] motion-safe:group-focus-visible/folder:-rotate-x-[29deg]"
      >
        <Icon
          strokeWidth={2.3}
          className="size-10! opacity-80 drop-shadow-[0_1px_0_#ffffff55]"
        />
      </span>
    </span>
  )
}

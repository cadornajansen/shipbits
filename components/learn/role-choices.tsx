"use client"

import { useState, type ReactElement } from "react"
import { Eye, Pencil, ShieldCheck, UsersRound } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const roles = [
  { name: "Viewer", Icon: Eye, summary: "Can read and comment on projects." },
  {
    name: "Editor",
    Icon: Pencil,
    summary: "Can create and edit project content.",
  },
  {
    name: "Admin",
    Icon: ShieldCheck,
    summary: "Can manage the team and its access.",
  },
] as const

function ProjectFolder({
  index,
  reduced,
}: {
  index: number
  reduced: boolean
}): ReactElement {
  const spring = reduced
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 360, damping: 24 }

  return (
    <div
      aria-hidden
      className="relative h-[69px] w-20 drop-shadow-[0_5px_6px_#0004] perspective-[180px]"
    >
      <div className="absolute inset-x-0 bottom-0 h-14 rounded-[10px] bg-linear-to-b from-[#a393ff] to-[#5441be] shadow-[inset_0_1px_1px_#ffffff70]">
        <div className="absolute -top-1.5 left-0 h-4 w-9 rounded-t-lg bg-[#a393ff]" />
      </div>
      <motion.div
        initial={false}
        animate={{ y: [7, 0, -2][index], rotate: [-4, -9, -13][index] }}
        transition={spring}
        className="absolute inset-x-2.5 top-1 h-12 rounded-[6px] bg-[#d8d4f9] shadow-sm"
      />
      <motion.div
        initial={false}
        animate={{ y: [8, 3, 0][index], rotate: [2, 6, 10][index] }}
        transition={spring}
        className="absolute inset-x-2.5 top-1 h-12 rounded-[6px] bg-linear-to-b from-white to-[#d4cffe] p-2 shadow-[0_0_3px_#33295f44]"
      >
        <div className="h-0.5 w-6 rounded-full bg-[#cdc7e6]" />
        <div className="mt-1 h-0.5 w-9 rounded-full bg-[#d6d2e7]" />
      </motion.div>
      <motion.div
        initial={false}
        animate={{ rotateX: [0, -9, -16][index] }}
        transition={spring}
        className="absolute inset-x-0 bottom-0 grid h-11 origin-bottom place-items-center rounded-[10px] bg-linear-to-b from-[#b1a5ff] via-[#917cf8] to-[#7356df] shadow-[inset_0_1px_1px_#ffffff9c,inset_0_-2px_2px_#4721a14d,0_-2px_6px_#24124a38]"
      >
        <UsersRound
          size={21}
          className="text-white/85 drop-shadow-[0_1px_1px_#552bbf99]"
        />
      </motion.div>
    </div>
  )
}

export function RoleChoices({
  before,
  step,
}: {
  before: boolean
  step: number
}): ReactElement {
  const reduced = useReducedMotion() !== false
  const [selection, setSelection] = useState(1)
  const index = step === 1 ? 0 : step === 2 ? 2 : selection

  return (
    <div className="@container flex w-full max-w-[316px] flex-col items-center rounded-[26px] bg-[#252525] px-3.5 pt-5 pb-4 text-white shadow-[0_8px_24px_#0002,inset_0_1px_0_#ffffff0d]">
      <ProjectFolder index={index} reduced={reduced} />
      <p className="mt-3 mb-4 text-[17px] font-semibold tracking-[-.035em]">
        Project access
      </p>
      <Tabs
        value={roles[index].name}
        onValueChange={(value) => {
          const next = roles.findIndex((role) => role.name === value)
          if (next >= 0) setSelection(next)
        }}
        className="w-full gap-3"
      >
        <div className="relative rounded-full bg-[#191919] p-1 shadow-[inset_0_1px_2px_#0003,0_1px_0_#ffffff09]">
          <motion.div
            aria-hidden
            initial={false}
            animate={{ x: `${index * 100}%` }}
            transition={
              reduced
                ? { duration: 0 }
                : { type: "spring", stiffness: 470, damping: 35 }
            }
            className="pointer-events-none absolute inset-y-1 left-1 w-[calc((100%-8px)/3)] rounded-full bg-[#444] shadow-[0_2px_4px_#0004,inset_0_1px_1px_#ffffff20]"
          />
          <TabsList
            activateOnFocus
            aria-label="Project access"
            className="flex w-full bg-transparent p-0 group-data-horizontal/tabs:h-9"
          >
            {roles.map(({ name, Icon }) => (
              <TabsTrigger
                key={name}
                value={name}
                aria-label={name}
                className="h-full min-w-0 gap-1 rounded-full border-0 bg-transparent! p-0 text-[clamp(11px,4.5cqw,13px)] tracking-[-.02em] text-[#b8b8b8]! shadow-none! transition-colors duration-150 hover:text-white! focus-visible:ring-white/80 motion-reduce:transition-none data-active:text-white!"
              >
                <Icon aria-hidden className={before ? "size-4" : "size-3.5"} />
                {!before && name}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
        {roles.map(({ name, summary }) => (
          <TabsContent
            key={name}
            value={name}
            className={
              before
                ? "sr-only"
                : "text-center text-[clamp(11px,4.5cqw,13px)] leading-5 text-[#bcbcbc]"
            }
          >
            <span className="block motion-safe:animate-in motion-safe:duration-200 motion-safe:ease-out motion-safe:blur-in-[2px] motion-safe:fade-in motion-safe:slide-in-from-bottom-1">
              {summary}
            </span>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}

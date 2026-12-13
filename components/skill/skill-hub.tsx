"use client"

import Link from "next/link"
import { useEffect, useState, type ReactElement } from "react"
import {
  ArrowUpRight,
  Check,
  ChevronRight,
  Copy,
  Download,
  Terminal,
} from "lucide-react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { DesignSkill } from "@/lib/design-skills"
import {
  skillInstallCommand,
  skillKickoff,
  type SkillSource,
} from "@/lib/skill-install"
import { cn } from "@/lib/utils"
import { SkillFolder } from "./skill-folder"

const sources = [
  { value: "github", label: "GitHub" },
  { value: "local", label: "Local folder" },
] as const
const primary =
  "h-10 bg-white px-4 text-black shadow-none hover:bg-[#eee] motion-safe:active:scale-[.97]"

function CopyButton({
  text,
  label,
  bright = false,
}: {
  text: string
  label: string
  bright?: boolean
}): ReactElement {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle")
  useEffect(() => {
    if (state === "idle") return
    const id = window.setTimeout(() => setState("idle"), 2000)
    return () => window.clearTimeout(id)
  }, [state])
  return (
    <Button
      type="button"
      aria-label={label}
      title={label}
      className={cn(
        bright ? primary : "bg-white/[.07] shadow-none hover:bg-white/[.12]",
        "relative"
      )}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text)
          setState("copied")
        } catch {
          setState("failed")
        }
      }}
    >
      <span
        className={cn(
          "inline-flex items-center gap-2",
          state !== "idle" && "invisible"
        )}
      >
        <Copy aria-hidden />
        {label}
      </span>
      <span role="status" className="absolute inset-0 grid place-items-center">
        {state !== "idle" && (
          <span className="inline-flex items-center gap-1.5 motion-safe:animate-in motion-safe:duration-150 motion-safe:blur-in-[2px] motion-safe:fade-in">
            {state === "copied" ? (
              <>
                <Check aria-hidden />
                Copied
              </>
            ) : (
              "Copy failed"
            )}
          </span>
        )}
      </span>
    </Button>
  )
}

function Command({ value }: { value: string }): ReactElement {
  // Keep flags like --skill together even on narrow screens.
  return (
    <code className="block font-mono text-[13px] leading-relaxed text-balance text-[#eee]">
      {value.split(" ").map((token, index) => (
        <span key={index}>
          {index > 0 && " "}
          <span className="whitespace-nowrap">{token}</span>
        </span>
      ))}
    </code>
  )
}

function DownloadLink({ skill }: { skill?: DesignSkill }): ReactElement {
  const label = skill
    ? `Download ${skill.title} ZIP`
    : "Download all three skills as a ZIP"
  return (
    <a
      href={`/skill/download/${skill?.name ?? "skills"}.zip`}
      download
      aria-label={label}
      title={label}
      className={cn(
        buttonVariants({ size: "icon" }),
        "size-10 bg-white/[.07] text-white/80 shadow-none hover:bg-white/[.12] hover:text-white"
      )}
    >
      <Download size={16} aria-hidden />
    </a>
  )
}

function SkillCard({
  skill,
  command,
}: {
  skill: DesignSkill
  command: string
}): ReactElement {
  return (
    <article
      aria-labelledby={skill.name}
      className="flex min-w-0 flex-col rounded-[26px] bg-[#181818] p-5 text-left sm:p-6"
    >
      <Dialog>
        <h2 id={skill.name}>
          <DialogTrigger
            render={<Button variant="ghost" />}
            className="group/folder flex h-auto w-full flex-col items-start gap-0 rounded-xl border-0 p-0 text-left whitespace-normal text-white hover:bg-transparent active:translate-none! dark:hover:bg-transparent"
          >
            <span className="flex h-[182px] w-full items-center justify-center pb-3">
              <SkillFolder name={skill.name} />
            </span>
            <span className="flex w-full items-center justify-between gap-1 text-xl font-semibold tracking-[-.035em]">
              {skill.title}
              <ArrowUpRight
                className="text-[#969696] group-hover/folder:text-white motion-safe:transition-transform motion-safe:group-hover/folder:translate-x-0.5 motion-safe:group-hover/folder:-translate-y-0.5"
                aria-hidden
              />
            </span>
          </DialogTrigger>
        </h2>
        <p className="mt-2 flex-1 text-[14px] leading-[1.55] text-pretty text-[#aaa]">
          {skill.summary}
        </p>
        <div className="mt-5 flex items-center justify-between gap-2">
          <DialogTrigger
            render={
              <Button className="bg-white/[.065] shadow-none hover:bg-white/10" />
            }
          >
            {skill.principles.length} principles{" "}
            <ChevronRight aria-hidden className="size-3.5" />
          </DialogTrigger>
          <DownloadLink skill={skill} />
        </div>
        <DialogContent className="max-h-[calc(100dvh-32px)] max-w-[calc(100vw-20px)] gap-4 overflow-y-auto rounded-[28px] bg-[#191919] p-5 text-white ring-white/10 motion-reduce:animate-none! sm:max-w-[540px] sm:p-6 [&>button]:top-4 [&>button]:right-4 [&>button]:size-9 [&>button]:rounded-full [&>button]:bg-white/[.06]">
          <div className="pr-8">
            <DialogTitle className="text-[22px] leading-tight font-semibold tracking-tight">
              {skill.title}
            </DialogTitle>
            <DialogDescription className="mt-1.5 leading-relaxed text-[#aaa]">
              {skill.summary}
            </DialogDescription>
          </div>
          <div className="rounded-[18px] bg-[#101010] p-4">
            <Command value={command} />
            <div className="mt-3 flex items-center gap-2">
              <CopyButton
                key={command}
                text={command}
                label="Copy command"
                bright
              />
              <DownloadLink skill={skill} />
            </div>
          </div>
          <div className="space-y-2.5 px-1 pt-1 text-sm leading-[1.55]">
            <h3 className="font-medium text-[#aaa]">Example request</h3>
            <p>{skill.prompt}</p>
            <p className="border-l-2 border-white/20 pl-3 text-[#bbb]">
              {skill.decision}
            </p>
            <CopyButton text={skill.prompt} label="Copy request" />
          </div>
          <Accordion className="px-1">
            {skill.principles.map((rule) => (
              <AccordionItem key={rule.title} className="border-white/[.08]">
                <AccordionTrigger className="items-center gap-3 py-3.5 text-[15px] leading-5 tracking-[-.015em] text-[#eee] hover:text-white hover:no-underline">
                  {rule.title}
                </AccordionTrigger>
                <AccordionContent className="space-y-3 pb-4 text-sm leading-[1.55] text-[#bbb] [&_p:not(:last-child)]:mb-0">
                  <div className="text-xs font-medium text-white">
                    {rule.concept}
                  </div>
                  <p>{rule.principle}</p>
                  <p>{rule.exception}</p>
                  <p className="rounded-[14px] bg-white/[.05] p-3.5 text-[#eee]">
                    {rule.check}
                  </p>
                  <a
                    className="inline-flex items-center gap-1 text-xs text-[#aaa] hover:text-white"
                    href={rule.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {rule.source}
                    <ArrowUpRight size={13} aria-hidden />
                  </a>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </DialogContent>
      </Dialog>
    </article>
  )
}

export function SkillHub({
  skills,
}: {
  skills: readonly DesignSkill[]
}): ReactElement {
  const [personal, setPersonal] = useState(true)
  const [source, setSource] = useState<SkillSource>(
    process.env.NODE_ENV === "development" ? "local" : "github"
  )
  const scope = personal ? "global" : "project"
  const command = skillInstallCommand(source, scope)

  return (
    <>
      <section
        aria-label="Install skills"
        className="mx-auto mt-8 max-w-[800px]"
      >
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
          <div
            role="group"
            aria-label="Install location"
            className="relative grid grid-cols-2 rounded-full bg-[#1e1e1e] p-1"
          >
            <span
              aria-hidden
              className={cn(
                "absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-[#393939] motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-(--site-ease)",
                !personal && "translate-x-full"
              )}
            />
            {["All projects", "This project"].map((label, i) => (
              <Button
                key={label}
                aria-pressed={personal === (i === 0)}
                onClick={() => setPersonal(i === 0)}
                className="relative h-8 bg-transparent px-2.5 text-[#aaa] shadow-none hover:bg-transparent hover:text-white aria-pressed:bg-transparent max-[365px]:px-1.5 max-[365px]:text-xs sm:px-4"
              >
                {label}
              </Button>
            ))}
          </div>
          <Select
            value={source}
            onValueChange={(choice) => {
              if (choice) setSource(choice)
            }}
            items={sources}
          >
            <SelectTrigger
              aria-label="Install source"
              className="w-fit rounded-full border-0 px-3 text-[13px] text-[#bbb] shadow-none data-[size=default]:h-9 max-[365px]:px-1.5 max-[365px]:text-xs dark:bg-transparent dark:hover:bg-white/[.06]"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent
              align="end"
              sideOffset={7}
              alignItemWithTrigger={false}
              className="min-w-40 rounded-2xl bg-[#242424] text-white motion-reduce:animate-none!"
            >
              <SelectGroup className="grid gap-0.5 p-1.5">
                {sources.map((item) => (
                  <SelectItem
                    key={item.value}
                    value={item.value}
                    className="h-10 rounded-[11px] pl-3 text-sm data-highlighted:bg-white/10"
                  >
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-wrap items-center gap-3 rounded-[22px] bg-[#1b1b1b] p-3 sm:pl-5">
          <div className="flex min-w-0 flex-1 basis-[350px] items-center gap-3 px-1 py-1.5 sm:px-0">
            <Terminal aria-hidden size={17} className="shrink-0 text-[#888]" />
            <Command value={command} />
          </div>
          <div className="flex items-center gap-2">
            <CopyButton
              key={command}
              text={command}
              label="Copy install command"
              bright
            />
            <DownloadLink />
          </div>
        </div>
        <p className="mt-3 px-2 text-center text-[13px] leading-5 text-pretty text-[#999]">
          {source === "local"
            ? "Use this repo’s skills folder or extract the ZIP into ./skills."
            : "Copy the command and run it in your terminal."}{" "}
          {personal
            ? "Install once for all your projects."
            : "Run from the project root to install here only."}
        </p>
      </section>
      <section
        aria-label="Design skills"
        className="mt-9 grid gap-3 max-[820px]:mx-auto max-[820px]:max-w-[460px] min-[820px]:grid-cols-3"
      >
        {skills.map((skill) => (
          <SkillCard
            key={skill.name}
            skill={skill}
            command={skillInstallCommand(source, scope, skill.name)}
          />
        ))}
      </section>
      <section className="mx-auto mt-12 max-w-[800px] px-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-semibold tracking-tight text-white">
            Start a project
          </h2>
          <CopyButton text={skillKickoff} label="Copy prompt" />
        </div>
        <p className="mt-3 text-[15px] leading-relaxed text-[#bbb]">
          {skillKickoff}
        </p>
        <Link
          href="/docs/skill"
          className="mt-4 inline-flex items-center gap-1 rounded-sm text-sm text-white/70 hover:text-white focus-visible:outline-2"
        >
          Using skills with components <ArrowUpRight size={14} aria-hidden />
        </Link>
      </section>
    </>
  )
}

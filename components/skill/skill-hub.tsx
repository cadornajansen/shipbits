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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { skillModes, type DesignSkill } from "@/lib/design-skills"
import { skillInstallCommand, skillKickoff } from "@/lib/skill-install"
import { cn } from "@/lib/utils"
import { SkillFolder } from "./skill-folder"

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
  // Wrap between arguments so a skill name stays together.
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

function SkillExamples({ skill }: { skill: DesignSkill }): ReactElement {
  return (
    <Tabs defaultValue="Build" className="min-w-0 gap-4 px-1">
      <TabsList
        aria-label={`${skill.title} examples`}
        className="w-full rounded-full p-1 group-data-horizontal/tabs:h-11"
      >
        {skillModes.map((mode) => (
          <TabsTrigger
            key={mode}
            value={mode}
            className="rounded-full transition-colors motion-reduce:transition-none"
          >
            {mode}
          </TabsTrigger>
        ))}
      </TabsList>
      {skillModes.map((mode) => {
        const example = skill.examples[mode]
        return (
          <TabsContent
            key={mode}
            value={mode}
            className="flex flex-col gap-3 leading-relaxed motion-safe:animate-in motion-safe:duration-150 motion-safe:fade-in"
          >
            <p>{example.prompt}</p>
            <div className="flex flex-col gap-1.5 border-l-2 border-white/20 pl-3 text-[#bbb]">
              <p>{example.decision}</p>
              <p>{example.check}</p>
            </div>
            <div>
              <CopyButton text={example.prompt} label="Copy request" />
            </div>
          </TabsContent>
        )
      })}
    </Tabs>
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
              <CopyButton text={command} label="Copy command" bright />
              <DownloadLink skill={skill} />
            </div>
          </div>
          <SkillExamples skill={skill} />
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
  const command = skillInstallCommand()

  return (
    <>
      <section
        aria-label="Install skills"
        className="mx-auto mt-8 max-w-[480px]"
      >
        <div className="flex flex-wrap items-center justify-center gap-3 rounded-[22px] bg-[#1b1b1b] p-3 sm:pl-5">
          <div className="flex min-w-0 flex-1 basis-[204px] items-center justify-center gap-3 px-1 py-1.5 min-[520px]:justify-start sm:px-0">
            <Terminal aria-hidden size={17} className="shrink-0 text-[#888]" />
            <Command value={command} />
          </div>
          <div className="flex items-center gap-2">
            <CopyButton text={command} label="Copy command" bright />
            <DownloadLink />
          </div>
        </div>
        <p className="mt-3 px-2 text-center text-[13px] leading-5 text-pretty text-[#999]">
          Install all three skills once, across all your projects.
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
            command={skillInstallCommand(skill.name)}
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

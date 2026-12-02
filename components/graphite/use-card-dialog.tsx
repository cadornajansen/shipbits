"use client"

import { useEffect, useRef, useState, type ReactElement } from "react"
import { CopyButton } from "@/components/copy-button"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { GraphiteGalleryCard } from "@/lib/graphite-catalog"
import { publicSiteOrigin } from "@/lib/site"
import { GraphiteCollection } from "./collection"

const runners: Record<string, string> = {
  pnpm: "pnpm dlx",
  npm: "npx",
  yarn: "yarn dlx",
  bun: "bunx",
}

type SelectedCard = Pick<GraphiteGalleryCard, "id" | "name" | "description">
type CardManifest = {
  name: string
  dependencies: string[]
  files: { content: string }[]
}

function CardInstructions({ card }: { card: SelectedCard }): ReactElement {
  const slug = `graphite-${card.id}`
  const path = `/r/${slug}.json`
  const [manifest, setManifest] = useState<CardManifest | "error" | null>(null)
  const [attempt, setAttempt] = useState(0)
  const [manager, setManager] = useState("pnpm")

  useEffect(() => {
    const request = new AbortController()
    async function load(): Promise<void> {
      try {
        const response = await fetch(path, { signal: request.signal })
        if (!response.ok) throw new Error("Unavailable card")
        const item: CardManifest = await response.json()
        if (
          item.name !== slug ||
          typeof item.files?.[0]?.content !== "string" ||
          !item.files[0].content.trim() ||
          !Array.isArray(item.dependencies)
        )
          throw new Error("Invalid card")
        if (!request.signal.aborted) setManifest(item)
      } catch {
        if (!request.signal.aborted) setManifest("error")
      }
    }
    void load()
    return () => request.abort()
  }, [path, slug, attempt])

  if (manifest === "error") {
    return (
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p role="alert">The source for {card.name} could not be loaded.</p>
        <Button
          variant="outline"
          onClick={() => {
            setManifest(null)
            setAttempt(attempt + 1)
          }}
        >
          Retry
        </Button>
      </div>
    )
  }
  if (!manifest)
    return (
      <p role="status" className="text-muted-foreground">
        Loading card…
      </p>
    )

  const url = new URL(path, publicSiteOrigin).href
  const component =
    "Graphite" +
    card.id
      .split("-")
      .map((part) => part[0].toUpperCase() + part.slice(1))
      .join("")
  const destination = `components/graphite/cards/${card.id}`
  const usage = `import { ${component} } from "@/${destination}"\n\n<${component} />`
  const command = `${runners[manager]} shadcn@latest add ${url}`
  const requirements = [
    "React 19",
    "Tailwind CSS 4",
    ...manifest.dependencies,
  ].join(", ")
  const reference = new URL(`/components/graphite#card-${card.id}`, url).href
  const prompt = [
    `Add the Shipbits Graphite card “${card.name}” to my React project. ${card.description}`,
    `Reference: ${reference}`,
    `Install this individual card by running:\n${command}`,
    `Requirements: ${requirements}.`,
    `Usage:\n${usage}`,
    "Keep the original artwork, animations, accessibility, and reduced-motion behavior.",
  ].join("\n\n")

  return (
    <div className="grid min-w-0 gap-5">
      <section className="grid min-w-0 gap-2" aria-label="Install this card">
        <h3 className="font-medium">Install with shadcn</h3>
        <Tabs
          value={manager}
          onValueChange={(value) => {
            if (typeof value === "string" && Object.hasOwn(runners, value))
              setManager(value)
          }}
          className="min-w-0 gap-2"
        >
          <TabsList aria-label="Package manager">
            {Object.keys(runners).map((manager) => (
              <TabsTrigger key={manager} value={manager}>
                {manager}
              </TabsTrigger>
            ))}
          </TabsList>
          <TabsContent
            key={manager}
            value={manager}
            className="relative min-w-0 rounded-xl bg-muted"
          >
            <pre
              tabIndex={0}
              aria-label={`${manager} install command`}
              className="overflow-auto rounded-xl py-3 pr-12 pl-3 text-xs leading-5"
            >
              <code>{command}</code>
            </pre>
            <CopyButton
              text={command}
              label={`Copy ${manager} install command`}
              iconOnly
            />
          </TabsContent>
        </Tabs>
      </section>
      <section className="grid min-w-0 gap-2" aria-label="Manual setup">
        <h3 className="font-medium">Manual setup</h3>
        <code className="text-xs break-all text-muted-foreground">
          {destination}.tsx
        </code>
        <p className="text-xs text-muted-foreground">
          Requirements: {requirements}
        </p>
        <div className="flex flex-wrap gap-2">
          <CopyButton label="Copy code" text={manifest.files[0].content} />
        </div>
      </section>
      <section className="grid min-w-0 gap-2" aria-label="Usage">
        <h3 className="font-medium">Usage</h3>
        <pre
          tabIndex={0}
          aria-label="Usage example"
          className="overflow-auto rounded-xl bg-muted p-3 text-xs leading-5"
        >
          <code>{usage}</code>
        </pre>
        <div>
          <CopyButton key={manager} label="Copy prompt" text={prompt} />
        </div>
      </section>
    </div>
  )
}

export function GraphiteSiteCollection(): ReactElement {
  const [card, setCard] = useState<SelectedCard | null>(null)
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement | null>(null)
  return (
    <>
      <GraphiteCollection
        onUseCardAction={(selected, button) => {
          trigger.current = button
          setCard(selected)
          setOpen(true)
        }}
      />
      <Dialog open={open} onOpenChange={setOpen}>
        {card && (
          <DialogContent
            finalFocus={trigger}
            className="max-h-[90dvh] min-w-0 overflow-y-auto rounded-2xl p-5 sm:max-w-lg"
          >
            <DialogHeader className="pr-8">
              <DialogTitle>{card.name}</DialogTitle>
              <DialogDescription>{card.description}</DialogDescription>
            </DialogHeader>
            <CardInstructions key={card.id} card={card} />
          </DialogContent>
        )}
      </Dialog>
    </>
  )
}

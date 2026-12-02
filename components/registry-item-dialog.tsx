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
import { publicSiteOrigin } from "@/lib/site"

const runners: Record<string, string> = {
  pnpm: "pnpm dlx",
  npm: "npx",
  yarn: "yarn dlx",
  bun: "bunx",
}

type ItemKind = "card" | "icon"
type SelectedItem = { id: string; name: string; description?: string }
type ItemManifest = {
  name: string
  dependencies: string[]
  files: { content: string }[]
}

function ItemInstructions({
  item,
  kind,
}: {
  item: SelectedItem
  kind: ItemKind
}): ReactElement {
  const isCard = kind === "card"
  const slug = `${isCard ? "graphite" : "mono-icon"}-${item.id}`
  const path = `/r/${slug}.json`
  const [manifest, setManifest] = useState<ItemManifest | "error" | null>(null)
  const [attempt, setAttempt] = useState(0)
  const [manager, setManager] = useState("pnpm")

  useEffect(() => {
    const request = new AbortController()
    async function load(): Promise<void> {
      try {
        const response = await fetch(path, { signal: request.signal })
        if (!response.ok) throw new Error("Unavailable item")
        const item: ItemManifest = await response.json()
        if (
          item.name !== slug ||
          typeof item.files?.[0]?.content !== "string" ||
          !item.files[0].content.trim() ||
          !Array.isArray(item.dependencies)
        )
          throw new Error("Invalid item")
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
        <p role="alert">The source for {item.name} could not be loaded.</p>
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
        Loading {kind}…
      </p>
    )

  const url = new URL(path, publicSiteOrigin).href
  const pascalName = item.id
    .split("-")
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join("")
  const component = isCard ? `Graphite${pascalName}` : `Mono${pascalName}Icon`
  const destination = `components/${isCard ? "graphite/cards" : "mono-icons"}/${item.id}`
  const usage = `import { ${component} } from "@/${destination}"\n\n<${component} />`
  const command = `${runners[manager]} shadcn@latest add ${url}`
  const requirements = [
    "React 19",
    ...(isCard ? ["Tailwind CSS 4"] : []),
    ...manifest.dependencies,
  ].join(", ")
  const gallery = isCard ? "/components/graphite" : "/icons/mono-icons"
  const reference = new URL(`${gallery}#${kind}-${item.id}`, url).href
  const prompt = [
    `Add the Shipbits ${isCard ? "Graphite card" : "Mono icon"} “${item.name}” to my React project. ${item.description ?? ""}`.trim(),
    `Reference: ${reference}`,
    `Install this individual ${kind} by running:\n${command}`,
    `Requirements: ${requirements}.`,
    `Usage:\n${usage}`,
    "Keep the original artwork, animations, accessibility, and reduced-motion behavior.",
  ].join("\n\n")

  return (
    <div className="grid min-w-0 gap-5">
      <section
        className="grid min-w-0 gap-2"
        aria-label={`Install this ${kind}`}
      >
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

export function useRegistryItemDialog(kind: ItemKind): {
  openItem: (selected: SelectedItem, button: HTMLButtonElement) => void
  dialog: ReactElement
} {
  const [item, setItem] = useState<SelectedItem | null>(null)
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement | null>(null)
  function openItem(selected: SelectedItem, button: HTMLButtonElement): void {
    trigger.current = button
    setItem(selected)
    setOpen(true)
  }

  return {
    openItem,
    dialog: (
      <Dialog open={open} onOpenChange={setOpen}>
        {item && (
          <DialogContent
            finalFocus={trigger}
            className="max-h-[90dvh] min-w-0 overflow-y-auto rounded-2xl p-5 sm:max-w-lg"
          >
            <DialogHeader className="pr-8">
              <DialogTitle>{item.name}</DialogTitle>
              <DialogDescription>
                {item.description ?? "Animated Mono icon"}
              </DialogDescription>
            </DialogHeader>
            <ItemInstructions key={item.id} item={item} kind={kind} />
          </DialogContent>
        )}
      </Dialog>
    ),
  }
}

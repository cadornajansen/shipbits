"use client"

import { CodeXml, Download, MessageSquareText, X } from "lucide-react"
import {
  useEffect,
  useRef,
  useState,
  type ReactElement,
  type RefObject,
} from "react"
import { CopyButton } from "@/components/site/copy-button"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  getRegistryInstallCommand,
  RegistryInstallCommand,
} from "@/components/catalog/registry-install-command"
import { publicSiteOrigin } from "@/lib/site"
import { recordUsage } from "@/lib/usage-client"
import { cn } from "@/lib/utils"
import { AnimatedMonoIcon } from "@/registry/icons/mono/animated-mono-icon"
import { monoIcons } from "@/registry/icons/mono/mono-icons"

type ItemKind = "card" | "icon"
type SelectedItem = {
  id: string
  name: string
  description?: string
  svgHref?: string
}
type ItemManifest = {
  name: string
  dependencies: string[]
  files: { content: string }[]
}

function registrySlug(
  kind: ItemKind,
  id: string
): `graphite-${string}` | `mono-icon-${string}` {
  return `${kind === "card" ? "graphite" : "mono-icon"}-${id}`
}

const iconAction = "h-10 w-full min-w-0 gap-1.5 px-1 text-[#e4e4e4]"

function IconDialogContent({
  item,
  icon,
  trigger,
}: {
  item: SelectedItem
  icon: (typeof monoIcons)[number]
  trigger: RefObject<HTMLButtonElement | null>
}): ReactElement {
  const slug = registrySlug("icon", item.id)
  return (
    <DialogContent
      finalFocus={trigger}
      showCloseButton={false}
      className="max-h-[90dvh] w-[calc(100%-1.5rem)] max-w-[400px] min-w-0 gap-4 overflow-y-auto rounded-[30px] bg-[#131313] p-3 text-white shadow-2xl ring-white/10 motion-reduce:animate-none! sm:max-w-[400px]"
    >
      <DialogHeader className="items-center gap-4">
        <div
          data-mono-icon-trigger
          data-mono-icon-preview
          className="grid h-[clamp(144px,26dvh,200px)] w-full place-items-center rounded-[19px] bg-[#181818] text-[#eee]"
        >
          <AnimatedMonoIcon name={icon.name} width={96} height={96} />
        </div>
        <DialogTitle className="text-center text-xl font-semibold tracking-tight">
          {item.name}
        </DialogTitle>
        <DialogDescription className="sr-only">
          Animated Mono icon. Copy its React code, prompt or install command, or
          download the SVG.
        </DialogDescription>
      </DialogHeader>
      <div className="grid gap-2">
        <div className="grid grid-cols-3 gap-2">
          <ItemInstructions item={item} kind="icon" />
          <a
            href={item.svgHref ?? icon.href}
            download={`shipbits-${item.id}.svg`}
            onClick={() => recordUsage("download_svg", slug)}
            aria-label="Download SVG"
            title="Download SVG"
            className={cn(buttonVariants(), iconAction)}
          >
            <Download aria-hidden />
            SVG
          </a>
        </div>
        <div className="flex gap-2">
          <CopyButton
            label="Copy install command"
            text={getRegistryInstallCommand(slug)}
            icon={null}
            className="h-11 min-w-0 flex-1 bg-white px-2 text-black shadow-none hover:bg-neutral-100"
            onCopied={() => recordUsage("copy_command", slug)}
          />
          <DialogClose
            aria-label="Close"
            render={<Button size="icon-lg" className="size-11" />}
          >
            <X aria-hidden className="size-[18px]" />
          </DialogClose>
        </div>
      </div>
    </DialogContent>
  )
}

function ItemInstructions({
  item,
  kind,
}: {
  item: SelectedItem
  kind: ItemKind
}): ReactElement {
  const isCard = kind === "card"
  const slug = registrySlug(kind, item.id)
  const path = `/r/${slug}.json`
  const [manifest, setManifest] = useState<ItemManifest | "error" | null>(null)
  const [attempt, setAttempt] = useState(0)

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
      <div
        className={
          isCard
            ? "flex flex-wrap items-center justify-between gap-3"
            : "col-span-2 flex h-10 items-center justify-between gap-1 text-xs"
        }
      >
        <p role="alert">
          {isCard
            ? `The source for ${item.name} could not be loaded.`
            : "Source unavailable"}
        </p>
        <Button
          variant={isCard ? "outline" : "default"}
          className={isCard ? undefined : "h-10 px-3"}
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
      <p
        role="status"
        className={cn(
          "text-muted-foreground",
          !isCard && "col-span-2 grid h-10 place-items-center text-xs"
        )}
      >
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
  const command = getRegistryInstallCommand(slug)
  const requirements = [
    "React 19",
    ...(isCard ? ["Tailwind CSS 4"] : []),
    ...manifest.dependencies,
  ].join(", ")
  const reference = new URL(
    isCard ? `/library/${item.id}` : `/icons#icon-${item.id}`,
    url
  ).href
  const prompt = [
    `Add the Shipbits ${isCard ? "Graphite card" : "Mono icon"} “${item.name}” to my React project. ${item.description ?? ""}`.trim(),
    `Reference: ${reference}`,
    `Install this individual ${kind} by running:\n${command}`,
    `Requirements: ${requirements}.`,
    `Usage:\n${usage}`,
    "Keep the original artwork, animations, accessibility, and reduced-motion behavior.",
  ].join("\n\n")

  if (!isCard) {
    return (
      <>
        <div title="Copy code">
          <CopyButton
            iconOnly
            icon={
              <>
                <CodeXml aria-hidden />
                Code
              </>
            }
            className={iconAction}
            label="Copy code"
            text={manifest.files[0].content}
            onCopied={() => recordUsage("copy_code", slug)}
          />
        </div>
        <div title="Copy prompt">
          <CopyButton
            iconOnly
            icon={
              <>
                <MessageSquareText aria-hidden />
                Prompt
              </>
            }
            className={iconAction}
            label="Copy prompt"
            text={prompt}
            onCopied={() => recordUsage("copy_prompt", slug)}
          />
        </div>
      </>
    )
  }

  return (
    <div className="grid min-w-0 gap-5">
      <section
        className="grid min-w-0 gap-2"
        aria-label={`Install this ${kind}`}
      >
        <h3 className="font-medium">Install with Shipbits</h3>
        <RegistryInstallCommand item={slug} />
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
          <CopyButton
            label="Copy code"
            text={manifest.files[0].content}
            onCopied={() => recordUsage("copy_code", slug)}
          />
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
          <CopyButton
            label="Copy prompt"
            text={prompt}
            onCopied={() => recordUsage("copy_prompt", slug)}
          />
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
  const icon =
    kind === "icon" && item
      ? monoIcons.find(({ name }) => name === item.id)
      : undefined
  function openItem(selected: SelectedItem, button: HTMLButtonElement): void {
    trigger.current = button
    setItem(selected)
    setOpen(true)
    recordUsage("item_view", registrySlug(kind, selected.id))
  }

  return {
    openItem,
    dialog: (
      <Dialog open={open} onOpenChange={setOpen}>
        {item && icon ? (
          <IconDialogContent
            key={item.id}
            item={item}
            icon={icon}
            trigger={trigger}
          />
        ) : (
          item && (
            <DialogContent
              finalFocus={trigger}
              className="max-h-[90dvh] min-w-0 overflow-y-auto rounded-2xl p-5 sm:max-w-lg"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pr-8">
                <DialogHeader>
                  <DialogTitle>{item.name}</DialogTitle>
                  <DialogDescription>
                    {item.description ?? "Animated Mono icon"}
                  </DialogDescription>
                </DialogHeader>
                {item.svgHref && (
                  <a
                    href={item.svgHref}
                    download={`shipbits-${item.id}.svg`}
                    onClick={() =>
                      recordUsage("download_svg", registrySlug(kind, item.id))
                    }
                    className={buttonVariants({
                      variant: "secondary",
                      size: "sm",
                    })}
                  >
                    <Download aria-hidden="true" />
                    Download SVG
                  </a>
                )}
              </div>
              <ItemInstructions key={item.id} item={item} kind={kind} />
            </DialogContent>
          )
        )}
      </Dialog>
    ),
  }
}

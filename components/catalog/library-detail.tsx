"use client"

import { Tabs } from "@base-ui/react/tabs"
import { ArrowLeft, Bookmark, Link2, PanelRight, RotateCcw } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useState, type ReactElement } from "react"
import { CopyButton } from "@/components/site/copy-button"
import { Button, buttonVariants } from "@/components/ui/button"
import { site } from "@/lib/site"
import { recordUsage } from "@/lib/usage-client"
import { cn } from "@/lib/utils"
import { isAnimatedCard } from "@/registry/catalog/catalog"
import { defaultMetrics } from "@/registry/components/grain-cards/metrics"
import { useGraphiteFavorites } from "@/registry/components/graphite/graphite-favorites"
import { LibraryCode } from "./library-code"
import { LibraryControls } from "./library-controls"
import { findLibraryItem, type LibraryItem } from "./library-items"
import { LibraryPreview, previewSettings, usageFor } from "./library-preview"
import { getRegistryInstallCommand } from "./registry-install-command"

const linkStyle =
  "text-white underline decoration-white/30 underline-offset-4 hover:decoration-white"
const backButtonStyle =
  "absolute left-1.5 bg-[#252525] shadow-none hover:bg-[#303030] hover:text-white"

function ItemInfo({
  item,
  usage,
}: {
  item: LibraryItem
  usage: string
}): ReactElement {
  const command = getRegistryInstallCommand(item.slug)
  const prompt = [
    `Add the Shipbits ${item.title} component to my React project. ${item.description}`,
    `Reference: ${site.url}${item.href}`,
    `Install:\n${command}`,
    `Requirements: ${item.requirements}`,
    `Usage:\n${usage}`,
    "Keep the artwork, accessibility, and reduced-motion behavior.",
  ].join("\n\n")
  return (
    <section
      data-library-chrome
      className="mt-3 rounded-[28px] border-[6px] border-[#181818] bg-[#0f0f0f] p-5 text-sm leading-6 text-[#aaa] sm:p-7"
    >
      <h1 className="text-[17px] font-semibold tracking-tight text-white">
        {item.title}
      </h1>
      <p className="mt-2">{item.description}</p>
      <p className="mt-4">
        {item.requirements} Keep the attribution in the{" "}
        <a className={linkStyle} href={`${site.repository}/blob/main/LICENSE`}>
          MIT license
        </a>
        .
      </p>
      <code className="mt-5 block rounded-xl bg-[#1b1b1b] px-4 py-3 text-xs break-all text-[#ddd]">
        {command}
      </code>
      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-[13px]">
        <CopyButton
          label="Copy prompt"
          text={prompt}
          onCopied={() => recordUsage("copy_prompt", item.slug)}
        />
        {!item.card && item.id !== "graphite" && item.id !== "thinking-orbs" ? (
          <Link className={linkStyle} href="/library?filter=components">
            Browse components
          </Link>
        ) : item.id === "thinking-orbs" ? (
          <Link className={linkStyle} href="/studio/thinking-orbs">
            Tune in Studio
          </Link>
        ) : item.card ? (
          <Link className={linkStyle} href="/library/graphite">
            Full Graphite collection
          </Link>
        ) : (
          <Link className={linkStyle} href="/library?filter=graphite">
            Browse Graphite cards
          </Link>
        )}
        <Link className={linkStyle} href="/docs/installation">
          Installation guide
        </Link>
      </div>
    </section>
  )
}

export function LibraryDetail({
  id,
  onClose,
}: {
  id: string
  onClose?: () => void
}): ReactElement {
  const router = useRouter()
  const item = findLibraryItem(id)!
  const [settings, setSettings] = useState(() => previewSettings(item))
  const [controls, setControls] = useState(true)
  const [replay, setReplay] = useState(0)
  const { favorites, toggleFavorite } = useGraphiteFavorites()
  const saved = favorites.has(id)
  const usage = usageFor(item, settings)
  // Leave room for a six-week calendar or clock at maximum width, clear of both toolbars.
  const tallPreview = [
    "photo-calendar",
    "metal-clock",
    "color-picker",
  ].includes(id)
  const squarePreview = [
    "route-map",
    "file-upload",
    "motion-form",
    "smooth-accordion",
  ].includes(id)
  const resetLabel =
    id === "grain-cards"
      ? "Reset card order"
      : id === "wallet"
        ? "Reset wallet"
        : "Replay animation"

  function resetPreview(): void {
    if (id === "grain-cards") {
      setSettings((current) => ({
        ...current,
        cards: defaultMetrics.map(
          (metric) =>
            current.cards.find((card) => card.id === metric.id) ?? metric
        ),
      }))
    }
    setReplay((value) => value + 1)
  }

  useEffect(() => {
    // Before Library, individual cards were anchors on the full Graphite page.
    if (id !== "graphite" || !location.hash.startsWith("#card-")) return
    const card = findLibraryItem(location.hash.slice(6))
    if (card?.card) router.replace(card.href)
  }, [id, router])

  return (
    <div className="mx-auto w-full max-w-[1160px] px-3 py-3 text-white sm:px-5 sm:py-11">
      <div
        data-library-shell
        className={cn(
          "flex origin-top-left flex-col overflow-hidden rounded-[28px] bg-[#181818] p-1.5 md:h-[clamp(490px,84svh,760px)] md:flex-row",
          tallPreview && "md:min-h-[600px]",
          squarePreview && "md:min-h-[540px]"
        )}
      >
        <Tabs.Root
          defaultValue="preview"
          className={cn(
            "relative flex h-[min(65svh,510px)] min-h-[376px] min-w-0 flex-1 flex-col max-md:flex-none md:h-full",
            tallPreview && "max-md:min-h-[clamp(460px,100vw+96px,588px)]",
            squarePreview && "max-md:min-h-[clamp(460px,100vw+36px,528px)]",
            ["pricing-card", "storage-meter", "shimmer-cards"].includes(id) &&
              "max-md:min-h-[478px]"
          )}
        >
          <div
            data-library-chrome
            className="relative z-10 flex h-12 shrink-0 items-center justify-center"
          >
            {onClose ? (
              <Button
                size="icon"
                aria-label="Back to Library"
                onClick={onClose}
                className={backButtonStyle}
              >
                <ArrowLeft size={18} />
              </Button>
            ) : (
              <Link
                href="/library"
                aria-label="Back to Library"
                className={buttonVariants({
                  size: "icon",
                  className: backButtonStyle,
                })}
              >
                <ArrowLeft size={18} />
              </Link>
            )}
            <Tabs.List
              aria-label="Component view"
              activateOnFocus
              className="relative inline-flex h-9 items-center rounded-full bg-[#252525] p-[3px]"
            >
              <Tabs.Indicator
                renderBeforeHydration
                className="absolute top-[3px] left-0 h-[30px] w-(--active-tab-width) translate-x-(--active-tab-left) rounded-full bg-[#0b0b0b] motion-safe:transition-[translate,width] motion-safe:duration-300 motion-safe:ease-(--site-ease)"
              />
              {["Preview", "Code"].map((name) => (
                <Tabs.Tab
                  key={name}
                  value={name.toLowerCase()}
                  className="relative h-[30px] rounded-full px-3.5 text-[13px] font-medium text-[#999] hover:text-white focus-visible:outline-2 aria-selected:text-white motion-safe:transition-colors"
                >
                  {name}
                </Tabs.Tab>
              ))}
            </Tabs.List>
            {!controls && (
              <Button
                size="icon"
                className="absolute right-1.5"
                onClick={() => setControls(true)}
                aria-label="Show controls"
              >
                <PanelRight size={16} />
              </Button>
            )}
          </div>
          <Tabs.Panel
            value="preview"
            data-venom-preview={id === "liquid-venom-button" || undefined}
            keepMounted={
              id === "wallet" || id === "grain-cards" || isAnimatedCard(id)
            }
            className={cn(
              "hidden:hidden relative flex min-h-0 flex-1 items-center justify-center px-4 pb-12 outline-none",
              id === "wallet" && "[container-type:size]"
            )}
          >
            <div
              data-library-art
              className={cn(
                "flex max-w-full origin-top-left items-center justify-center",
                id === "wallet" && "w-full",
                id === "grain-cards" && "w-full min-w-0"
              )}
              key={replay}
            >
              <LibraryPreview
                item={item}
                settings={settings}
                onReorder={(cards) =>
                  setSettings((current) => ({ ...current, cards }))
                }
              />
            </div>
            <div
              data-library-chrome
              className="absolute right-1.5 bottom-1.5 flex items-center gap-1.5"
            >
              <Button
                size="icon"
                aria-label={resetLabel}
                title={resetLabel}
                onClick={resetPreview}
              >
                <RotateCcw size={16} />
              </Button>
              <Button
                size="icon"
                aria-label="Save component"
                aria-pressed={saved}
                title={saved ? "Remove bookmark" : "Save component"}
                onClick={() => toggleFavorite(id)}
              >
                <Bookmark
                  size={16}
                  className={saved ? "fill-current text-white" : ""}
                />
              </Button>
              <CopyButton
                label="Copy link"
                iconOnly
                className="static"
                text={`${site.url}${item.href}`}
                icon={<Link2 size={17} />}
              />
            </div>
          </Tabs.Panel>
          <Tabs.Panel
            value="code"
            className="hidden:hidden flex min-h-0 min-w-0 flex-1 flex-col pt-1.5 outline-none"
          >
            <LibraryCode slug={item.slug} usage={usage} />
          </Tabs.Panel>
        </Tabs.Root>
        {controls && (
          <LibraryControls
            item={item}
            settings={settings}
            update={(values) =>
              setSettings((current) => ({ ...current, ...values }))
            }
            collapse={() => setControls(false)}
          />
        )}
      </div>
      <ItemInfo item={item} usage={usage} />
    </div>
  )
}

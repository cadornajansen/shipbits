import { ArrowLeft, ArrowRight, WandSparkles } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import type { ReactElement } from "react"
import { CatalogIcon } from "@/components/catalog/catalog-icon"
import { ComponentArtwork } from "@/components/catalog/component-artwork"
import {
  ComponentCopyPrompt,
  ComponentInstallPanel,
} from "@/components/catalog/component-showcase"
import { EffectTabsList } from "@/components/catalog/effect-tabs-list"
import { PublicGlassPreview } from "@/components/catalog/glass-scene"
import { StructuredData } from "@/components/site/structured-data"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import { componentMetadata, componentStructuredData } from "@/lib/seo"
import { catalog, type CatalogEntry } from "@/registry/catalog/catalog"

const effects = catalog.filter((entry) => entry.group === "effects")
export const dynamicParams = false
type Props = { params: Promise<{ id: string }> }

export function generateStaticParams(): { id: string }[] {
  return effects.map(({ id }) => ({ id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const entry = effects.find((effect) => effect.id === id)
  if (!entry) notFound()
  return componentMetadata(entry)
}

function EffectNavigationLink({
  entry,
  direction,
}: {
  entry?: CatalogEntry
  direction: "previous" | "next"
}): ReactElement {
  if (!entry) return <span className="size-9" aria-hidden="true" />

  const Icon = direction === "previous" ? ArrowLeft : ArrowRight
  const label = direction === "previous" ? "Previous effect" : "Next effect"
  return (
    <Link
      href={entry.href}
      aria-label={`${label}, ${entry.title}`}
      title={entry.title}
      className="grid size-9 place-items-center rounded-full bg-[#222] text-[#bdbdbd] shadow-(--site-ring) transition-colors hover:bg-[#2b2b2b] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white motion-reduce:transition-none"
    >
      <Icon aria-hidden="true" size={17} />
    </Link>
  )
}

export default async function EffectPage({
  params,
}: Props): Promise<ReactElement> {
  const { id } = await params
  const index = effects.findIndex((effect) => effect.id === id)
  const entry = effects[index]
  if (!entry) notFound()

  return (
    <main id="main-content" tabIndex={-1} className="min-w-0 outline-none">
      <StructuredData data={componentStructuredData(entry)} />
      <header className="mb-7">
        <div className="mb-4 flex items-center justify-between gap-3">
          <CatalogIcon id={entry.id} />
          <nav aria-label="Adjacent effects" className="flex gap-2">
            <EffectNavigationLink
              entry={effects[index - 1]}
              direction="previous"
            />
            <EffectNavigationLink entry={effects[index + 1]} direction="next" />
          </nav>
        </div>
        <h1 className="font-heading text-4xl font-medium tracking-tight text-white">
          {entry.title}
        </h1>
        <p className="mt-2 text-sm leading-6 text-[#aaa]">
          {entry.description}
        </p>
      </header>
      <Tabs key={id} defaultValue="preview" className="gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <EffectTabsList />
          <div className="flex flex-wrap items-center gap-2">
            {entry.studio && (
              <Link
                href={entry.studio}
                className="inline-flex h-8 items-center justify-center gap-1.5 rounded-full bg-[#202020] px-3 text-[13px] font-medium whitespace-nowrap text-[#ededed] shadow-(--site-ring) transition-colors hover:bg-[#323232] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white motion-reduce:transition-none"
              >
                <WandSparkles size={14} aria-hidden="true" />
                Tune in Studio
              </Link>
            )}
            <ComponentCopyPrompt entry={entry} />
          </div>
        </div>
        <TabsContent
          value="preview"
          className={
            id === "glass"
              ? "grid min-w-0 gap-4"
              : "grid min-h-[300px] min-w-0 place-items-center overflow-hidden rounded-3xl bg-[#191919] p-5 shadow-(--site-ring) sm:min-h-[420px] sm:p-10"
          }
        >
          {id === "glass" ? (
            <PublicGlassPreview />
          ) : (
            <ComponentArtwork id={entry.preview} />
          )}
        </TabsContent>
        <TabsContent
          value="install"
          className="min-w-0 rounded-3xl bg-[#191919] p-5 shadow-(--site-ring) sm:p-7"
        >
          <ComponentInstallPanel entry={entry} showCopyPrompt={false} />
        </TabsContent>
      </Tabs>
    </main>
  )
}

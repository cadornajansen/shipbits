"use client"

import type { ReactElement } from "react"
import {
  getRegistryInstallCommand,
  RegistryInstallCommand,
} from "@/components/catalog/registry-install-command"
import { CopyButton } from "@/components/site/copy-button"
import type { CatalogEntry } from "@/registry/catalog/catalog"
import { monoIcons } from "@/registry/icons/mono/mono-icons"
import { publicSiteOrigin, site } from "@/lib/site"
import { recordUsage } from "@/lib/usage-client"

function CodeSample({
  text,
  label,
  item,
  action = "copy_usage",
}: {
  text: string
  label: string
  item: CatalogEntry["id"]
  action?: "copy_usage" | "copy_command"
}): ReactElement {
  return (
    <div className="relative rounded-[10px] bg-[#202020] shadow-[inset_0_0_0_1px_rgb(255_255_255/.02)] [&_pre]:overflow-x-auto [&_pre]:rounded-[inherit] [&_pre]:py-3 [&_pre]:pr-11 [&_pre]:pl-3 [&_pre]:font-mono [&_pre]:text-[13px] [&_pre]:leading-[22px] [&_pre]:focus-visible:outline-2 [&_pre]:focus-visible:outline-offset-2 [&_pre]:focus-visible:outline-[#888]">
      <pre tabIndex={0} aria-label={label}>
        <code>{text}</code>
      </pre>
      <CopyButton
        text={text}
        label={`Copy ${label.toLowerCase()}`}
        iconOnly
        onCopied={() => recordUsage(action, item)}
      />
    </div>
  )
}

export function ComponentCopyPrompt({
  entry,
}: {
  entry: CatalogEntry
}): ReactElement {
  const installation = entry.installation
  const setup = getRegistryInstallCommand(entry.id)
  const prompt = `Add Shipbits' ${entry.title} to my React project.\n\nReference: ${publicSiteOrigin}${entry.href}\n${entry.description}\n\n${installation.requirements}\n\n${setup}\n\nUsage:\n${installation.usage}\n\nPreserve keyboard accessibility and reduced-motion support. Use the registry's actual component exports.`
  return (
    <CopyButton
      key={entry.id}
      text={prompt}
      label="Copy prompt"
      onCopied={() => recordUsage("copy_prompt", entry.id)}
    />
  )
}

export function ComponentInstallPanel({
  entry,
  showCopyPrompt = true,
}: {
  entry: CatalogEntry
  showCopyPrompt?: boolean
}): ReactElement {
  const installation = entry.installation
  return (
    <div className="grid min-w-0 grid-cols-1 gap-5 text-[13px] leading-5 text-[#aaa] [&_a]:text-zinc-100 [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mb-2 [&_h2]:font-medium [&_h2]:text-zinc-200 [&_p+p]:mt-2">
      {showCopyPrompt && (
        <div>
          <ComponentCopyPrompt entry={entry} />
        </div>
      )}
      <section>
        <h2>Install</h2>
        <RegistryInstallCommand item={entry.id} />
      </section>
      <section>
        <h2>Usage</h2>
        <CodeSample
          text={installation.usage}
          label="Usage example"
          item={entry.id}
        />
      </section>
      <section className="min-w-0 border-t border-white/[.08] pt-3">
        <h2>Setup notes</h2>
        <div className="grid min-w-0 grid-cols-1 gap-3">
          <p>{installation.requirements}</p>
          <p>
            Install in a React 19 and Tailwind CSS 4 project with shadcn
            configured. Keep the attribution in the{" "}
            <a href={`${site.repository}/blob/main/LICENSE`}>MIT license</a>.
          </p>
          {entry.id === "mono-icons" && (
            <p>
              Select an icon to install it individually, copy its code, or
              download its SVG. The command above installs the full collection.
            </p>
          )}
          {entry.id === "mono-icons" && (
            <section>
              <h2>Optional React animation</h2>
              <p>
                MonoIcon and the SVG downloads stay static. The registry also
                installs AnimatedMonoIcon and Motion for all {monoIcons.length}
                icons.
              </p>
              <CodeSample
                text={
                  'import { AnimatedMonoIcon } from "@/components/ui/animated-mono-icon"'
                }
                label="Optional animation setup"
                item={entry.id}
              />
              <p>
                Mark the enclosing button or link as the trigger and its preview
                area as the visibility target. It plays once when half visible,
                then on hover or keyboard focus. Reduced motion keeps it static.
                Home holds its depth reveal until interaction ends; every other
                icon completes one cycle and returns to rest.
              </p>
              <CodeSample
                text={
                  'import { AnimatedMonoIcon } from "@/components/ui/animated-mono-icon"\n\nexport function Example() {\n  return (\n    <button type="button" aria-label="Home" data-mono-icon-trigger>\n      <span data-mono-icon-preview className="flex p-4">\n        <AnimatedMonoIcon name="home" width={48} height={48} />\n      </span>\n    </button>\n  )\n}'
                }
                label="Animated React example"
                item={entry.id}
              />
            </section>
          )}
        </div>
      </section>
    </div>
  )
}

"use client"

import type { ReactElement, ReactNode } from "react"
import { CopyButton } from "@/components/site/copy-button"
import type { MaterialId } from "@/registry/catalog/catalog"
import { recordUsage } from "@/lib/usage-client"

export function EffectEditorActions({
  id,
  code,
  installation,
}: {
  id: MaterialId
  code: string
  installation?: ReactNode
}): ReactElement {
  return (
    <div className="mb-4 border-b border-white/10 pb-4">
      <div className="mb-3 flex min-h-8 items-center justify-between gap-2">
        <h2 className="text-sm font-medium text-white">Studio</h2>
        <CopyButton
          key={code}
          label="Copy code"
          text={code}
          onCopied={() => recordUsage("copy_code", id)}
        />
      </div>
      <details className="min-w-0 text-xs">
        <summary className="cursor-pointer rounded-sm py-1 text-[#b5b5b5] hover:text-white focus-visible:outline-2">
          Generated code
        </summary>
        <pre
          tabIndex={0}
          aria-label="Generated component code"
          className="mt-2 max-h-56 overflow-auto rounded-lg bg-[#131313] p-3 font-mono text-[11px] leading-5 text-[#d0d0d0]"
        >
          <code>{code}</code>
        </pre>
      </details>
      {installation}
    </div>
  )
}

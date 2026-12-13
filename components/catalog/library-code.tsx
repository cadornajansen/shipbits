"use client"

import { useEffect, useState, type ReactElement } from "react"
import { CopyButton } from "@/components/site/copy-button"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { recordUsage } from "@/lib/usage-client"
import { LibrarySelect } from "./library-select"

type CodeProps = { slug: string; usage: string }
type SourceFile = { path: string; content: string }

function CodeBlock({
  text,
  label,
}: {
  text: string
  label: string
}): ReactElement {
  return (
    <pre
      aria-label={label}
      tabIndex={0}
      className="flex h-full min-w-0 [scrollbar-width:thin] gap-4 overflow-auto overscroll-contain p-4 font-mono text-xs leading-6 text-zinc-200 outline-offset-[-2px] focus-visible:outline-2 sm:gap-6 sm:text-[13px]"
    >
      <span aria-hidden="true" className="text-right text-zinc-500 select-none">
        {text
          .split("\n")
          .map((_, index) => index + 1)
          .join("\n")}
      </span>
      <code>{text}</code>
    </pre>
  )
}

function CodeViewer({ slug, usage }: CodeProps): ReactElement {
  const [files, setFiles] = useState<SourceFile[] | null>(null)
  const [attempt, setAttempt] = useState(0)
  const [path, setPath] = useState("")
  const [showUsage, setShowUsage] = useState(false)

  useEffect(() => {
    const request = new AbortController()
    async function load(): Promise<void> {
      try {
        const response = await fetch(`/r/${slug}.json`, {
          signal: request.signal,
        })
        if (!response.ok) throw new Error("Registry item unavailable")
        const item: { name: string; files: SourceFile[] } =
          await response.json()
        if (
          item.name !== slug ||
          !Array.isArray(item.files) ||
          !item.files.every(
            (file) =>
              typeof file.path === "string" &&
              typeof file.content === "string" &&
              file.content.trim()
          )
        )
          throw new Error("Invalid registry item")
        if (!request.signal.aborted) setFiles(item.files)
      } catch {
        if (!request.signal.aborted) setFiles([])
      }
    }
    void load()
    return () => request.abort()
  }, [slug, attempt])

  const file =
    files?.find((entry) => entry.path === path) ??
    files?.find((entry) => entry.path.endsWith(`/${slug}.tsx`)) ??
    files?.find((entry) => entry.path.endsWith("/collection.tsx")) ??
    files?.[0]
  const text = showUsage ? usage : file?.content
  return (
    <Tabs
      value={showUsage ? "usage" : "source"}
      onValueChange={(value) => setShowUsage(value === "usage")}
      className="m-3 mt-0 min-h-0 min-w-0 flex-1 gap-0 overflow-hidden rounded-2xl bg-[#101010]"
    >
      <div className="flex flex-wrap items-center gap-2 border-b border-white/[.06] p-2">
        <TabsList
          aria-label="Code examples"
          className="shrink-0 rounded-full bg-[#212121]"
        >
          <TabsTrigger value="source" className="rounded-full px-3 text-xs">
            Source
          </TabsTrigger>
          <TabsTrigger value="usage" className="rounded-full px-3 text-xs">
            Usage
          </TabsTrigger>
        </TabsList>
        {!showUsage &&
          file &&
          files &&
          (files.length > 1 ? (
            <LibrarySelect
              file
              label="Source file"
              value={file.path}
              choices={files.map(({ path }) => path)}
              change={setPath}
            />
          ) : (
            <span className="hidden min-w-0 truncate px-2 font-mono text-xs text-zinc-400 sm:block">
              {file.path.split("/").at(-1)}
            </span>
          ))}
        {text && (
          <div className="ml-auto shrink-0">
            <CopyButton
              key={showUsage ? usage : file?.path}
              text={text}
              label={showUsage ? "Copy usage" : "Copy code"}
              onCopied={() =>
                recordUsage(showUsage ? "copy_usage" : "copy_code", slug)
              }
            />
          </div>
        )}
      </div>
      <TabsContent value="source" className="min-h-0 min-w-0">
        {file ? (
          <CodeBlock key={file.path} text={file.content} label={file.path} />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3 text-zinc-400">
            {files === null ? (
              <p role="status">Loading source…</p>
            ) : (
              <>
                <p role="alert">Couldn’t load the source files.</p>
                <Button
                  variant="secondary"
                  onClick={() => {
                    setFiles(null)
                    setAttempt((value) => value + 1)
                  }}
                >
                  Retry
                </Button>
              </>
            )}
          </div>
        )}
      </TabsContent>
      <TabsContent value="usage" className="min-h-0 min-w-0">
        <CodeBlock text={usage} label="Usage example" />
      </TabsContent>
    </Tabs>
  )
}

export function LibraryCode(props: CodeProps): ReactElement {
  return <CodeViewer key={props.slug} {...props} />
}

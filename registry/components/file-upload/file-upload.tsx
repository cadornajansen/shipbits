"use client"

import { useEffect, useRef, useState, type ReactElement } from "react"
import { AnimatePresence, motion } from "motion/react"
import { CloudUpload, FileImage, FileText, Plus, X } from "lucide-react"
import { Button } from "../../../components/ui/button"
import { Input } from "../../../components/ui/input"
import { useVisibleMediaMotion } from "../../../lib/collection-media"

type UploadProps = {
  width?: number
  speed?: number
  demo?: boolean
  maxFiles?: number
  destination?: string
  onFilesChange?: (files: File[]) => void
}

type FileInfo = Pick<File, "name" | "size" | "type"> & { lastModified?: number }
const samples: FileInfo[] = [
  { name: "Cover.png", size: 1489100, type: "image/png" },
  { name: "Brand guide.pdf", size: 540392, type: "application/pdf" },
]

function sizeLabel(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1048576) return `${Math.ceil(bytes / 1024)} KB`
  return `${(bytes / 1048576).toFixed(1)} MB`
}

function fileKey(file: FileInfo): string {
  return `${file.name}-${file.size}-${file.lastModified ?? 0}`
}

export function FileUpload({
  width = 300,
  speed = 1,
  demo = false,
  maxFiles = 5,
  destination = "main / projects / design",
  onFilesChange,
}: UploadProps): ReactElement {
  const root = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const [files, setFiles] = useState<File[]>([])
  const [dragging, setDragging] = useState(false)
  const [message, setMessage] = useState("")
  const [step, setStep] = useState(0)
  const playing = useVisibleMediaMotion(root)
  const rate = Math.max(0.5, Math.min(2, speed))
  const limit = Math.max(1, Math.floor(maxFiles))
  const active = demo ? playing && step === 1 : dragging
  const items: FileInfo[] = demo
    ? playing && step === 2
      ? samples.slice(0, limit)
      : []
    : files
  const full = items.length >= limit
  const duration = playing ? 0.2 / rate : 0

  useEffect(() => {
    if (!demo || !playing) return
    const delay = [1800, 850, 2400][step] / rate
    const timer = window.setTimeout(() => setStep((step + 1) % 3), delay)
    return () => window.clearTimeout(timer)
  }, [demo, playing, rate, step])

  function update(next: File[], notice = ""): void {
    setMessage(notice)
    setFiles(next)
    onFilesChange?.(next)
  }

  function add(batch: FileList): void {
    const next = [...files]
    const known = new Set(next.map(fileKey))
    let notice = ""
    for (const file of batch) {
      const key = fileKey(file)
      if (known.has(key)) {
        notice = "Already added"
        continue
      }
      if (next.length >= limit) {
        notice = `Limit of ${limit} ${limit === 1 ? "file" : "files"}`
        break
      }
      known.add(key)
      next.push(file)
    }
    update(next, notice)
  }

  const browseStyle =
    "h-auto rounded-md bg-transparent p-0 text-[5cqw] font-semibold tracking-tight text-white underline decoration-white/60 decoration-[.32cqw] underline-offset-[.9cqw] shadow-none hover:bg-transparent hover:decoration-white"
  const addStyle =
    "h-[11cqw] w-full shrink-0 gap-[1.4cqw] rounded-full bg-white/10 px-2 text-[4cqw] font-medium text-white shadow-none hover:bg-white/15"
  const path = destination.split("/").map((part) => part.trim())
  const picker = () => input.current?.click()
  const swap = {
    initial: { opacity: 0, scale: 0.96, y: 6 },
    animate: { opacity: 1, scale: 1, y: 0 },
    exit: { opacity: 0, scale: 0.97, y: -4 },
    transition: { duration, ease: "easeOut" as const },
  }

  return (
    <div
      ref={root}
      className="@container max-w-full"
      style={{ width }}
      aria-hidden={demo || undefined}
    >
      <div
        className="relative aspect-square w-full rounded-[17cqw] bg-linear-to-b from-[#2b2b2d] to-[#232325] p-[11cqw] text-white shadow-[inset_0_1px_0_#ffffff0d,inset_0_0_0_1px_#ffffff0a,0_10px_22px_#0002] select-none"
        onDragOver={(event) => {
          if (demo || !event.dataTransfer.types.includes("Files")) return
          event.preventDefault()
          event.dataTransfer.dropEffect = "copy"
          setDragging(true)
        }}
        onDragLeave={(event) => {
          if (
            event.relatedTarget instanceof Node &&
            event.currentTarget.contains(event.relatedTarget)
          )
            return
          setDragging(false)
        }}
        onDrop={(event) => {
          if (demo) return
          event.preventDefault()
          setDragging(false)
          add(event.dataTransfer.files)
        }}
      >
        <motion.svg
          aria-hidden
          className="pointer-events-none absolute inset-0 size-full"
          viewBox="0 0 300 300"
          animate={{ scale: active ? 1.045 : 1 }}
          transition={{ duration, ease: "easeOut" }}
        >
          <motion.rect
            x="20"
            y="20"
            width="260"
            height="260"
            rx="36"
            strokeWidth="3"
            strokeDasharray="8 8"
            strokeLinecap="round"
            initial={false}
            animate={{
              stroke: active ? "#82bcff" : "#525255",
              strokeDashoffset: active && playing ? [0, -16] : 0,
              fill: active ? "#4c9dff18" : "#4c9dff00",
            }}
            transition={{
              duration,
              strokeDashoffset:
                active && playing
                  ? { duration: 0.55 / rate, ease: "linear", repeat: Infinity }
                  : { duration: 0 },
            }}
          />
        </motion.svg>
        {!demo && (
          <Input
            ref={input}
            type="file"
            className="hidden"
            aria-label="Choose files"
            multiple={limit > 1}
            onChange={(event) => {
              const selected = event.currentTarget.files
              if (selected?.length) add(selected)
              event.currentTarget.value = ""
            }}
          />
        )}
        <AnimatePresence initial={false} mode="wait">
          {items.length === 0 || active ? (
            <motion.div
              key="empty"
              {...swap}
              className="relative flex size-full flex-col items-center text-center"
            >
              <motion.div
                className="mt-[10cqw] mb-[4cqw]"
                initial={false}
                animate={{
                  y: active && playing ? [0, -6, 0] : 0,
                  scale: active ? 1.15 : 1,
                  color: active ? "#90c8ff" : "#aeafb3",
                }}
                transition={{
                  duration,
                  y:
                    active && playing
                      ? { duration: 0.75 / rate, repeat: Infinity }
                      : { duration },
                }}
              >
                <CloudUpload
                  className="size-[14cqw] drop-shadow-[0_1px_0_#0007]"
                  strokeWidth={1.75}
                />
              </motion.div>
              <div className="text-[5.2cqw] leading-[1.35] font-medium tracking-[-.035em] text-white/85">
                {active ? "Drop to add files" : "Drag & drop files"}
                <div className="text-[#99999f]">
                  or{" "}
                  {demo ? (
                    <span className={browseStyle}>browse</span>
                  ) : (
                    <Button
                      type="button"
                      className={browseStyle}
                      onClick={picker}
                    >
                      browse
                    </Button>
                  )}
                </div>
              </div>
              <div className="mt-auto mb-[5cqw] flex w-[62cqw] flex-col items-center gap-[1.3cqw] border-t border-white/10 pt-[7cqw] text-[4cqw] font-medium tracking-tight text-[#9d9da2]">
                Upload to
                <div
                  dir="rtl"
                  title={destination}
                  className="w-full truncate [mask-image:linear-gradient(to_right,transparent,#000_28%)]"
                >
                  <bdi dir="ltr">
                    {path.length > 1 && path.slice(0, -1).join(" / ") + " / "}
                    <span className="text-white/80">{path.at(-1)}</span>
                  </bdi>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="selected"
              {...swap}
              className="relative flex size-full flex-col gap-[3cqw] p-[2cqw]"
            >
              <div className="flex items-baseline justify-between px-[1cqw] text-[5cqw] font-semibold tracking-tight">
                Selected files
                <span className="text-[4cqw] font-medium text-white/50 tabular-nums">
                  {items.length} / {limit}
                </span>
              </div>
              <div className="flex min-h-0 flex-1 [scrollbar-width:thin] flex-col gap-[2cqw] overflow-y-auto p-[1cqw]">
                <AnimatePresence>
                  {items.map((file, index) => {
                    const Icon = file.type.startsWith("image/")
                      ? FileImage
                      : FileText
                    const remove = <X className="size-[4cqw]!" />
                    return (
                      <motion.div
                        key={fileKey(file)}
                        layout={playing ? "position" : false}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{
                          duration,
                          delay: demo ? index * duration * 0.45 : 0,
                        }}
                        className="flex shrink-0 items-center gap-[2.5cqw] rounded-[5cqw] bg-white/[.055] py-[2.8cqw] pr-[2cqw] pl-[3.5cqw]"
                      >
                        <Icon className="size-[7cqw] shrink-0 text-[#aecfff]" />
                        <div className="min-w-0 flex-1 text-[4cqw] leading-[1.4] font-medium">
                          <div className="truncate" title={file.name}>
                            {file.name}
                          </div>
                          <div className="text-[3.6cqw] text-white/50">
                            {sizeLabel(file.size)}
                          </div>
                        </div>
                        {demo ? (
                          <span className="grid size-[8cqw] place-items-center">
                            {remove}
                          </span>
                        ) : (
                          <Button
                            type="button"
                            size="icon"
                            aria-label={`Remove ${file.name}`}
                            className="size-[8cqw] bg-transparent shadow-none hover:bg-white/10"
                            onClick={() =>
                              update(files.filter((item) => item !== file))
                            }
                          >
                            {remove}
                          </Button>
                        )}
                      </motion.div>
                    )
                  })}
                </AnimatePresence>
              </div>
              {message && (
                <span
                  role="status"
                  className="text-center text-[3.7cqw] text-orange-200"
                >
                  {message}
                </span>
              )}
              {demo ? (
                <span
                  className={addStyle + " flex items-center justify-center"}
                >
                  <Plus className="size-[4.6cqw]" /> Add files
                </span>
              ) : (
                <Button
                  className={addStyle}
                  type="button"
                  onClick={picker}
                  disabled={full}
                >
                  {!full && <Plus className="size-[4.6cqw]!" />}
                  {full ? "File limit reached" : "Add files"}
                </Button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

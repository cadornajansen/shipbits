import type { ReactElement } from "react"
import { Badge } from "@/components/ui/badge"
import { changelog } from "@/lib/changelog"
import { pageMetadata } from "@/lib/seo"
import { cn } from "@/lib/utils"

export const metadata = pageMetadata({
  title: "Changelog",
  description:
    "New Shipbits components, icons, design skills, and CLI releases.",
  path: "/changelog",
})

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
})

export default function ChangelogPage(): ReactElement {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      data-library
      className="mx-auto max-w-[824px] px-5 pt-7 outline-none sm:pt-12"
    >
      <h1 className="text-center font-heading text-4xl font-medium tracking-tight text-white">
        Changelog
      </h1>
      <ol className="mt-12 pl-1 sm:mt-16 sm:pl-36">
        {changelog.map((entry, index) => {
          const showDate = changelog[index - 1]?.date !== entry.date
          return (
            <li
              key={entry.title}
              className="relative border-l border-white/10 pb-10 pl-6 last:border-transparent last:pb-0 sm:pl-9"
            >
              <span
                aria-hidden
                className={cn(
                  "absolute top-2 -left-[5px] size-[9px] rounded-full ring-4",
                  index === 0
                    ? "bg-blue-400 ring-[#122038]"
                    : "bg-[#555] ring-[#0b0b0b]"
                )}
              />
              <time
                dateTime={entry.date}
                className={
                  showDate
                    ? "mb-2 block text-[13px] leading-6 text-[#aaa] tabular-nums sm:absolute sm:top-0 sm:right-[calc(100%+28px)] sm:whitespace-nowrap"
                    : "sr-only"
                }
              >
                {dateFormat.format(new Date(entry.date))}
              </time>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                <h2 className="text-xl leading-6 font-medium tracking-tight text-white">
                  {entry.title}
                </h2>
                <Badge
                  variant="secondary"
                  className="h-[22px] bg-white/[.07] text-[11px] text-[#bbb]"
                >
                  {entry.category}
                </Badge>
              </div>
              <p className="mt-2 text-[15px] leading-6 text-pretty text-[#aaa] [&_a]:text-[#ddd] [&_a]:underline [&_a]:decoration-white/25 [&_a]:underline-offset-4 [&_a]:hover:text-white [&_a]:focus-visible:outline-2 [&_a]:focus-visible:outline-offset-4 [&_code]:text-sm [&_code]:text-[#ddd]">
                {entry.description}
              </p>
              {entry.preview}
            </li>
          )
        })}
      </ol>
    </main>
  )
}

import type { Metadata } from "next"
import Link from "next/link"
import type { ReactElement } from "react"
import { Accessibility, ArrowUpRight, Bot, Terminal } from "lucide-react"
import { gettingStartedPages } from "@/lib/getting-started-pages"
import { pageMetadata } from "@/lib/seo"

const description =
  "Install a React component, check its accessibility, and adapt it with a coding agent."
const icons = {
  installation: Terminal,
  accessibility: Accessibility,
  skill: Bot,
}

export const metadata: Metadata = pageMetadata({
  title: "Docs",
  description,
  path: "/docs",
})

export default function DocsPage(): ReactElement {
  return (
    <>
      <h1 className="font-heading text-4xl font-medium tracking-tight text-white">
        Docs
      </h1>
      <p className="mt-3 max-w-xl text-sm leading-6 text-[#a8a8a8]">
        {description}
      </p>
      <ul className="mt-7 grid gap-2.5">
        {gettingStartedPages.map((guide) => {
          const Icon = icons[guide.slug]
          return (
            <li key={guide.slug}>
              <Link
                href={`/docs/${guide.slug}`}
                className="group flex items-start gap-4 rounded-2xl bg-[#191919] px-4 py-5 hover:bg-[#1e1e1e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-safe:transition-colors sm:px-5"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/5">
                  <Icon aria-hidden="true" size={19} strokeWidth={1.5} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-base font-medium text-[#ededed]">
                    {guide.title}
                  </span>
                  <span className="mt-1 block text-sm leading-5 text-[#a8a8a8]">
                    {guide.description}
                  </span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  size={16}
                  className="mt-1 shrink-0 text-[#969696] group-hover:text-white"
                />
              </Link>
            </li>
          )
        })}
      </ul>
    </>
  )
}

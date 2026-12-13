import type { Metadata } from "next"
import { notFound } from "next/navigation"
import type { ReactElement } from "react"
import { gettingStartedPages } from "@/lib/getting-started-pages"
import { pageMetadata } from "@/lib/seo"

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false

export function generateStaticParams(): { slug: string }[] {
  return gettingStartedPages.map(({ slug }) => ({ slug }))
}

function findGuide(slug: string) {
  return gettingStartedPages.find((page) => page.slug === slug) ?? notFound()
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = findGuide((await params).slug)
  return pageMetadata({
    title: guide.title,
    description: guide.description,
    path: `/docs/${guide.slug}`,
  })
}

export default async function GuidePage({
  params,
}: Props): Promise<ReactElement> {
  const guide = findGuide((await params).slug)
  return (
    <>
      <h1 className="font-heading text-4xl font-medium tracking-tight text-white">
        {guide.title}
      </h1>
      <p className="mt-3 max-w-xl text-sm leading-6 text-[#a8a8a8]">
        {guide.description}
      </p>
      <div className="mt-8 grid gap-7 text-sm leading-6 text-[#c2c2c2] [&_a]:text-[#ededed] [&_a]:underline [&_a]:underline-offset-4 [&_p_code]:rounded [&_p_code]:bg-white/5 [&_p_code]:px-1 [&_p_code]:py-0.5 [&_p_code]:text-[0.9em]">
        {guide.sections.map(({ title, content }) => (
          <section key={title} className="grid min-w-0 grid-cols-1 gap-2.5">
            <h2 className="font-heading text-lg font-medium text-[#ededed]">
              {title}
            </h2>
            {content}
          </section>
        ))}
      </div>
    </>
  )
}

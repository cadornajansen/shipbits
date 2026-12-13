import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import type { ReactElement } from "react"
import { IntroducingShipbits } from "@/components/blog/introducing-shipbits"
import { blogPosts, formatPostDate } from "@/lib/blog"
import { pageMetadata } from "@/lib/seo"
import { site } from "@/lib/site"

type Props = { params: Promise<{ slug: string }> }
type Post = (typeof blogPosts)[number]

const articles = {
  "introducing-shipbits": IntroducingShipbits,
} satisfies Record<Post["slug"], () => ReactElement>

export const dynamicParams = false

export function generateStaticParams(): { slug: string }[] {
  return blogPosts.map(({ slug }) => ({ slug }))
}

function findPost(slug: string): Post {
  return blogPosts.find((post) => post.slug === slug) ?? notFound()
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = findPost((await params).slug)
  const metadata = pageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
  })
  return {
    ...metadata,
    authors: [{ name: site.owner, url: site.profile }],
    openGraph: {
      ...metadata.openGraph,
      type: "article",
      publishedTime: post.date,
      authors: [site.profile],
    },
  }
}

export default async function BlogPostPage({
  params,
}: Props): Promise<ReactElement> {
  const post = findPost((await params).slug)
  const Article = articles[post.slug]
  return (
    <main
      id="main-content"
      data-library
      tabIndex={-1}
      className="mx-auto max-w-[736px] px-5 pt-7 outline-none sm:px-8 sm:pt-12"
    >
      <Link
        href="/blog"
        className="inline-flex min-h-9 items-center gap-1.5 rounded-sm text-sm text-[#aaa] hover:text-white focus-visible:outline-2 motion-safe:transition-colors"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Blog
      </Link>
      <article>
        <header className="mt-6 mb-8">
          <h1 className="font-heading text-4xl font-medium tracking-tight text-balance text-white sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-3 flex flex-wrap items-center gap-2 text-sm text-[#aaa]">
            {site.owner}
            <span aria-hidden>·</span>
            <time dateTime={post.date}>{formatPostDate(post.date)}</time>
          </p>
        </header>
        <div className="grid grid-cols-1 gap-5 text-base leading-[1.7] text-pretty text-[#c5c5c5] [&_p_a]:text-white [&_p_a]:underline [&_p_a]:decoration-white/40 [&_p_a]:underline-offset-4 [&_p_a:hover]:decoration-white">
          <Article />
        </div>
      </article>
    </main>
  )
}

import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import type { ReactElement } from "react"
import { DeferredFeaturedPreview } from "@/components/catalog/deferred-featured-preview"
import { blogPosts, formatPostDate } from "@/lib/blog"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Blog",
  description:
    "Notes on the design decisions behind Shipbits components, icons, and skills.",
  path: "/blog",
})

export default function BlogPage(): ReactElement {
  return (
    <main
      id="main-content"
      data-library
      tabIndex={-1}
      className="mx-auto min-h-[80svh] max-w-[1160px] px-3 pt-7 outline-none sm:px-5 sm:pt-12"
    >
      <h1 className="text-center font-heading text-4xl font-medium tracking-tight text-white">
        Blog
      </h1>
      <div className="mt-9 grid gap-x-4 gap-y-10 sm:mt-12 md:grid-cols-2">
        {blogPosts.map((post) => (
          <article
            key={post.slug}
            className="w-full min-w-0 only:col-span-full only:mx-auto only:max-w-[720px]"
          >
            <Link
              href={`/blog/${post.slug}`}
              className="group block rounded-[26px] outline-offset-4 focus-visible:outline-2 focus-visible:outline-white"
            >
              <div className="aspect-[2/1] min-h-[250px] w-full overflow-hidden rounded-[26px] bg-[#181818]">
                <DeferredFeaturedPreview id={post.preview} />
              </div>
              <div className="px-2 pt-5 sm:px-3">
                <time dateTime={post.date} className="text-[13px] text-[#999]">
                  {formatPostDate(post.date)}
                </time>
                <h2 className="mt-1 flex items-center justify-between gap-3 font-heading text-2xl font-medium tracking-tight text-white">
                  {post.title}
                  <ArrowUpRight
                    aria-hidden
                    className="size-5 shrink-0 text-[#999] group-hover:text-white motion-safe:transition motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                  />
                </h2>
                <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-pretty text-[#aaa]">
                  {post.description}
                </p>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </main>
  )
}

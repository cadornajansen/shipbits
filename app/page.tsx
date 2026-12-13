import Link from "next/link"
import type { ReactElement } from "react"
import { ArrowRight } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { HeroBookshelf } from "@/components/site/hero-bookshelf"
import { GitHubMark } from "@/components/site/github-mark"
import { HeroAurora } from "@/components/site/hero-aurora"
import { HeroTextReveal } from "@/components/site/hero-text-reveal"
import { ComponentGrid } from "@/components/catalog/component-grid"
import { SiteFAQ } from "@/components/site/site-faq"
import { getRegistryInstallCommand } from "@/lib/registry-command"
import { site } from "@/lib/site"
import {
  homeTitle,
  pageMetadata,
  siteDescription,
  websiteStructuredData,
} from "@/lib/seo"
import { StructuredData } from "@/components/site/structured-data"

export const metadata = pageMetadata({
  title: homeTitle,
  description: siteDescription,
  path: "/",
  absoluteTitle: true,
})

const steps = [
  {
    title: "Choose a component",
    description: "Choose a leather color, open Wallet, and pull out a card.",
  },
  {
    title: "Install the source",
    description: `Run ${getRegistryInstallCommand("wallet")} in your project.`,
  },
  {
    title: "Make it yours",
    description:
      "Edit the React source to match your layout, content, and theme.",
  },
]

export default function Page(): ReactElement {
  return (
    <main id="main-content" className="w-full px-3 sm:px-6" tabIndex={-1}>
      <StructuredData data={websiteStructuredData()} />
      <HeroAurora />
      <section
        className="relative flex w-full flex-col items-center pt-3 pb-20 text-center sm:pt-5 sm:pb-24"
        aria-labelledby="hero-title"
      >
        <HeroBookshelf />
        <h1
          className="mt-3 font-heading text-[clamp(29px,8.8vw,34px)] leading-[1.05] font-medium tracking-[-.035em] text-[#fefefe] sm:mt-6 sm:text-[52px]"
          id="hero-title"
        >
          <HeroTextReveal delay={0.14}>Ready to ship UI</HeroTextReveal>
          <HeroTextReveal delay={0.23}>Library for your Agents</HeroTextReveal>
        </h1>
        <p className="mt-4 max-w-[480px] px-2 text-[15px] leading-6 text-pretty text-[#aaa] sm:text-base">
          <HeroTextReveal delay={0.32}>
            An open-source collection of React UI components. Preview each one,
            then bring the source into your project.
          </HeroTextReveal>
        </p>
        <HeroTextReveal
          delay={0.41}
          className="mt-6 flex flex-wrap items-center justify-center gap-[9px]"
        >
          <Link
            href="/library"
            className={buttonVariants({
              className:
                "bg-[#0071fc] text-white shadow-(--site-ring) hover:bg-[#1a7dff] active:bg-[#0063e0]",
            })}
          >
            Browse library
          </Link>
          <a href={site.repository} className={buttonVariants()}>
            <GitHubMark />
            Give us a star
          </a>
        </HeroTextReveal>
      </section>
      <section
        id="experiments"
        className="-mx-3 scroll-mt-6 sm:-mx-6"
        aria-label="Featured components"
      >
        <ComponentGrid />
      </section>
      <section
        className="mx-auto mt-24 w-full max-w-[1008px] text-left max-sm:mt-16 [&_h2]:mb-3.5 [&_h2]:text-left [&_h2]:text-[38px] [&_h2]:leading-[1.16] max-[900px]:[&_h2]:text-[30px] [&>p]:m-0 [&>p]:mb-10 [&>p]:max-w-[46ch] [&>p]:text-left [&>p]:text-base [&>p]:leading-6"
        aria-labelledby="home-how-title"
      >
        <h2
          id="home-how-title"
          className="mb-8 text-center font-heading text-[32px] leading-[38px] font-medium tracking-[-.16px] max-[740px]:text-[28px] max-[740px]:leading-[34px]"
        >
          Pick a component.
          <br />
          Make it your own.
        </h2>
        <p className="mx-auto -mt-4 mb-8 max-w-[470px] text-center text-[15px] leading-[23px] text-[#cacaca]/70">
          Explore, copy, and customize. A working starting point for your next
          interface.
        </p>
        <ol className="mb-8 grid grid-cols-3 gap-[18px] max-[900px]:grid-cols-1 max-[900px]:gap-3 [&_h3]:text-[15px] [&_h3]:leading-5 [&_h3]:font-medium [&_li]:relative [&_li]:flex [&_li]:flex-col [&_li]:items-start [&_li]:gap-1.5 [&_li]:rounded-3xl [&_li]:bg-[#181818] [&_li]:p-8 [&_li]:shadow-(--site-ring) max-[900px]:[&_li]:p-6 [&_p]:text-sm [&_p]:leading-[22px] [&_p]:text-[#cacaca]/70">
          {steps.map(({ title, description }, index) => (
            <li key={title}>
              <span className="relative isolate mb-2.5 inline-flex size-[21px] items-center justify-center rounded-full bg-[#0071fc] text-[11px] leading-3 text-white shadow-(--site-ring) before:absolute before:-inset-[5.25px] before:-z-10 before:rounded-full before:bg-[#0071fc] before:opacity-20 before:content-['']">
                {index + 1}
              </span>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
        <Link href="/docs/installation" className={buttonVariants()}>
          How to use
          <ArrowRight data-icon="inline-end" />
        </Link>
      </section>
      <SiteFAQ />
    </main>
  )
}

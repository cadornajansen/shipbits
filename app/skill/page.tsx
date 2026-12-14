import type { ReactElement } from "react"
import { SkillHub } from "@/components/skill/skill-hub"
import { designSkills } from "@/lib/design-skills"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Skills",
  description:
    "Install Shipbits skills for interface design, animations and interactions. See which design principles each skill applies and how to check the results.",
  path: "/skill",
})

export default function SkillsPage(): ReactElement {
  return (
    <main
      id="main-content"
      data-library
      tabIndex={-1}
      className="mx-auto min-h-[80svh] max-w-[1160px] px-3 pt-7 outline-none sm:px-5 sm:pt-12"
    >
      <h1 className="text-center font-heading text-4xl font-medium tracking-tight text-white">
        Skills
      </h1>
      <p className="mx-auto mt-3 max-w-[32rem] px-3 text-center text-[15px] leading-relaxed text-balance text-[#aaa]">
        Help your coding agent build, refine and review UI in your brand’s
        style.
      </p>
      <SkillHub skills={designSkills} />
    </main>
  )
}

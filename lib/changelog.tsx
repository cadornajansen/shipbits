import Link from "next/link"
import type { ReactNode } from "react"
import { RegistryInstallCommand } from "@/components/catalog/registry-install-command"
import { Wallet } from "@/registry/components/wallet/wallet"
import { site } from "./site"

type Release = {
  date: string
  title: string
  category: string
  description: ReactNode
  preview?: ReactNode
}

export const changelog: readonly Release[] = [
  {
    date: "2026-12-14",
    title: "Build, refine and review UI",
    category: "Skills",
    description: (
      <>
        Each of the three <Link href="/skill">design skills</Link> now has
        shorter instructions and three focused guides. Open a folder to copy an
        example request and see how to check the result.
      </>
    ),
  },
  {
    date: "2026-12-13",
    title: "Install components and icons by name",
    category: "CLI 0.2.0",
    description: (
      <>
        Copy a short command from the <Link href="/library">Library</Link> or{" "}
        <Link href="/icons">Icons</Link>. You can add several items at once,
        including a component and its matching icon.
      </>
    ),
    preview: (
      <div className="mt-5 overflow-hidden rounded-[24px] bg-[#181818] p-2.5">
        <div className="[container-type:size] grid h-[230px] grid-cols-1 place-items-center px-2">
          <Wallet width={196} />
        </div>
        <RegistryInstallCommand item="wallet" />
      </div>
    ),
  },
  {
    date: "2026-12-13",
    title: "Design skills for coding agents",
    category: "CLI 0.1.0",
    description: (
      <>
        Run <code>npx shipbits skills</code> to install Better Interface, Better
        Animations, and Better Interactions across your projects. Each{" "}
        <Link href="/skill">skill</Link> includes examples and checks you can
        use to review the result.
      </>
    ),
  },
  {
    date: "2026-12-13",
    title: "GitHub Sponsors",
    category: "Community",
    description: (
      <>
        The <a href={site.coffeeUrl}>Buy me a coffee</a> button now takes you
        directly to GitHub Sponsors.
      </>
    ),
  },
  {
    date: "2026-12-13",
    title: "27 interactive components",
    category: "Library",
    description: (
      <>
        Try the <Link href="/library/wallet">Wallet</Link>, rearrange{" "}
        <Link href="/library/grain-cards">Grain Cards</Link>, or tear a{" "}
        <Link href="/library/boarding-pass">Boarding Pass</Link>. Adjust the
        preview and copy the code with your settings.
      </>
    ),
  },
  {
    date: "2026-12-02",
    title: "Individual Mono icons",
    category: "Icons",
    description: (
      <>
        Preview each <Link href="/icons">Mono icon</Link> in motion, then
        install just that icon or download its SVG.
      </>
    ),
  },
]

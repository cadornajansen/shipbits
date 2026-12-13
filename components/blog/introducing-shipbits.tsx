import Link from "next/link"
import type { ReactElement } from "react"
import { RegistryInstallCommand } from "@/components/catalog/registry-install-command"
import { CopyButton } from "@/components/site/copy-button"
import { skillInstallCommand } from "@/lib/skill-install"
import { Wallet } from "@/registry/components/wallet/wallet"

export function IntroducingShipbits(): ReactElement {
  const skills = skillInstallCommand()
  return (
    <>
      <p>
        I started Shipbits with a wallet. I knew how I wanted the leather to
        fold and the cards to slide out. The question I kept coming back to was
        what should happen when you put a card back.
      </p>
      <figure className="my-2">
        <div className="flex h-[300px] items-center justify-center overflow-hidden rounded-[26px] bg-[#181818] px-4 [container-type:size] sm:h-[360px]">
          <Wallet width={240} />
        </div>
        <figcaption className="mt-3 text-center text-sm text-[#aaa]">
          Open the wallet, pick a card, then tap the same card again.
        </figcaption>
      </figure>
      <p>
        I left the wallet open. If you picked the wrong card, the other one is
        right there. Escape follows the same sequence. Press it once to put the
        card back, then again to close the wallet.
      </p>
      <p>
        That second click is why I wanted a working preview for every component
        in the <Link href="/library">Library</Link>. You can try the interaction
        before you install anything. If you like{" "}
        <Link href="/library/wallet">Wallet</Link>, bring the source into your
        shadcn project and make it yours.
      </p>
      <RegistryInstallCommand item="wallet" />
      <p>
        I built <Link href="/icons">Mono icons</Link> for the smaller moments,
        like a folder opening under your pointer. Then I started writing down
        the questions I wanted my coding agent to ask when building something
        new. Where does focus go when a panel closes? What if someone changes
        their mind halfway through an animation?
      </p>
      <p>
        Those questions became <Link href="/skill">three design skills</Link>{" "}
        for layout, motion, and interaction. Install them once and use them
        across your projects.
      </p>
      <div className="relative rounded-xl bg-[#222]">
        <pre className="overflow-x-auto p-3 pr-10 font-mono text-xs leading-5 text-zinc-200">
          <code>{skills}</code>
        </pre>
        <CopyButton text={skills} label="Copy skills install command" iconOnly />
      </div>
    </>
  )
}

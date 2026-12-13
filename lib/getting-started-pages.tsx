import Link from "next/link"
import type { ReactElement } from "react"
import { CopyButton } from "@/components/site/copy-button"
import { RegistryInstallCommand } from "@/components/catalog/registry-install-command"
import type { InformationPage } from "@/lib/information-pages"
import { site } from "@/lib/site"
import { skillInstallCommand } from "@/lib/skill-install"

const walletUsage = `import { Wallet } from "@/components/ui/wallet"

export function PaymentMethods() {
  return <Wallet width={280} />
}`

function codeExample(label: string, text: string): ReactElement {
  return (
    <div className="relative rounded-xl bg-[#202020]">
      <pre
        tabIndex={0}
        aria-label={label}
        className="overflow-x-auto rounded-xl py-4 pr-12 pl-4 text-xs leading-6 wrap-anywhere whitespace-pre-wrap text-[#e0e0e0]"
      >
        <code>{text}</code>
      </pre>
      <CopyButton text={text} label={`Copy ${label}`} iconOnly />
    </div>
  )
}

export const gettingStartedPages = [
  {
    slug: "installation",
    title: "Installation",
    description:
      "Install a React component or animated icon with shadcn, then customize its source.",
    sections: [
      {
        title: "Set up your project",
        content: (
          <p>
            Start with React 19, TypeScript, and Tailwind CSS 4. In your project
            root, run <code>npx shadcn@latest init</code> if you have yet to
            configure shadcn. Its <code>components.json</code> sets the import
            aliases and destinations for installed files.
          </p>
        ),
      },
      {
        title: "Install from the registry",
        content: (
          <>
            <p>
              Open <Link href="/library/wallet">Wallet</Link> and select{" "}
              <strong>Copy install command</strong>. Run it in your project to
              install Wallet and its dependencies.
            </p>
            <RegistryInstallCommand item="wallet" />
          </>
        ),
      },
      {
        title: "Show Wallet on a page",
        content: (
          <>
            <p>
              The <code>width</code> prop sets the wallet’s width in pixels.
              Omit it to use the default width of 320 pixels.
            </p>
            {codeExample("Wallet usage", walletUsage)}
          </>
        ),
      },
      {
        title: "Copy the source manually",
        content: (
          <p>
            Open <strong>Code</strong> and select <strong>Source</strong>. Copy
            every file to its listed path and keep the license notices. Match
            the import aliases to your project. For Wallet, install{" "}
            <code>@base-ui/react</code>, <code>class-variance-authority</code>,{" "}
            <code>cn</code>, <code>lucide-react</code>, and <code>motion</code>{" "}
            using the versions in the{" "}
            <a href="/r/wallet.json">Wallet manifest</a>.
          </p>
        ),
      },
      {
        title: "Install a Mono icon",
        content: (
          <>
            <p>
              In <Link href="/icons">Icons</Link>, select an icon and choose{" "}
              <strong>Copy install command</strong>. For example, install Home
              and render it next to a link label.
            </p>
            <RegistryInstallCommand item="mono-icon-home" />
            {codeExample(
              "Home icon usage",
              `import { MonoHomeIcon } from "@/components/mono-icons/home"

export function HomeLink() {
  return <a href="/"><MonoHomeIcon aria-hidden /> Home</a>
}`
            )}
            <p>
              For the full set, open{" "}
              <strong>Install the full Mono collection</strong> below the grid.
              To use an icon without React, choose <strong>SVG</strong> in its
              preview.
            </p>
          </>
        ),
      },
      {
        title: "Use a copied prompt",
        content: (
          <p>
            Choose <strong>Copy prompt</strong> below the preview. Paste the
            prompt into your coding agent and tell it where to put the
            component. See the <Link href="/docs/skill">agent guide</Link> for
            an example.
          </p>
        ),
      },
      {
        title: "Customize Wallet",
        content: (
          <p>
            In the <Link href="/library/wallet">Wallet preview</Link>, set the
            width and choose a leather color. Open <strong>Code</strong>, then{" "}
            <strong>Usage</strong>, to copy the example with your settings.
          </p>
        ),
      },
      {
        title: "Check your integration",
        content: (
          <p>
            Try the result with a keyboard, at a narrow screen width, and with
            reduced motion enabled. The{" "}
            <Link href="/docs/accessibility">accessibility guide</Link> covers
            keyboard, motion, and labels. Use{" "}
            <Link href="/support">Support</Link> for missing styles or imports.
          </p>
        ),
      },
    ],
  },
  {
    slug: "accessibility",
    title: "Accessibility",
    description:
      "Preserve keyboard access, visible focus, and motion preferences when adapting a component.",
    sections: [
      {
        title: "Keyboard and focus",
        content: (
          <p>
            Keep native buttons and links, accessible names, and visible focus
            styles. Open a dialog from its trigger, close it with Escape, and
            check that focus returns to the button that opened it.
          </p>
        ),
      },
      {
        title: "Motion preferences",
        content: (
          <p>
            Animated components check the device’s reduced-motion preference.
            Keep those checks when changing their timing or design and provide a
            useful static appearance. Make important status changes clear even
            when animation is disabled.
          </p>
        ),
      },
      {
        title: "Labels and visual alternatives",
        content: (
          <p>
            Give icon-only controls a meaningful accessible name. Mark artwork
            decorative when adjacent text already explains it. Preserve status
            announcements and fallbacks. Check contrast after recoloring a
            component and give actions a clear label alongside color or sound.
          </p>
        ),
      },
      {
        title: "Test in context",
        content: (
          <p>
            Check keyboard navigation, a screen reader, increased text size,
            reduced motion, and a narrow touch screen in your own product. If
            you find a barrier in a Shipbits example,{" "}
            <a href={`${site.issues}/new`}>report the component and steps</a>.
          </p>
        ),
      },
    ],
  },
  {
    slug: "skill",
    title: "Agent skill",
    description:
      "Install design skills for your coding agent and check how it applies them to a real task.",
    sections: [
      {
        title: "Install all three skills",
        content: (
          <>
            <p>
              Better Interface covers layout and hierarchy. Better Animations
              covers timing and movement. Better Interactions covers input,
              feedback, and recovery. Run this command in a terminal with
              Node.js and npm to use all three across projects.
            </p>
            {codeExample(
              "skill install command",
              skillInstallCommand("github", "global")
            )}
            <p>
              For one project, remove <code>-g</code> and run the command from
              its root. To target Codex and Claude Code together, append{" "}
              <code>-a codex -a claude-code</code>. For other agents, choose
              yours when prompted.
            </p>
          </>
        ),
      },
      {
        title: "Install one skill or use a ZIP",
        content: (
          <>
            <p>
              Open a folder on <Link href="/skill">Skills</Link> to copy a
              command for just that skill. For example, install Better
              Animations in the current project.
            </p>
            {codeExample(
              "single skill command",
              skillInstallCommand("github", "project", "better-animations")
            )}
            <p>
              To use a download, extract the ZIP into <code>./skills</code>.
              Check for{" "}
              <code className="wrap-anywhere">
                skills/better-animations/SKILL.md
              </code>{" "}
              alongside its <code>agents</code> and <code>references</code>{" "}
              folders. Choose <strong>Local folder</strong> on the Skills page
              and run the matching command from the directory containing{" "}
              <code>skills</code>.
            </p>
          </>
        ),
      },
      {
        title: "Verify and try it",
        content: (
          <>
            <p>
              Run <code>npx skills list -g</code> for your account or{" "}
              <code>npx skills list</code> for your project. Check the skill
              names and target agents, then open a fresh session in the project.
              Select <code>$better-animations</code> in{" "}
              <a href="https://developers.openai.com/codex/skills/">Codex</a> or
              type <code>/better-animations</code> in{" "}
              <a href="https://code.claude.com/docs/en/skills">Claude Code</a>.
              In other agents, use the skill picker or name the skill in your
              request.
            </p>
            <blockquote className="border-l-2 border-[#464646] pl-4 text-[#ededed]">
              Improve this accordion so a second click reverses the animation
              from its current position. Test rapid clicks and reduced motion.
            </blockquote>
            <p>
              Try reversing the panel halfway through opening. It should change
              direction without jumping. With reduced motion enabled, it should
              go straight to the requested state.
            </p>
          </>
        ),
      },
      {
        title: "Add a component to the request",
        content: (
          <p>
            Open <Link href="/library/wallet">Wallet</Link> and choose{" "}
            <strong>Copy prompt</strong>. Paste it into your agent, name the
            destination page, and ask it to verify that pressing Space on “Open
            wallet” reveals the cards. You can also{" "}
            <Link href="/docs/installation">
              install the component manually
            </Link>
            .
          </p>
        ),
      },
      {
        title: "Update or remove a skill",
        content: (
          <>
            <p>
              Check for changes with <code>npx skills check</code>. For a GitHub
              installation, update one skill in your project with{" "}
              <code>npx skills update better-animations -p</code> or replace{" "}
              <code>-p</code> with <code>-g</code> for your account. For ZIP
              installs, download the new files and repeat the local
              installation.
            </p>
            <p>
              To remove just that skill, run{" "}
              <code>npx skills remove better-animations</code> in the project or{" "}
              <code>npx skills remove -g better-animations</code> for your
              account. Review the selected agents before confirming. See the{" "}
              <a href="https://github.com/vercel-labs/skills/blob/main/docs/commands.md">
                skills CLI guide
              </a>{" "}
              for more options.
            </p>
          </>
        ),
      },
    ],
  },
] as const satisfies readonly InformationPage[]

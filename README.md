<p align="center">
  <a href="https://shipbits.dev">
    <img src="public/og-image-shipbits.png" alt="Shipbits — a collection of crafted interfaces" width="1200" />
  </a>
</p>

<h1 align="center">Shipbits</h1>
<p align="center">Open-source React components, animated icons, and design skills for coding agents.</p>
<p align="center">
  <a href="https://shipbits.dev">Website</a> ·
  <a href="https://github.com/cadornajansen/shipbits">Source</a> ·
  <a href="https://github.com/cadornajansen/shipbits/issues">Issues</a> ·
  <a href="LICENSE">MIT license</a>
</p>

## Install the design skills

Use [Better Interface](skills/better-interface/SKILL.md) for layout and hierarchy, [Better Animations](skills/better-animations/SKILL.md) for motion, and [Better Interactions](skills/better-interactions/SKILL.md) for feedback and recovery.

Install all three for your user account and list them.

```bash
npx skills add cadornajansen/shipbits --skill "better-*" -g
npx skills list -g
```

For one project, run both commands from its root without `-g`. To install one skill, replace `"better-*"` with its exact name, such as `better-animations`. To target Codex and Claude Code together, append `-a codex -a claude-code` to the install command.

The [Skills page](https://shipbits.dev/skill) includes ZIP downloads and example requests. The [agent guide](https://shipbits.dev/docs/skill) covers local installation, invocation, updates, and removal.

## Install a component or icon

Browse the [Library](https://shipbits.dev/library) and [Mono icons](https://shipbits.dev/icons). Choose **Copy install command** on the item you want. In a React 19 project with TypeScript, Tailwind CSS 4, and shadcn configured, run the command from the project root.

For example, these commands add [Wallet](https://shipbits.dev/library/wallet) and the animated Home icon.

```bash
npx shadcn@latest add https://shipbits.dev/r/wallet.json
npx shadcn@latest add https://shipbits.dev/r/mono-icon-home.json
```

See the [installation guide](https://shipbits.dev/docs/installation) for import examples and the full Mono collection. [Standalone SVGs](public/icons/mono) work without React. Archived items keep their existing [download URLs](public/r).

## Run locally

Use **Node.js 24+** and **pnpm 11.15.0**. CI uses Node.js 24.18.0.

```bash
npm install --global pnpm@11.15.0
git clone https://github.com/cadornajansen/shipbits.git
cd shipbits
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000). Environment variables are optional for local development. [`.env.example`](.env.example) documents public site settings and search-verification tokens.

## Verify changes

```bash
pnpm verify:release
```

`pnpm verify:release` runs the release checks used in CI, including the build, lint, type checks, tests and installation checks. After editing registry source, run `pnpm registry:build` and review the generated files in `public/r/` alongside the source changes.

## Production build

```bash
pnpm install --frozen-lockfile
pnpm build
pnpm start
```

Use a host that supports a Node.js Next.js application. The start command serves the production build on port 3000 by default. The host can set `PORT`. Enable HTTPS for clipboard access.

[Launch notes](docs/launch.md) cover assets, metadata, environment variables, and production checks. Vercel Analytics and Speed Insights mount only when `VERCEL_ENV=production`. The coffee button opens GitHub until a dedicated URL is configured.

## Project structure

Start in [the registry source](registry) to change a building block. The [codebase map](docs/codebase-map.md) shows where components, effects, icons, and their website previews live. The [catalog guide](docs/catalog.md) explains how to build and verify an installable item.

Use inline Tailwind utilities for UI styling and Motion for animation. Preserve keyboard and touch controls, reduced motion, offscreen cleanup, and static navigation thumbnails. Keep preview canvases focused on the actual interaction, without explanatory filler or playback controls.

## Attribution

Original Shipbits code is [MIT licensed](LICENSE). Keep [third-party notices](THIRD_PARTY_NOTICES.md) with reused portions, including the [Libraries.dev notice](docs/libraries-dev-license.txt) for the adapted interface and runtime. Fonts and dependencies retain their own licenses, including Saans.

## Issues

Report reproducible bugs or component requests through [GitHub Issues](https://github.com/cadornajansen/shipbits/issues). Include the component URL, browser, steps to reproduce, and expected behavior. Private contact: [ship@jansencadorna.com](mailto:ship@jansencadorna.com).

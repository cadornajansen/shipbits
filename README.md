<p align="center">
  <a href="https://shipbits.dev">
    <img src="public/og-image-shipbits.png" alt="Shipbits — a collection of crafted interfaces" width="1200" />
  </a>
</p>

<h1 align="center">Shipbits</h1>
<p align="center">Free React components, animated SVG icons, and material effects.<br />Preview the details. Make them yours. Ship them.</p>
<p align="center">
  <a href="https://shipbits.dev">Website</a> ·
  <a href="https://github.com/cadornajansen/shipbits">Source</a> ·
  <a href="https://github.com/cadornajansen/shipbits/issues">Issues</a> ·
  <a href="LICENSE">MIT license</a>
</p>

## Inside the collection

- **Materials:** glass, liquid metal, holographic foil, titanium, and distressed textures, with browser-based Studio editors.
- **AI artifacts:** the Shipbits agent mascot, thinking orbs, four animated companions, voice interactions, and a complete chat interface.
- **Everyday interfaces:** a precision dial, command palette, activity capsule, and more working interactions.
- **Mono icons:** layered SVGs with optional React animations and framework-independent downloads.

Built with Next.js, React, TypeScript, Tailwind CSS, Motion, and shadcn/Base UI primitives. Demos run without accounts, a database, or AI API keys. AI Chat demonstrates a conversation; connect your own backend for real responses.

## Use a component

Open a component's **Install** tab for its shadcn command and usage example. Run it in a React 19, Tailwind CSS 4 project with shadcn configured. Each registry item includes editable source, its local imports, package dependencies, and the MIT license. For example: `pnpm dlx shadcn@latest add https://shipbits.dev/r/glass.json`. There is no standalone Shipbits npm package.

The registry items are generated from the catalog and [registry.json](registry.json) by [prepare-registry.mjs](scripts/prepare-registry.mjs). [Standalone Mono SVGs](public/icons/mono) work without React. Liquid metal requires WebGL; its preprocessed masks are bundled in the registry source. Studio exports settings for source components, not a hosted service.

## Run locally

Use **Node.js 24+** and **pnpm 11.15.0**. CI uses Node.js 24.18.0.

```bash
npm install --global pnpm@11.15.0
git clone https://github.com/cadornajansen/shipbits.git
cd shipbits
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000). Environment variables are optional for local development; [`.env.example`](.env.example) documents public site settings and search-verification tokens.

## Verify changes

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

`pnpm test` discovers every `*.test.ts` under `components/` and `lib/` and runs them with Node's test runner. `pnpm test:chat` runs only the chat state tests. The GitHub Actions workflow runs the complete checks on pull requests and pushes to the main branches.

`pnpm build` rebuilds the shadcn registry in `public/r/` before producing the Next.js production build. Development dependencies are required during the build, including the shadcn CLI and Tailwind compiler.

## Production build

```bash
pnpm install --frozen-lockfile
pnpm build
pnpm start
```

Use a host that supports a Node.js Next.js application. The start command serves the production build on port 3000 by default; the host can set `PORT`. Configure HTTPS on the host so microphone and clipboard features can work. Do not use `pnpm dev` as the production server.

[Branding, SEO, and measurement setup](docs/launch.md) covers asset exports, metadata, environment variables, and later Vercel dashboard activation. [Launch QA](docs/launch-qa.md) records verification and measured performance.

The repository is prepared for `https://shipbits.dev`. This preparation does **not** deploy the website, configure DNS, or activate Vercel products. Analytics and Speed Insights only mount when Vercel sets `VERCEL_ENV=production`; local development and preview deployments do not collect. Donation links stay hidden until their URL is configured.

## Project structure

- `app/`: routes, metadata, and shared theme tokens.
- `components/ui/`: reusable component source and shadcn/Base UI primitives.
- `components/collection-examples/`: interactive demonstrations.
- `lib/catalog.ts`: published catalog, navigation order, and install instructions.
- `lib/`: animation geometry, state logic, and colocated tests.
- `public/icons/mono/`: static, standalone SVG downloads.
- `registry.json`, `scripts/prepare-registry.mjs`, and `public/r/`: AI Chat registry source, generated collection items, and downloadable output.

Use inline Tailwind utilities for UI styling and Motion for animation. Preserve keyboard and touch controls, reduced motion, offscreen cleanup, and static navigation thumbnails. Keep preview canvases focused on the actual interaction, without explanatory filler or playback controls.

See [the catalog guide](docs/catalog.md) before adding a component. Keep incomplete work out of the public catalog. Verify the source-copy instructions as well as the demo.

## Attribution

Original Shipbits code is [MIT licensed](LICENSE), allowing commercial use and redistribution with the required notice. The interface adapts [Libraries.dev](https://github.com/Jakubantalik/Libraries.dev) by Jakub Antalik under MIT. Original animation geometry uses separately credited rendering engines.

Keep [third-party notices](THIRD_PARTY_NOTICES.md) with reused portions. Fonts and dependencies retain their own licenses; the included Saans font is not relicensed by Shipbits' MIT license.

## Issues

Report reproducible bugs or component requests through [GitHub Issues](https://github.com/cadornajansen/shipbits/issues). Include the component URL, browser, steps to reproduce, and expected behavior. Private contact: [ship@jansencadorna.com](mailto:ship@jansencadorna.com).

# Launch preparation QA

## Checkpoint 1: branding and metadata

Production build and typecheck passed. Five metadata tests passed. The supplied OG image is byte-for-byte unchanged. ICO frames are 16/32/48px, Apple icon 180px, manifest icons 192/512px. Home and Thinking orbs emit distinct titles and canonical URLs; Studio query variants collapse to the editor URL; Account remains noindex.

Data flow: page/catalog content → lib/seo.ts → Next.js head metadata and server-rendered JSON-LD.

Focused test: `node --experimental-strip-types --test lib/seo.test.ts`.

Files created or modified:

- `.env.example`
- `app/[slug]/page.tsx`
- `app/apple-icon.png`
- `app/components/[id]/page.tsx`
- `app/components/ai-chat/page.tsx`
- `app/components/glass-folder/page.tsx`
- `app/components/thinking-orbs/page.tsx`
- `app/distressed/page.tsx`
- `app/favicon.ico`
- `app/foil/page.tsx`
- `app/glass/page.tsx`
- `app/how-to-use/page.tsx`
- `app/icons/mono-icons/page.tsx`
- `app/layout.tsx`
- `app/manifest.ts`
- `app/metal/page.tsx`
- `app/page.tsx`
- `app/robots.ts`
- `app/studio/[id]/page.tsx`
- `app/studio/page.tsx`
- `app/titanium/page.tsx`
- `components/component-page.tsx`
- `components/site-brand.tsx`
- `components/structured-data.tsx`
- `lib/seo.test.ts`
- `lib/seo.ts`
- `public/brand/icon-192.png`
- `public/brand/icon-512.png`
- `public/brand/mark-dark.svg`
- `public/brand/mark-light-512.png`
- `public/brand/mark-light.svg`
- `public/brand/wordmark-dark.svg`
- `public/brand/wordmark-light.svg`
- `public/og-image-shipbits.png`
- `docs/launch-qa.md` — this report.

No files deleted.

## Checkpoint 2: loading and production measurement

The browser checks passed: all four featured hover demonstrations still work; Studio retains its controls; Preview/Install supports keyboard navigation; tested phone routes have no horizontal overflow; repeated navigation and reloads produced no hydration or runtime errors. Local browsing sent no Analytics or Speed Insights requests. All 41 sitemap destinations returned 200, and an unknown URL returned 404 with noindex.

Execution flow: the server renders navigation and page content → nearby featured cards load their live runtime → a component or Studio route loads its selected example/editor. Navigation thumbnails stay static. Collection examples are split by the existing activity, agent/media, overlays, and precision modules, not into 15 new files.

Measurement flow: the server checks `VERCEL_ENV` → only `production` mounts the client integrations → each `beforeSend` strips the query and fragment → Vercel receives standard page/performance events. Dashboard activation and deployment remain deferred.

Focused test: open the homepage locally, hover Precision dial, Command palette, AI agents, and Thinking orbs, then inspect Network for `insights` requests. The previews should respond, with no local measurement requests. Automated results are in [browser-results.json](qa/launch/browser-results.json).

Files created or modified in this checkpoint (including files touched in checkpoint 1):

- `package.json` — the two requested Vercel integrations.
- `pnpm-lock.yaml` — resolved versions.
- `lib/measurement.ts` — production gate and shared URL redaction.
- `lib/measurement.test.ts` — gating, redaction, and event immutability.
- `components/site-measurement.tsx` — Next.js Analytics and Speed Insights integrations.
- `app/layout.tsx` — server-side measurement gate, projected header links, and non-preloaded code font.
- `lib/information-pages.tsx` — accurate production measurement disclosure in Privacy.
- `components/catalog-icon.tsx` — static navigation icons.
- `components/collection-glyph.tsx` — small glyph map separated from live artwork.
- `components/collection-artwork.tsx` — reuses the separated glyph map.
- `components/collection-sidebar.tsx` — server-side projection of navigation data.
- `components/collection-sidebar-client.tsx` — interactive navigation without installation/example data.
- `components/site-header.tsx` — accepts component paths without importing the catalog on the client.
- `components/effect-icon.tsx` — static material thumbnails without WebGL.
- `components/thinking-orb-thumbnail.tsx` — static orb thumbnail without geometry evaluation.
- `components/hero-tiles.tsx` — receives only the five hero entries.
- `components/hero-text-reveal.tsx` — same staggered entrance starts from server-rendered Tailwind markup.
- `app/page.tsx` — projects hero data and defers featured runtimes.
- `components/deferred-featured-preview.tsx` — stable resting artwork until the card approaches the viewport.
- `components/featured-interaction-preview.tsx` — preserves an already-hovered/focused card when its runtime mounts.
- `components/component-artwork.tsx` — lazy live artwork imports.
- `components/component-showcase.tsx` — lazy component example families.
- `components/collection-examples/index.tsx` — splits the existing example groups.
- `components/studio-editor.tsx` — lazy selected editor.
- `app/studio/[id]/page.tsx` — renders the editor dispatcher.
- `components/ui/liquid-metal.tsx` — loads preprocessed fixed shape masks instead of repeating the CPU solver.
- `lib/catalog.ts` — includes those required texture assets in Liquid metal's source-copy instructions.
- `lib/vendor/ui-generation.js` — caches SVG path positions while retaining the dotted entrance geometry.
- `components/site-footer.tsx` — improves text contrast flagged by Lighthouse.
- `THIRD_PARTY_NOTICES.md` — credits the Paper Shaders texture processing.
- `public/previews/glass-icon.webp` — resting navigation artwork.
- `public/previews/metal-icon.webp` — resting navigation artwork.
- `public/previews/distressed-icon.webp` — resting navigation artwork.
- `public/previews/foil-icon.webp` — resting navigation artwork.
- `public/previews/titanium-icon.webp` — resting navigation artwork.
- `public/previews/thinking-orbs-icon.svg` — static dotted orb navigation artwork.
- `public/previews/glass.webp` — featured resting artwork.
- `public/previews/metal.webp` — featured resting artwork.
- `public/previews/thinking-orbs.webp` — featured resting artwork.
- `public/previews/agent-companions.webp` — featured resting artwork.
- `public/previews/mono-icons.webp` — featured resting artwork.
- `public/previews/precision-dial.webp` — featured resting artwork.
- `public/previews/command-palette.webp` — featured resting artwork.
- `public/textures/liquid-metal/triangle.png` — preprocessed existing triangle geometry.
- `public/textures/liquid-metal/square.png` — preprocessed existing square geometry.
- `public/textures/liquid-metal/apple.png` — preprocessed existing Apple geometry.
- `public/textures/liquid-metal/github.png` — preprocessed existing GitHub geometry.
- `docs/launch-qa.md` — verification and file inventory.

No application files were deleted, no custom stylesheet was added, and no component API or public URL changed.

## Checkpoint 3: README and launch verification

The README now starts with the supplied social image centered in GitHub-compatible HTML. It documents the actual component distribution, local setup, contribution path, attribution, and the later deployment and Vercel dashboard work. [Branding, SEO, and measurement](launch.md) explains each asset, environment variable, and data flow. [Catalog guidance](catalog.md) reflects the current lazy editor mapping and placeholder routing.

Execution flow: a contributor uses the README to run or test the repository → `lib/seo.ts` produces each page's complete metadata → Next.js renders canonical and sharing tags → the production-only measurement component redacts reported URLs. The image in the README and the social metadata are the same unchanged PNG.

Focused test: run `pnpm lint`, `pnpm typecheck`, `pnpm test`, and `pnpm build`, then load `/` and `/components/thinking-orbs`; inspect both page sources for their distinct titles/canonicals and the common `/og-image-shipbits.png` sharing image.

Files created or modified in this checkpoint:

- `README.md` — centered supplied image, product introduction, source-copy/install routes, setup, checks, contribution, attribution, launch boundaries.
- `docs/launch.md` — branding assets, SEO/indexing, environment variables, Vercel activation, performance architecture.
- `docs/catalog.md` — current static glyph map, lazy Studio editor mapping, and planned-page behavior.
- `docs/launch-qa.md` — three checkpoint records, complete changed-file inventory, and results.
- `docs/qa/launch/browser-results.json` — route metadata, sitemap, interaction, mobile, and hydration checks.
- `docs/qa/launch/performance-and-assets.json` — three paired Lighthouse runs per page, bundle totals, selected-module checks, dimensions, and OG hashes.
- `docs/qa/launch/home-desktop.png` — desktop hero during its construction entrance.
- `docs/qa/launch/home-resting-desktop.png` — finished desktop hero and first featured row.
- `docs/qa/launch/home-mobile.png` — mobile hero during its entrance.
- `docs/qa/launch/home-resting-mobile.png` — finished mobile hero.
- `docs/qa/launch/featured-desktop.png` — featured cards after interaction.
- `docs/qa/launch/orbs-desktop.png` — Thinking orbs preview.
- `docs/qa/launch/orbs-mobile.png` — phone Thinking orbs preview.
- `docs/qa/launch/orbs-install-desktop.png` — installation panel.
- `docs/qa/launch/studio-desktop.png` — configured orb editor.
- `docs/qa/launch/studio-mobile.png` — phone editor.
- `docs/qa/launch/contact-desktop.png` — desktop information page.
- `docs/qa/launch/contact-mobile.png` — phone information page.

No files were deleted.

### Before/after mobile measurements

Lighthouse 13.6.0, headless Chrome 156 on Windows, 412 × 823 emulated screen, simulated 4× CPU slowdown and mobile network. Each value is the median of three production-build runs on localhost. The complete per-run data and settings are in [performance-and-assets.json](qa/launch/performance-and-assets.json). These runs happened on different dates, so host load may have varied even though Lighthouse settings matched. They are laboratory results, not Vercel real-user measurements.

| Page / metric | Before | After |
| --- | ---: | ---: |
| Home performance | 65 | 57 |
| Home LCP | 1,221 ms | 3,947 ms |
| Home total blocking time | 14,360 ms | 6,574 ms |
| Home JavaScript transfer | 594 KB | 362 KB |
| Contact performance | 70 | 100 |
| Contact LCP | 1,222 ms | 1,061 ms |
| Contact total blocking time | 4,982 ms | 83 ms |
| Contact JavaScript transfer | 532 KB | 270 KB |
| CLS | 0 | 0 |

Both pages scored 100 for SEO and Best Practices in these runs. Contact accessibility rose from 96 to 100; home remained at 96 because the blue hero button's white text misses 4.5:1 contrast by about 0.1. The home performance target of 90 was **not met**. Lighthouse identified the same hero subtitle as LCP before and after; its reported render time regressed. The hero still initializes live shader and SVG construction effects on first view. Home's reduced script transfer and blocking time therefore coexist with a slower reported LCP. The all-chunk build total rose from 2.92 MB to 3.42 MB because there are more split chunks; the route-level transfer numbers above show what a visitor actually fetched.

### Route, metadata, asset, and interaction checks

- `/contact` loaded none of the selected example/editor modules; `/components/precision-dial` loaded `PrecisionDialExample` alone; `/studio/metal` loaded `MetalLab` alone. These checks inspect loaded JavaScript chunks, not just the source imports.
- The homepage and Thinking orbs produced distinct titles, descriptions, canonical URLs, matching Open Graph/Twitter titles, and the same 1200 × 630 sharing image. A Studio editor URL with settings canonicalized to its pathname. Planned Account was noindex.
- All 41 sitemap URLs returned 200; unfinished Account was excluded; a missing path returned HTTP 404 with noindex. No local Analytics/Speed Insights requests or hydration/runtime errors were observed.
- Favicon frames are 16/32/48px; Apple icon is 180px; manifest icons are 192/512px. The public OG image SHA-256 matches the supplied file exactly: `5728e01ac76e3762570fc5caca45fac5787438b0f241c48454cc0e2883cab821`.
- Featured-card hover demonstrations, Thinking orbs Preview/Install tabs and keyboard navigation, selected Studio settings, Metal shape changes, reduced motion, and four 390px routes passed the browser checks. The completed hero and page screens are linked above and saved in [docs/qa/launch](qa/launch).
- `pnpm lint`, `pnpm typecheck`, `pnpm test` (382 passed), and `pnpm build` passed. Real-user Speed Insights and production Analytics collection can be checked only after deployment and dashboard activation.

# Branding, SEO, and measurement

This repository is prepared for `https://shipbits.dev`. Deployment, DNS, Search Console registration, and Vercel dashboard activation are separate steps and have not been performed by this change.

## Brand assets

The three-stripe Shipbits mark is preserved. `components/site-brand.tsx` renders the same shared mark and wordmark in the header and footer.

| Asset | Location | Use |
| --- | --- | --- |
| White mark / outlined wordmark | `public/brand/mark-light.svg`, `wordmark-light.svg` | Dark backgrounds |
| Dark mark / outlined wordmark | `public/brand/mark-dark.svg`, `wordmark-dark.svg` | Light backgrounds |
| White transparent mark | `public/brand/mark-light-512.png` | Raster branding |
| Multi-size favicon | `app/favicon.ico` | 16, 32, and 48px browser icons |
| SVG favicon | `app/icon.svg` | Resolution-independent browser icon |
| Apple touch icon | `app/apple-icon.png` | 180px |
| Application icons | `public/brand/icon-192.png`, `icon-512.png` | Web manifest |
| Social preview | `public/og-image-shipbits.png` | Original, unchanged 1200 × 630 PNG |

`app/manifest.ts` uses dark colors and `display: browser`. It does not install a service worker or change normal navigation. Wordmark SVGs contain paths, so they do not require a font download. The README uses the same social image as page sharing metadata.

## Metadata and indexing

Every public route uses `pageMetadata` or `componentMetadata` from `lib/seo.ts`. These functions return the page title, description, canonical URL, Open Graph fields, and Twitter large-image fields together. Next.js merges nested metadata shallowly; returning the complete sharing object prevents a child page from accidentally inheriting the homepage's title.

Studio query parameters select controls, but canonical URLs always point to the editor pathname. Unknown routes return 404. Unfinished destinations are `noindex` and absent from the sitemap. Vercel preview/development builds receive `noindex` metadata and a disallow-all robots response. Production uses the canonical domain; a Vercel preview URL is never a canonical URL.

The homepage emits factual `WebSite` JSON-LD naming Jansen Cadorna as creator. Component pages emit `SoftwareSourceCode` with their actual source repository and MIT license link. No ratings, install counts, or search actions are fabricated. This follows [Google's site-name guidance](https://developers.google.com/search/docs/appearance/site-names); structured data does not guarantee search presentation or ranking.

After deployment, inspect `/robots.txt`, `/sitemap.xml`, and page source. Submit the sitemap in Google Search Console and Bing Webmaster Tools after verifying ownership. Verification tokens are optional; do not invent values.

## Environment variables

| Variable | Default / purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://shipbits.dev`; canonical HTTPS origin, without a path |
| `NEXT_PUBLIC_CONTACT_EMAIL` | `ship@jansencadorna.com` |
| `NEXT_PUBLIC_COFFEE_URL` | Empty; donation controls remain hidden |
| `GOOGLE_SITE_VERIFICATION` | Optional Google ownership token |
| `BING_SITE_VERIFICATION` | Optional Bing ownership token |
| `VERCEL_ENV` | Set by Vercel, not locally; measurement mounts only for `production` |

Metadata and public settings are embedded during the build. Rebuild after changing them. No analytics API key, database, or AI key is required.

## Vercel measurement: activate later

The server layout conditionally mounts the small `SiteMeasurement` client component. It uses `@vercel/analytics/next` and `@vercel/speed-insights/next`. Both `beforeSend` hooks remove query strings and fragments from the event URL. Only standard page views and performance metrics are collected; no custom events send editor settings, messages, uploads, or contact input.

Local development, local production builds without `VERCEL_ENV`, and preview deployments do not mount either integration. The Privacy page describes production collection, Vercel's temporary request hash, and hosting logs without claiming to know the host's retention configuration.

When you are ready:

1. Connect this repository to the intended Vercel project and deploy it with the production domain.
2. Open that project's **Analytics** tab and enable Web Analytics, following the [current quickstart](https://vercel.com/docs/analytics/quickstart).
3. Open **Speed Insights** and enable it, following its [quickstart](https://vercel.com/docs/speed-insights/quickstart). Redeploy if prompted.
4. Visit the production site and confirm collection in the browser network panel and both dashboards. Verify that an editor URL with query settings reports only its pathname.

Real-user measurements need a deployed production site and traffic. Local Lighthouse results are laboratory measurements, not Speed Insights data. See Vercel's [Analytics privacy policy](https://vercel.com/docs/analytics/privacy-policy) and [Speed Insights privacy policy](https://vercel.com/docs/speed-insights/privacy-policy).

## Performance architecture

- Server-rendered navigation receives only link metadata. Static thumbnails do not import live particle or WebGL renderers.
- Component examples and Studio editors use separate dynamic imports; selecting one no longer imports all examples/editors eagerly.
- Featured homepage cards retain a resting image and fixed dimensions while their runtime loads near the viewport. Hover/focus behavior continues after loading.
- Saans and Inter remain preloaded. Roboto Mono stays available but loads only when used by code content.
- The hero's existing text entrance uses Tailwind animation utilities, so server-rendered text does not wait for hydration. The dotted construction overlay caches its SVG path positions instead of forcing geometry reads every frame.
- The fixed Liquid metal masks in `public/textures/liquid-metal/` were preprocessed with Paper Shaders 0.0.81 from the existing 512px shape geometry. The GPU animation remains live, but visitors no longer repeat the CPU texture solver. Copy these four assets when using the component source.

The before/after measurements, limitations, screenshots, and changed-file inventory are in [launch QA](launch-qa.md).

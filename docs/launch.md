# Branding, SEO, and measurement

The production origin is [shipbits.dev](https://shipbits.dev). Run `pnpm verify:release` on the release commit. After deployment, check the public domain and the [GitHub repository](https://github.com/cadornajansen/shipbits) separately.

## Installation checks

1. Run `npx shipbits skills` in an isolated test account. Confirm Better Interface, Better Animations, and Better Interactions appear in `npx skills list -g`. Follow the [agent guide](https://shipbits.dev/docs/skill) to try each skill.
2. Download the combined ZIP and the three individual ZIPs from [Skills](https://shipbits.dev/skill). Confirm each archive opens and includes the expected skill folders.
3. Check the commands copied from [Wallet](https://shipbits.dev/library/wallet) and [Icons](https://shipbits.dev/icons). Test `npx shipbits add wallet icon/home` and `npx shipbits add icons` in clean shadcn projects. Compare live JSON with the release files and include archived downloads in the check.

## Brand assets

`components/site/site-brand.tsx` renders the shared three-stripe mark and wordmark in the header and footer.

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

Canonical URLs use the production domain and omit query parameters. Unknown routes return 404. Unfinished destinations are `noindex` and absent from the sitemap. Vercel preview and development builds receive `noindex` metadata and a disallow-all robots response.

The homepage emits factual `WebSite` JSON-LD naming Jansen Cadorna as creator. Component pages emit `SoftwareSourceCode` with their actual source repository and MIT license link. No ratings, install counts, or search actions are fabricated. This follows [Google's site-name guidance](https://developers.google.com/search/docs/appearance/site-names); structured data does not guarantee search presentation or ranking.

After deployment, inspect `/robots.txt`, `/sitemap.xml`, and page source. Submit the sitemap in Google Search Console and Bing Webmaster Tools after verifying ownership. Verification tokens are optional; do not invent values.

## Environment variables

| Variable | Default / purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://shipbits.dev` (canonical HTTPS origin without a path) |
| `NEXT_PUBLIC_CONTACT_EMAIL` | `ship@jansencadorna.com` |
| `NEXT_PUBLIC_COFFEE_URL` | Optional override for the header and Support page. Both default to [GitHub Sponsors](https://github.com/sponsors/cadornajansen). |
| `GOOGLE_SITE_VERIFICATION` | Optional Google ownership token |
| `BING_SITE_VERIFICATION` | Optional Bing ownership token |
| `VERCEL_ENV` | Vercel supplies this value. Measurement mounts only for `production` |

Metadata and public settings are embedded during the build. Rebuild after changing them. No analytics API key, database, or AI key is required.

## Vercel measurement

The production layout mounts Vercel Analytics and Speed Insights. Both hooks remove query strings and fragments from the event URL. The optional Shipbits tracker records catalog usage only when a production writer connection is configured.

Local development, local production builds without `VERCEL_ENV`, and preview deployments do not mount either integration. The Privacy page describes production collection, Vercel's temporary request hash, and hosting logs without claiming to know the host's retention configuration.

To configure Vercel measurement for your own deployment, follow these steps.

1. Connect this repository to the intended Vercel project and deploy it with the production domain.
2. Open that project's **Analytics** tab and enable Web Analytics, following the [current quickstart](https://vercel.com/docs/analytics/quickstart).
3. Open **Speed Insights** and enable it, following its [quickstart](https://vercel.com/docs/speed-insights/quickstart). Redeploy if prompted.
4. Visit the production site and confirm collection in the browser network panel and both dashboards. Verify that a page with query settings reports only its pathname.

Real-user measurements need a deployed production site and traffic. Local Lighthouse results are laboratory measurements, not Speed Insights data. See Vercel's [Analytics privacy policy](https://vercel.com/docs/analytics/privacy-policy) and [Speed Insights privacy policy](https://vercel.com/docs/speed-insights/privacy-policy).

## Performance architecture

- Check that the homepage bookshelf shows its blueprint before the interactive covers appear.
- Test the featured rows and Library previews with reduced motion enabled and while scrolling items out of view.
- Saans and Inter remain preloaded. Roboto Mono stays available but loads only when used by code content.

The [earlier launch QA](launch-qa.md) records historical measurements and screenshots. Repeat the checks for the current release.

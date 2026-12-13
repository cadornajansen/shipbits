# Publishing a Shipbits item

The [catalog](../registry/catalog) holds item names, descriptions, routes, and installation details. The [Library](../app/library) and [Icons](../app/icons) showcase active items. The registry also serves archived downloads.

1. Put the implementation under `registry/components/`, `registry/effects/`, or `registry/icons/`. Keep helpers and tests with the item they support. Use the actual implementation in website previews.
2. Add the item to the catalog with a stable ID, a description, its source files, and a runnable usage example. The example uses the import path after installation. Keep the same ID and install paths when moving an existing item.
3. Add a preview and controls at `/library/<id>`. Check that the **Code** tab and install command use the correct registry item. For example, `/library/wallet` installs `wallet`. Keep Library presentation in `components/catalog/` and standalone editors in `components/studio/`.
4. Run `pnpm registry:build`, review the output and include it in your changes. Run `pnpm verify:release`. Check the preview, keyboard and touch interaction, reduced motion, and copy actions. Test unpublished registry JSON using your local server URL with shadcn in a separate React project. After deployment, test the copied Shipbits command in a clean project.

Each [Mono icon](../registry/icons/mono) installs with `npx shipbits add icon/<name>` from `/r/mono-icon-<name>.json`. The whole set installs with `npx shipbits add icons` from `/r/mono-icons.json`. Test both paths when changing shared artwork or animation helpers.

## Archived sections

Thinking Orbs and Studio temporarily redirect to `/library`. Keep the [component source](../registry/components/thinking-orbs/) and [registry download](../public/r/thinking-orbs.json) available.

The Graphite collection and all 103 card pages temporarily redirect to `/library`. The collection and individual cards remain installable through the registry. Keep the Graphite artwork and JSON downloads available while the pages are archived.

Effects is archived. [Icons](../app/icons) is active at `/icons`, and the previous `/icons/mono-icons` URL redirects there. Keep `/icons/mono/*.svg` and `/r/*.json` accessible when changing navigation.

## Registry files

- [`registry.json`](../registry.json) is the authored shadcn manifest.
- [`scripts/`](../scripts) prepares the manifest and packages individual Graphite and Mono items from the collection source.
- [`public/r/`](../public/r) contains generated items and their index. It also holds 20 older downloads saved for existing installation commands. Keep those JSON files available at their original URLs even though they are absent from the active catalog.
- [`public/icons/mono/`](../public/icons/mono) contains standalone SVGs. Keep the shapes and masks editable so people can use the files without React.

## Planned destinations

Product and account placeholders live in [`lib/planned-pages.ts`](../lib/planned-pages.ts). The root slug route renders known information pages and planned destinations. It excludes placeholders from search indexing and returns 404 for unknown slugs. When a real page is ready, give it an explicit route and remove the matching placeholder.

## Styling and attribution

Use inline Tailwind utilities for styling and `app/globals.css` for shared tokens and keyframes. Keep preview canvases focused on the interaction, and preserve reduced-motion and offscreen handling. The public shell adapts Libraries.dev. Keep applicable license notices with reused code. [Third-party notices](../THIRD_PARTY_NOTICES.md)

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Styling preferences

- Use inline Tailwind utilities in component markup for all UI styling.
- Do not create standalone CSS/SCSS files or custom component CSS classes.
- Use `app/globals.css` only for necessary shared tokens, keyframes, and framework directives.
- Motion (`motion/react`) may be used for transitions; respect reduced motion.
- Always build interactive UI with shadcn/ui. Check `components/ui` and `components.json` before writing JSX. If a primitive is missing, add the matching shadcn component using the project's Base UI preset. Extend it with Tailwind variants for custom visuals.
- Use `Select` for value choices, `DropdownMenu` for actions, `Slider` for ranges, `RadioGroup` for swatches, and `Button` for actions. Never hide a native control under a styled wrapper or ship an OS dropdown. This applies to new components, preview controls, and registry examples.
- Before finishing, run `pnpm lint` and check dropdown spacing, keyboard focus, Escape, reduced motion and placement inside the Library dialog. Fix new bare control violations at the source. Never add suppressions or increase legacy counts to bypass this rule.
- Do not add visible Pause/Resume controls anywhere in the app. Keep automatic reduced-motion and offscreen handling.
- Keep preview canvases free of explanatory headings and descriptions; functional component content, such as a status pill, belongs in the preview.
- Keep all component previews on the same plain dark gray canvas (#181818). Do not add a Fill selector. Only change the background when the user explicitly requests it. Never infer a canvas color from reference artwork.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

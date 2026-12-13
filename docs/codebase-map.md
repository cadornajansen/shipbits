# Shipbits codebase map

Shipbits keeps installable source in `registry/` and the site that presents it in `app/` and `components/`. Start with the building block you want to change.

```text
shipbits-dev/
├── registry/
│   ├── components/       Library components and archived collections
│   ├── effects/          Glass, Distressed, Titanium, and rendering utilities
│   ├── icons/mono/       Mono artwork, icon definitions, and animation
│   └── catalog/          Item metadata and install definitions
├── skills/               Installable design skills and their references
├── app/                  Routes, downloads, metadata, shared styling, and usage API
├── components/
│   ├── site/             Homepage and site shell
│   ├── catalog/          Library grid, previews, controls, and source viewer
│   ├── skill/            Skill cards, prompts, and installation controls
│   ├── studio/           Editors, controls, and examples
│   └── ui/               Shared shadcn primitives
├── lib/                  Site metadata, page content, usage, and utilities
├── registry.json         Authored manifest for the shadcn build
├── scripts/              Registry builders and test runner
├── public/               Brand assets, previews, static SVGs, and r/
├── docs/                 Contributor guides, notices, and QA records
└── .github/workflows/    CI checks
```

## From source to website and download

The [Library](../app/library) at `/library` lists components. Open `/library/wallet` for **Preview**, **Code**, and the install command. [Icons](../app/icons) offers individual icons and the Mono collection. Thinking Orbs, Studio, Graphite and Effects are [temporarily archived](catalog.md#archived-sections).

The [Skills page](../app/skill) reads the principles in [each skill](../skills) through [design-skills.ts](../lib/design-skills.ts). The [command helper](../lib/skill-install.ts) supplies the website and guide. The [download route](../app/skill/download) packages the files for one skill or the whole set.

`pnpm registry:build` prepares the manifest, runs the shadcn build, and generates individual Graphite and Mono downloads. The CLI and the website's source viewer both read the generated JSON in `public/r/`. A source file can move inside the repository while keeping the same exported name and installation target in a user's project. [Registry build command](../package.json) · [Registry index](../public/r/registry.json)

## Where to start

| Change | Source |
| --- | --- |
| Edit Wallet or its artwork | `registry/components/wallet/` |
| Update a skill, its agent metadata, or principles | `skills/<name>/` |
| Edit a Graphite card or its motion | `registry/components/graphite/` |
| Change Thinking Orbs particle geometry | `registry/components/thinking-orbs/` |
| Change how the glass effect renders | `registry/effects/glass/` |
| Change an editor's controls | `components/studio/` |
| Change a Mono icon's React artwork or animation | `registry/icons/mono/` |
| Edit a standalone SVG download | `public/icons/mono/` |
| Change install metadata | `registry/catalog/` |

Graphite installs as `graphite` and as 103 individual `graphite-<id>` items. Each individual item installs to `@components/graphite/cards/<id>.tsx`. The website catalog controls which items visitors can browse. [Graphite source](../registry/components/graphite) · [Graphite and Mono item builder](../scripts/build-individual-items.mjs)

The folder layout takes cues from shadcn's dedicated registry directory, Magic UI's separation of library items and demos, and Lucide's dedicated icon artwork directory. [shadcn/ui](https://github.com/shadcn-ui/ui/tree/c666d3cf934de461faf5ebfb24717cf06ab3bbd5/apps/v4/registry) · [Magic UI](https://github.com/magicuidesign/magicui/tree/d1a2d1c35cf3d0ff37737e3aa1fbfa2b9f68e383/apps/www/registry) · [Lucide](https://github.com/lucide-icons/lucide/tree/adb653688475c2ca6a695aa27bb405e9c187c4c1)

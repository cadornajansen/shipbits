<p align="center">
  <a href="https://shipbits.dev">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="public/brand/wordmark-light.svg">
      <img src="public/brand/wordmark-dark.svg" width="174" alt="Shipbits">
    </picture>
  </a>
</p>

<p align="center">React components, animated icons, and design skills for coding agents.</p>

<p align="center">
  <a href="https://shipbits.dev/library">Library</a> ·
  <a href="https://shipbits.dev/icons">Icons</a> ·
  <a href="https://shipbits.dev/skill">Skills</a> ·
  <a href="https://shipbits.dev/docs">Docs</a> ·
  <a href="https://github.com/sponsors/cadornajansen">Sponsor</a>
</p>

## Design skills

Install **Better Interface**, **Better Animations**, and **Better Interactions** across your projects.

```sh
npx shipbits skills
```

Use Node.js 22.20 or later and choose your agents when prompted. See the [agent guide](https://shipbits.dev/docs/skill) for Codex, Claude Code, and ZIP setup.

## Components and icons

Try [Wallet](https://shipbits.dev/library/wallet) or the animated Home icon in a [configured shadcn project](https://shipbits.dev/docs/installation).

```sh
npx shadcn@latest add https://shipbits.dev/r/wallet.json
npx shadcn@latest add https://shipbits.dev/r/mono-icon-home.json
```

## Local development

With Node.js 24 and pnpm 11.15.0, run these commands from the repository root.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000). Run `pnpm verify:release` before submitting changes.

[Codebase guide](docs/codebase-map.md) · [Report an issue](https://github.com/cadornajansen/shipbits/issues) · [MIT license](LICENSE) · [Third-party notices](THIRD_PARTY_NOTICES.md)

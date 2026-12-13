# Shipbits

Install [components](https://shipbits.dev/library), [animated icons](https://shipbits.dev/icons), and [design skills](https://shipbits.dev/skill). Requires Node.js 22.20 or later.

## Components and icons

Run these from the root of a [configured shadcn project](https://shipbits.dev/docs/installation).

```sh
npx shipbits add wallet
npx shipbits add icon/home
npx shipbits add icons
```

Use `icon/wallet` for the Wallet icon and `wallet` for the component. Combine items with `npx shipbits add wallet icon/home`. Shipbits passes registry URLs to shadcn, which uses your project's paths and dependencies. Use `--yes` to skip confirmation and `--overwrite` to replace existing files.

## Global skills

Install Better Interface, Better Animations, and Better Interactions for all your projects.

```sh
npx shipbits skills
```

Choose your agents and review the destination before confirming. To install just one skill, append its name.

```sh
npx shipbits skills better-animations
```

The command runs the [skills CLI](https://github.com/vercel-labs/skills) against [Shipbits](https://github.com/cadornajansen/shipbits) with global scope. Check the result with `npx skills list -g`.

---
license: MIT
language: TypeScript
---

## Features
- 150+ components: Typed, accessible React components, from buttons to data tables.
- Themes: Seven ready-made themes; a theme is just CSS custom property overrides.
- No build plugin: Import pre-built CSS and use the components; no PostCSS or Babel setup.
- Style your way: Override with `className` using Tailwind, CSS modules or plain CSS.
- Swizzle: Eject a component's full source into your project when you need to own it.
- Templates and patterns: Table pages, detail layouts, form wizards and navigation.
- Agent-ready CLI: `astryx init` writes the Astryx guide into AGENTS.md or CLAUDE.md, and the CLI serves component docs.

## Strengths
- Eight years of use inside Meta across 13,000+ apps before it was open-sourced.
- Consistent naming and prop conventions, so agents can guess unfamiliar components correctly.
- Not locked to a styling library even though it's built on StyleX.
- Storybook and an online sandbox to try components before installing.

## Watch out for
- Still in beta (0.x); APIs may change.
- Requires React 19 or later.
- Chart components are only on the canary tag so far.
- A full design system is a big dependency for a small marketing site.

## Alternatives
- shadcn/ui: Copy-in components on Radix and Tailwind, popular with agents too.
- Mantine: A mature, batteries-included React component library.
- Radix Primitives or React Aria: Unstyled building blocks if you want to design everything yourself.

## In depth
### Setup

```bash
npm install @astryxdesign/core @astryxdesign/theme-neutral @stylexjs/stylex
npm install -D @astryxdesign/cli
npx @astryxdesign/cli init
```

The full quick-start for Next.js, Vite, Tailwind and CDN is in the `@astryxdesign/core` README.

### Reliable CLI access for agents

```json
"scripts": {
  "astryx": "node node_modules/@astryxdesign/cli/clients/cli/bin/astryx.mjs"
}
```

Then `npm run astryx -- component --list`.

### Good to know
- Try components at astryx.atmeta.com/storybook and astryx.atmeta.com/sandbox first.
- Themes: neutral, butter, chocolate, matcha, stone, gothic and y2k.

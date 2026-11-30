---
license: Apache-2.0
language: TypeScript
---

## Features
- Curated guides: Short, token-efficient guides covering 260+ modern web platform features.
- Search and retrieve: The agent searches for a use case ("animate a dialog backdrop") and pulls in only the guide it needs.
- Legacy scan: `legacy-scan` flags outdated patterns in an existing codebase.
- Compatibility data: Guides include browser support and sensible fallbacks rather than heavy polyfills.
- Broad coverage: UX and animation, CSS layout, performance, forms and UI components, accessibility, and built-in browser AI APIs.
- Evals: Guides are pruned based on evals, so they skip what models already know.

## Strengths
- Stewarded by the Chrome, Edge, Firefox and MDN teams, not a single vendor.
- Fixes a real, common problem: agents writing bloated JavaScript for things CSS and HTML now do natively.
- Pulls guidance on demand instead of stuffing a huge style guide into every prompt.
- You can try it without installing anything.

## Watch out for
- Requires Node.js 22 or later.
- Guidance favours newer APIs; check the support data against the browsers your users actually run.
- It's guidance, not enforcement: the agent can still ignore it.

## Alternatives
- MDN and web.dev: The same knowledge, read by a human.
- Baseline / web-features data: The underlying compatibility data, if you want to build your own checks.
- Your own AGENTS.md rules: Fine for a few house rules, but you have to keep them current yourself.

## In depth
### Install

```bash
npx modern-web-guidance@latest install   # interactive wizard
# or via the skills CLI
npx skills add GoogleChrome/modern-web-guidance
```

### Try it without installing

```bash
npx modern-web-guidance@latest search "animate a dialog modal backdrop"
npx modern-web-guidance@latest retrieve "animate-to-from-top-layer"
npx modern-web-guidance@latest legacy-scan .
```

### Examples of what it steers toward
- Popover API and anchor positioning for tooltips and menus, instead of positioning libraries.
- `<dialog>` with `@starting-style` for entry and exit animations.
- Container queries and subgrid instead of JavaScript resize observers.
- `scheduler.yield()` to break up long tasks and improve INP.

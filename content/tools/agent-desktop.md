---
license: Apache-2.0
language: Rust
---

## Features
- Accessibility snapshots: Returns an app's UI as a JSON tree with a ref for each element the agent can act on.
- Ref actions: Click, type, set values, use menus and read the clipboard by ref.
- Headless by default: Actions go through the accessibility API without moving the pointer or taking focus; `--headed` allows real input.
- Cross-platform: macOS, Windows and Linux, x64 and ARM64.
- Big-app helpers: `--skeleton` and `--root` let an agent map a dense app first, then zoom into one region.
- Built-in guides: `agent-desktop skills get desktop` prints version-matched instructions for the agent.
- CLI and C library: Use it from any agent that can run shell commands, or embed it.

## Strengths
- Much cheaper and more reliable than screenshot-based computer use.
- No model inside: it works with whichever agent and model you already use.
- Clear errors (`STALE_REF`, `AMBIGUOUS_TARGET`) tell the agent exactly when to re-snapshot.
- Same design as agent-browser, so if you know one you know the other.

## Watch out for
- Only as good as the app's accessibility support; custom-drawn UIs and some games expose little.
- On macOS you must grant Accessibility permission.
- Snapshots and clipboard reads can contain private data; keep them out of logs.
- In PowerShell, quote refs (`'@s8f3k2p9:e8'`), because a bare `@token` is the splatting operator.

## Alternatives
- agent-browser: The same approach for web pages.
- Screenshot-based computer use from model vendors: Works on anything visible, but costs more per step.
- AutoHotkey or AppleScript: Deterministic desktop automation you script yourself.

## In depth
### Install and first run

```bash
npm install -g agent-desktop        # or: brew install agent-desktop
agent-desktop status                # platform, permissions, supported surfaces
agent-desktop permissions --guide   # macOS Accessibility grant
```

### The loop

```bash
agent-desktop snapshot --app Finder -i     # interactive elements with refs
agent-desktop click @s8f3k2p9:e8           # act on a ref from that snapshot
agent-desktop snapshot --app Finder -i     # observe again to verify
```

Refs belong to the snapshot that produced them; a bare `@e8` is rejected.

### Give it to your agent

```bash
npx skills add https://github.com/vercel-labs/agent-desktop --skill agent-desktop
```

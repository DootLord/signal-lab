---
license: MIT OR Apache-2.0
language: Rust
---

## Features
- Knows developer clutter: 45 kinds of files, including npm, Yarn, Cargo, Gradle, pip, Go, Homebrew and CocoaPods caches.
- Xcode and IDEs: DerivedData, simulators, archives and old JetBrains versions.
- Local AI models: Finds Hugging Face, Ollama and LM Studio models.
- Danger levels: Each kind is explained and rated, from "Safe to remove" to "Only if you are sure".
- Careful removal: Only what you tick is removed, each item is re-checked just before removal, and it goes to the Trash unless you choose a permanent delete for that item.
- Docker: Shows what Docker is using and the commands to free it, but never runs them itself.

## Strengths
- No network requests at all: no telemetry, no update checks.
- Nothing runs in the background; it only scans when you ask, and only reads names and sizes.
- Signed and notarised releases.
- Open source and dual-licensed, unlike most Mac cleaners.

## Watch out for
- Very new: version 0.2.0 is described as a release for testers, so far tested mostly on fake file trees.
- macOS only (13 or later).
- It asks for Full Disk Access; without it, some folders are hidden.
- Danger levels are the author's judgement. Deleting a cache is safe, but rebuilding it can take a long time.

## Alternatives
- `du -sh` and `ncdu`: Manual, but you see exactly what's there.
- DevCleaner for Xcode: Just the Xcode side.
- `npx npkill`: Finds and deletes `node_modules` folders.

## In depth
### Install

```bash
brew install --cask alexsergey/tap/fresher
```

### Build from source

```bash
git clone https://github.com/AlexSergey/fresher.git
cd fresher
npm install
npm run build   # needs Rust and Node.js 24
# app at target/release/bundle/macos/Fresher.app
```

### Good to know
- 0.2.0 offers "High" danger items again, in their own group with a separate tick for each.
- If you used 0.1.0, grant Full Disk Access again once; the app's identity changed.
- It's not an antivirus and doesn't "speed up" your Mac; it only frees disk space.

---
license: MIT
language: Rust
---

## Features
- Clean display: Syntax-highlighted JSON without quotes on keys, closing brackets or trailing commas.
- Collapse and expand: Fold objects and arrays, or collapse and expand a whole subtree at once.
- Vim-style movement: Move with familiar keys.
- Regex search: Search keys and values with full regular expressions.
- Copy: Copy a value, a string literal or the path to the current node.
- Line numbers: Absolute or relative.

## Strengths
- Makes big or unfamiliar JSON readable in seconds.
- A single standalone binary that's fast on large files.
- Finding a node's path first makes writing the jq filter much easier.
- Packaged for Homebrew, MacPorts, Arch, Void, NetBSD and FreeBSD.

## Watch out for
- macOS and Linux only; Windows support is planned.
- It's a viewer only; use jq to transform data.
- No config file yet; set default options with a shell alias.
- Building from source on Linux needs X11 libraries for clipboard support.

## Alternatives
- jq: For filtering and transforming, not browsing.
- fx: An interactive JSON viewer that also runs JavaScript expressions on the data.
- Your browser: Firefox's built-in JSON viewer is good for one-off files.

## In depth
### Install

```bash
brew install jless          # macOS and Linux
cargo install jless         # from source
```

### Use it

```bash
jless data.json
curl -s https://api.github.com/repos/PaulJuliusMartinez/jless | jless
```

### Good to know
- Space toggles the node under the cursor, `/` searches, and `n` jumps to the next match.
- `yp` copies the path to the current node, which you can paste straight into a jq filter.

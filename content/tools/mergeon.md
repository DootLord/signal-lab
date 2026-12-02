---
license: GPL-3.0
language: Rust
---

## Features
- Commit graph: Browse history and search by author, path, branch, date or code; cherry-pick or revert in batches.
- Diffs: Unified or split, with tree-sitter syntax highlighting.
- Fine-grained staging: Stage, unstage or discard by file, hunk or line.
- Conflict resolver: A 3-way resolver for text, binary, rename and add/delete conflicts.
- History editing: Interactive rebase, fixups and autosquash, worktrees, stashes and submodules.
- Undo: Per-repository undo and redo for commits, merges, rebases, resets and discards.
- Remote Watch: An optional read-only daemon shows a repo on a Linux server over Tailscale.

## Strengths
- Native and GPU-rendered (built on GPUI from the Zed editor), so it stays fast on big repos.
- Undo for destructive operations is rare in Git clients and very useful.
- Multi-repo tabs, workspaces and a command palette.
- Signed auto-updates in the packaged builds.

## Watch out for
- Very young: about 70 stars, one main author and few users so far.
- Linux is the only fully tested platform; Windows and macOS builds are beta.
- Linux packages need glibc 2.35 or later.
- It still needs the Git CLI installed.

## Alternatives
- lazygit: A fast terminal UI for the same everyday jobs.
- GitButler: A Git client built around virtual branches.
- Fork or Sublime Merge: Mature native clients, but closed source and paid.

## In depth
### Install
Download the AppImage or `.deb` from the Releases page, or build it:

```bash
git clone https://github.com/Spilveru/mergeon.git
cd mergeon/native
cargo run -p mergeon
```

### Good to know
- Building needs stable Rust (edition 2024); building on macOS also needs the Metal toolchain.
- The Remote Watch daemon is Linux x86_64 only and read-only.

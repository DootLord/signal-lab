---
license: Fair Source (becomes MIT after 2 years)
language: Rust
---

## Features
- Parallel branches: Several branches applied to your working directory at once; assign each change to the branch it belongs to.
- Stacked branches: Branches built on each other, restacked automatically when you change one lower down.
- Commit editing: Uncommit, reword, amend, move, split and squash commits by dragging or with a CLI command.
- Undo timeline: Every operation is logged, so you can undo or restore any of them.
- First-class conflicts: Rebases always succeed; conflicted commits are marked and can be resolved later, in any order.
- Forge integration: Open and update pull requests and see CI status on GitHub, GitLab and Bitbucket.
- `but` CLI: The same features from the terminal, also usable by coding agents.

## Strengths
- Works in any existing Git repo; your history stays normal Git.
- Makes stacked PRs practical without a separate stacking tool.
- Unlimited undo takes the fear out of rewriting history.
- Founded by GitHub co-founder Scott Chacon, who wrote the Pro Git book.

## Watch out for
- It changes the Git mental model; it takes some getting used to, especially parallel branches.
- Mixing it with plain `git` commands on the same branches can confuse things; pick one for day-to-day work.
- Fair Source licence: you can use and modify it, but not build a competing product, until each release turns MIT after two years.
- The CLI is newer than the desktop app.

## Alternatives
- Jujutsu: A Git-compatible VCS with similar ideas (undo, first-class conflicts) as a CLI.
- lazygit: A terminal UI for ordinary Git workflows.
- Graphite or git-town: For stacked branches and PRs specifically.

## In depth
### Install

```bash
brew install --cask gitbutler                    # or download from gitbutler.com/downloads
curl -fsSL https://gitbutler.com/install.sh | sh # the `but` CLI
```

### CLI basics

```bash
cd your-repo
but status          # uncommitted changes, applied branches and stacks
but diff            # changes with short IDs you can commit by
but commit -b my-feature -m "Add feature" <ids>
but push
but oplog           # every operation
but undo            # undo the last one
```

### Good to know
- To leave GitButler, switch back to a normal branch; your commits are ordinary Git commits.
- Set up forge auth (`but config forge auth`) to open PRs from the CLI.

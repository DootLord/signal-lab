---
license: MIT
language: TypeScript
---

## Features
- Every agent in one place: Drives Claude Code, Codex, Cursor, OpenCode, Antigravity, Kiro and any ACP-compatible agent you have installed.
- Your own subscriptions: It controls the agents you're already signed in to and doesn't resell tokens.
- Desktop, web and phone: One local server; the desktop app, the web app and the iOS and Android apps all show the same threads.
- Worktree per thread: Each thread can work in its own git worktree, so parallel tasks don't trip over each other.
- Built-in source control: Review the diff, then commit, push and open a pull request from the thread.
- Permission modes: Choose how much each agent can do without asking.
- Remote access: Reach your machine over the local network, Tailscale or T3 Connect.

## Strengths
- Lets you approve the next step of a long-running agent from your phone without exposing a terminal.
- Switch models mid-thread, or hand a task from one agent to another.
- MIT-licensed, so if it changes direction you can fork it.
- Very actively developed by Theo (t3.gg) and team, with a strong focus on speed.

## Watch out for
- Still a 0.x release; expect breaking changes and rough edges.
- It needs at least one agent installed and signed in; it isn't an agent itself.
- Remote access gives your phone control over agents that can run commands on your machine; lock it down.
- The MIT licence covers the code only; forks must use their own name and branding.

## Alternatives
- Each vendor's own app: The Codex desktop app or Claude Desktop, if you only use one agent.
- Conductor: A Mac app for running parallel Claude Code and Codex agents in worktrees.
- Worktrunk: A lighter, terminal-only way to give each agent its own worktree.
- OpenCode: If you'd rather standardise on one open agent instead of controlling several.

## In depth
### Getting started

```bash
# Try once without installing
npx t3@latest

# Or install the CLI (starts the server and opens the web app)
curl -fsSL https://t3.codes/install.sh | sh
t3
```

On Windows: `winget install T3Tools.T3Code`, or `irm https://t3.codes/install.ps1 | iex` for the CLI.

### Sign in to an agent first

```bash
claude auth login   # Claude Code
codex login         # Codex CLI
```

T3 Code finds the agents set up on your machine and lists them as providers.

### Good to know
- Install the phone app, then follow the remote access guide in the docs to pair it with your computer.
- Outside agents can connect to T3 Code over MCP; see the docs on outside agents.
- Nightly builds, AppImage, WSL and NixOS installs are covered in the install guide.

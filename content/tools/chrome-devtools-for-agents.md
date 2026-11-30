---
license: Apache-2.0
language: TypeScript
---

## Features
- Browser control: Open pages, click, fill forms and wait for results, built on Puppeteer.
- Console and network: Read console messages with source-mapped stack traces and inspect network requests.
- Performance traces: Record a trace and get DevTools' performance insights back as text.
- Lighthouse audits: Run audits for performance, accessibility and best practices.
- Memory: Take heap snapshots to track down leaks such as detached DOM nodes.
- Emulation: Simulate devices, slow networks and slow CPUs.
- Attach to your browser: With `--autoConnect`, attach to the Chrome you already have open after you approve it.
- CLI and skills: A `chrome-devtools` CLI for scripts, plus bundled skills for accessibility, cookies, LCP and memory debugging.

## Strengths
- Official and maintained by the Chrome DevTools team, so it tracks Chrome closely.
- Goes beyond clicking around: agents get real debugging and performance data.
- Works in any MCP client (Claude Code, Cursor, Copilot, Gemini CLI, Antigravity) with one config entry.
- Stable 1.0 since May 2026.

## Watch out for
- Usage statistics are sent to Google by default; opt out with `--no-usage-statistics`.
- Performance tools may send trace URLs to the CrUX API; disable with `--no-performance-crux`.
- The agent can see and change everything in that browser profile, so don't point it at a profile signed in to sensitive accounts.
- Officially supports Chrome and Chrome for Testing only.

## Alternatives
- agent-browser: Vercel Labs' token-efficient browser CLI for agents.
- Playwright MCP: Microsoft's MCP server, better if you also test in Firefox and WebKit.
- Playwright: For test suites that people write and maintain.

## In depth
### Setup

```json
{
  "mcpServers": {
    "chrome-devtools": {
      "command": "npx",
      "args": ["-y", "chrome-devtools-mcp@latest", "--no-usage-statistics"]
    }
  }
}
```

The browser starts the first time the agent uses a tool that needs it.

### Prompts to try
- "Check the performance of http://localhost:3000 and tell me what's hurting LCP."
- "Open the signup page, submit the form empty and tell me what errors show in the console."
- "Run a Lighthouse accessibility audit on this page and fix the issues."

### CLI without MCP

```bash
npm i -g chrome-devtools-mcp@latest
chrome-devtools navigate_page 1 --url "https://developer.chrome.com"
chrome-devtools take_screenshot 1 --filePath screenshot.png
chrome-devtools stop
```

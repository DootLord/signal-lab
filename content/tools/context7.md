---
license: MIT
language: TypeScript
---

## Features
- Current docs on demand: Fetches the docs and code examples for the library and version you're using and puts them in the agent's context.
- Two ways to connect: An MCP server with `resolve-library-id` and `query-docs` tools, or a `ctx7` CLI the agent calls through a skill.
- Library shortcuts: Name a library in your prompt, such as `use library /supabase/supabase`, to skip the lookup step.
- One-command setup: `npx ctx7 setup` detects your agent and configures it.
- Broad client support: Works with Claude Code, Cursor, OpenCode, Codex and other MCP clients.
- SDKs: A TypeScript SDK and a Vercel AI SDK tool package for your own agents.

## Strengths
- Directly fixes the most common agent mistake: writing code against an API version that no longer exists.
- Covers a very large number of libraries, and anyone can submit a project.
- The skill-plus-CLI mode works without MCP, which saves context in agents where MCP tools are expensive.
- Free to start; an API key only raises your rate limits.

## Watch out for
- The MCP server and CLI are open source, but the crawler, parser and API behind them are private Upstash services.
- Library entries are community-submitted; Upstash says it can't guarantee every docs set is accurate, complete or safe.
- Without an API key you'll hit rate limits on heavy use.
- Docs pulled into context cost tokens; ask for specific topics rather than whole libraries.

## Alternatives
- Chrome DevTools for agents: Lets the agent check its front-end work in a real browser; it doesn't fetch docs.
- Vendor agent skills: Google Agent Skills or Vercel's agent-skills cover their own products in more depth.
- llms.txt files: Many docs sites now publish one you can point an agent at by hand.

## In depth
### Set it up

```bash
npx ctx7 setup     # needs Node.js 22.13 or newer
npx ctx7 remove    # undo it later
```

### Connect it manually over MCP

```json
{
  "mcpServers": {
    "context7": {
      "url": "https://mcp.context7.com/mcp",
      "headers": { "Authorization": "Bearer YOUR_API_KEY" }
    }
  }
}
```

### Good to know
- Add a line like "use Context7 for library docs" to your agent's rules file so it uses it without you asking every time.
- Get an API key at context7.com if you share an IP with other users or run it in CI.

---
license: Apache-2.0
language: Python
---

## Features
- Google Cloud coverage: Skills for GKE, BigQuery, Cloud Run, IAM, Monitoring and many more services.
- Developer products: Firebase, the Gemini API and Genkit.
- Security: Google SecOps and Security Command Center skills.
- Architecture: Skills for each pillar of the Google Cloud Well-Architected Framework.
- Ads and Analytics: Google Ads, Mobile Ads SDK, Ad Manager and Analytics.
- Plugins: Product bundles of skills plus MCP servers for Claude Code, Codex and Antigravity CLI.

## Strengths
- Written and maintained by Google, so the guidance matches Google's own recommended practice.
- Uses the open Agent Skills format, so it isn't tied to one agent.
- One command installs everything, and `npx skills update` keeps it current.
- The README points to Google's other skill repos for Android, Flutter, Dart and Maps.

## Watch out for
- Only useful if you build on Google products.
- Installing every skill adds a lot of descriptions to your agent's context; add just the products you use if that matters.
- Skills help the agent, but it still runs real `gcloud` commands; review anything that changes infrastructure or IAM.

## Alternatives
- Context7: Pulls current docs for any library, including Google SDKs, rather than curated guidance.
- Vercel agent-skills: The same idea for Vercel and Next.js.
- Cloudflare security-audit skill: A vendor skill aimed at security reviews rather than one platform.

## In depth
### Install

```bash
npx skills add google/skills
npx skills update   # later, to pull new versions
```

### As Claude Code plugins

```bash
claude plugin marketplace add google/skills
claude plugin install <plugin>@google-plugins
```

### Good to know
- Report wrong or outdated guidance as an issue on the repo.

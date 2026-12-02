# Signal Lab

A site for finding developer tools: what's **new** and moving, and the **gems** you may have missed, the established tools you'd normally only hear about from a well-informed teammate.

- **Public site:** home page, browse and search with tag filters, a page for each tool, and an RSS feed (`/feed.xml`).
- **Admin** (`/admin`, password protected): add and edit tools, and review what the scanner suggests.
- **Find more tools:** a button in the admin that has OpenAI's Codex search the web for tools the site doesn't list yet, check each at its source and draft cards for the review queue. It uses a ChatGPT plan, not a paid API key.
- **Scanner (optional):** a script you can run by hand that collects candidates from GitHub and Hacker News, asks an AI model (through a paid API key) to pick the best ones and draft cards, and saves them as *pending*.
- **Nothing is published until you approve it.** Both feed the same review queue.

Built with [Astro](https://astro.build) 5 (server-rendered) and SQLite (`node:sqlite`, built into Node 24). The scanner uses any OpenAI-compatible model API (OpenAI by default).

## Each tool card

| Field | What it says |
|---|---|
| Tagline | What the tool is, in one sentence |
| Description | What it does and why it's good |
| Instead of | What people typically use today |
| Reach for it when | The situation where it pays off |
| Try it | A few commands to get going in minutes |
| Type | **Gem** (established but often missed) or **New** (recent or gaining momentum) |
| Tags, links | Ecosystem and category; website, repo, docs |

The first time it starts, the database is filled with 26 hand-written gems (Bun, Molecule, Biome, mise, just, Testcontainers, uv and more). See [src/lib/seed.ts](src/lib/seed.ts).

## Logos

Each tool shows its own logo, found automatically and stored in the database, so pages never hotlink other sites. The lookup tries the icons the tool's website declares (SVG favicon, web-app manifest, apple-touch-icon, `/favicon.ico`), then the avatar of the GitHub **organisation** that owns the repo. Personal GitHub avatars are skipped, since they're faces rather than logos. Anything smaller than 32px is rejected and the tool keeps its coloured monogram.

Logos are looked up when a tool is added or its links change, on each server start for any tool still missing one, and after every scanner run. Failed lookups are retried after a week and found logos are refreshed monthly. In the admin editor, **Refetch logo** looks again straight away, and **Logo image URL** overrides auto-detection for a tool whose site has no usable icon.

## Recommendations

Every tool page asks **“Would you recommend it?”**: *Recommend* or *Not for me*. The page shows the share who recommend it, cards show the number of recommendations, and Browse can sort by **Most recommended**. There are no visitor accounts. A visitor is identified by a random cookie, each network (a salted hash of the IP; raw IPs are never stored) can cast at most 5 votes per tool, and vote requests are rate limited.

## Tool write-ups

Each tool page has a long-form section: key features, an in-depth write-up, strengths, things to watch out for, alternatives, license and implementation language. All of it is editable in the admin editor.

The starting content lives in [content/tools/](content/tools/), one Markdown file per tool, named after its URL slug (for example `content/tools/bun.md`). These files are used to:

- seed a brand-new database
- fill in tools that existed before write-ups did (a one-time step on first start after upgrading, which never overwrites anything edited in the admin)
- fill in imported cards that arrive without their own write-up

After that, the database is the source of truth; editing a file doesn't change a tool that already has content. The file format is documented at the top of [src/lib/content.ts](src/lib/content.ts). Write-ups support a small, safe subset of Markdown: `###` headings, lists, code fences, `inline code`, **bold** and https links. HTML is always escaped.

## Local development

Requires Node 24+.

```bash
npm install
ADMIN_PASSWORD=change-me-please npm run dev     # http://localhost:4321
npm run check                                   # type check
npm run build && npm start                      # production build
```

Data is stored in `./data/signal-lab.sqlite` (set `DATABASE_PATH` to change it). To start fresh, delete that file.

## Deploying on Coolify

Coolify builds the image on the server from the [Dockerfile](Dockerfile). The server's CPU (a Xeon E5-1620 v2) has no AVX2, and many modern build tools ship native binaries that crash without it (exit code 132). So the project uses Astro 5, whose build runs on esbuild and a WebAssembly compiler, and swaps Rollup's native binary for its WebAssembly build (`overrides` in [package.json](package.json)). Check this before upgrading Astro: Astro 7 (Vite 8) adds Rust-native build tools that crashed on this server.

1. **New resource → Git repository**, build pack **Docker Compose** (it uses `docker-compose.yml`). Auto-deploy on push can stay on.
2. Give the **signal-lab** service your domain, on port **3000**. Coolify's proxy handles HTTPS.
3. **Environment variables:**

   | Variable | Required | Purpose |
   |---|---|---|
   | `ADMIN_PASSWORD` | yes | Admin sign-in (8+ characters). Admin is disabled if unset. |
   | `SITE_URL` | no | Public address used for canonical links, the sitemap, RSS and social previews (default `https://signal-lab.fyi`) |
   | `SCAN_LLM_KEY` | for the scanner | API key for the scanner's model (OpenAI by default) |
   | `SCAN_LLM_MODEL` | no | Model name (default `gpt-5-mini`) |
   | `SCAN_LLM_URL` | no | OpenAI-compatible API base URL (default `https://api.openai.com/v1`) |
   | `GITHUB_TOKEN` | no | Any read-only token; raises GitHub's API rate limits for the scanner |
   | `SESSION_SECRET` | no | Signs admin sessions. If unset, derived from `ADMIN_PASSWORD`, so changing the password signs everyone out. |
   | `SCAN_MAX_SUGGESTIONS` | no | Maximum suggestions per run (default 6, max 15) |

   The database volume (`/app/data`) is declared in the compose file, so it survives deploys.
4. Deploy. `/health` is the site's health check.
5. **Sign Codex in** once for the **Find more tools** button: see [One-time setup](#one-time-setup-sign-codex-in-on-the-server). Research only runs when you press the button; nothing is scheduled.

### Choosing the scanner's model

The scanner works with any OpenAI-compatible API:

| Provider | `SCAN_LLM_URL` | Notes |
|---|---|---|
| OpenAI (default) | leave unset | Use a small, cheap model. Each run is a single request of roughly 25–35k input tokens. |
| OpenRouter | `https://openrouter.ai/api/v1` | One key for many providers' models |
| Ollama on a machine with AVX2 | `http://<host>:11434/v1` | Free, but needs ~5 GB RAM. Leave `SCAN_LLM_KEY` unset: the scanner then sends 3 candidates at a time and downloads the model on first use. |

Check your provider's pricing page for current rates. At this volume, a small model should cost very little per run.

## Find more tools (Codex)

The **Find more tools** button on `/admin` runs [scripts/research.ts](scripts/research.ts) in the background. It gives OpenAI's [Codex CLI](https://developers.openai.com/codex/cli) the list of tools already on the site and asks it to find about 10 more with live web search. Codex looks in trending roundups, Show HN and "underrated tools" articles, checks each tool's own README and releases, and returns cards with full write-ups. The script validates the cards, skips anything already known (including rejected tools), and saves the rest as pending. A run usually takes 10 to 30 minutes. The dashboard shows its progress and refreshes itself, and the result appears under **Runs**.

Codex signs in with your **ChatGPT account**, so each run counts against your plan's Codex usage limits and isn't billed per token. It's installed as a project dependency (`@openai/codex`), so it's already in the image.

### One-time setup: sign Codex in on the server

1. In ChatGPT, open **Settings → Security** and turn on **device code login** for Codex. Codex's sign-in on a machine without a browser needs it.
2. Deploy, then open a terminal on the `signal-lab` container (Coolify → your app → **Terminal**, or `docker exec -it <container> sh`) and run:
   ```sh
   npm run codex -- login --device-auth
   ```
   It prints a link and a code. Open the link on your own computer, sign in with your ChatGPT account and enter the code.
3. Check it worked: `npm run codex -- login status` should say you're logged in with ChatGPT.

Use `npm run codex -- …` rather than `npx codex`: if npx can't find the project's copy, it downloads an unrelated old npm package that's also called `codex`.

The login is stored in `/app/data/codex` on the data volume (`CODEX_HOME`), so it survives redeploys, and Codex refreshes it during use. Treat that folder like a password. If a run ever fails with "Codex is not signed in", repeat step 2.

Don't sign Codex in with an API key, and don't set `OPENAI_API_KEY` or `CODEX_API_KEY` on the container: that would bill runs to the API. The script refuses to run if Codex is signed in with an API key, and it never passes the site's own environment variables to Codex.

### Options

| Variable | Default | Purpose |
|---|---|---|
| `RESEARCH_TARGET` | 10 | How many tools to ask for (3–20) |
| `RESEARCH_TIMEOUT_MIN` | 40 | Stop a run that takes longer than this |
| `CODEX_MODEL` | Codex's default | Use a different model |

From a terminal, `node scripts/research.ts --dry-run` prints the prompt without running anything, and `npm run research` starts a run by hand (it needs Codex signed in on that machine).

### Safety

Codex runs with a read-only sandbox and only web search. It reads untrusted web pages, so it gets no secrets: only `PATH`, `HOME` and `CODEX_HOME` are passed on. Nothing it returns is published. Cards go into the review queue like any other suggestion. Run logs are kept in `/app/data/runs/`.

## The scanner

The scanner is the older way to find tools, and it's optional. It calls a model API directly, which is billed per use, and only runs if you start it by hand. It isn't scheduled.

`node scripts/scan.ts` takes these steps:

1. **Collects** about 24 candidates, split evenly across three sources:
   - new GitHub repos gaining stars over the last 30 days
   - mature (2+ years), actively maintained GitHub repos, from two topics that rotate daily (cli, testing, ansible, kubernetes, python and more). This is the source for gems.
   - popular Show HN posts from the last 10 days
2. **Skips** anything already in the database, including tools you've rejected, so they never come back.
3. **Asks the model** to score each candidate and draft a card for any that score 6/10 or higher. The model sees a README excerpt for each repo. Links on the cards always come from GitHub or Hacker News data, never from the model.
4. **Saves** the top `SCAN_MAX_SUGGESTIONS` picks as pending, each with its score and a note explaining why it was suggested.

The model will sometimes misjudge a tool or write a clumsy card. That's what the review queue is for: edit it, reject it, or publish it. If the model's reply is malformed, the scanner skips it rather than saving anything broken.

Run `node scripts/scan.ts --dry-run` to see the candidates without calling the model or saving anything.

## Project layout

```
src/lib/db.ts         SQLite schema, migrations and queries
src/lib/seed.ts       Starter catalogue
src/lib/auth.ts       Admin password and signed session cookie
src/middleware.ts     Admin guard, same-origin check on form posts, security headers
src/pages/            Public pages, admin pages, /feed.xml, /health
scripts/research.ts   "Find more tools": Codex web research run (started from /admin)
scripts/scan.ts       Scanner (runs directly with Node's TypeScript support)
```

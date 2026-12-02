# Agent instructions for Signal Lab

Signal Lab (https://signal-lab.fyi) is a site for finding developer tools: what's **new** and gaining momentum, and the **gems** people miss (established tools you'd usually only hear about from a well-informed teammate). Tools don't have to be AI-related, and age is no reason to leave one out.

## "Do another run"

When asked to "do another run" (or "a run for today"), search the web for good developer tools the site doesn't list yet and write them up. Don't run `scripts/scan.ts` or do GitHub API sweeps. That scanner is a separate job.

The **Find more tools** button in the admin does the same research automatically with Codex ([scripts/research.ts](scripts/research.ts)). Its prompt has its own copy of these rules, so when you change what counts as a good tool or the writing style, update both.

### 1. See what's already listed
- Every listed tool has a file in `content/tools/<slug>.md`. List that folder.
- Earlier runs are in `imports/*.json`. Check the latest one for the date and the sources it used, and don't reuse those sources.
- `https://signal-lab.fyi/feed.xml` shows only the most recent 50 tools, so don't rely on it alone.

### 2. Find candidates
Search the web. These sources have worked well:
- Weekly GitHub trending roundups (shareuhack.com `github-trending-weekly-<date>`, devhunt.org `stars/growing/<date>`, alextech.ai GitHub digests).
- Show HN lists (trendoday.com/hacker-news/show/...).
- "Underrated tools" and "CLI tools you should be using" articles, for gems.

Aim for about 10 to 15 tools: roughly half **new** and half **gems**. Skip anything already listed, anything that isn't a developer tool (games, stock bots, consumer apps), and repos with no README or no clear purpose.

### 3. Check each one at the source
Read the tool's own repo README and releases page. Don't rely on what the roundup says. For each tool, record the star count, licence, start year, latest release and date, install commands **exactly as documented**, and any limitations the README states. If you can't find the repo, drop the tool and say so. Don't put a fact in a card unless you read it on a page; if you add something from memory, list it in your final message so a person can check it.

### 4. Write the import file: `imports/<YYYY-MM-DD>-web.json`
This is a JSON array of cards. The owner pastes it into `/admin/import`. Fields:

| Field | Rules |
|---|---|
| `name` | The tool's own name. Its slug (lowercase, with each run of non-alphanumeric characters turned into `-`) must match the write-up filename. |
| `kind` | `"new"` (recent or gaining momentum) or `"gem"` (established but often missed) |
| `tagline` | One sentence: what it is |
| `description` | 3 to 5 sentences: what it does and how |
| `replaces` | What people typically use today instead |
| `useWhen` | The situation where it pays off |
| `tryIt` | A few real commands, `\n`-separated, with `#` comments |
| `tags` | 2 to 5 lowercase tags |
| `website`, `repo`, `docs` | URLs (`website` or `repo` is required) |
| `foundVia` | URL of the page where you found it (optional) |
| `foundNote` | `"Web search by <agent>, <D Mon YYYY>. <why it surfaced>. [~Nk stars; since YYYY; LICENCE; vX released D Mon YYYY]"` |

`imports/` is gitignored, so this file stays local.

### 5. Write one write-up per card: `content/tools/<slug>.md`
Copy the structure of an existing file (`content/tools/dozzle.md` is a good model):

```markdown
---
license: MIT
language: Rust
---

## Features
- Name: One sentence.

## Strengths
- ...

## Watch out for
- ...

## Alternatives
- Other tool: How it differs.

## In depth
### Install
(code blocks)

### Good to know
- ...
```

## Writing style
- Plain, specific and factual, for working developers. Say what the tool does, not how exciting it is.
- No hype words ("revolutionary", "game-changer", "supercharge", "seamless"), no emoji, and no rhetorical questions.
- Be honest about limits: early-stage, single-maintainer, platform gaps, telemetry, licence catches.
- Use British spelling in prose (licence, organisation) and keep the names of real things as they are.

## Finish
Give a short summary: what you added (new and gems), what you dropped and why, and anything you didn't verify. Don't commit unless asked.

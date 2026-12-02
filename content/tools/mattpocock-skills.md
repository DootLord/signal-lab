---
license: MIT
language: Markdown
---

## Features
- Grilling sessions: `/grill-me` and `/grill-with-docs` make the agent question you until you agree on the plan, before it writes code.
- Shared language: A `GLOSSARY.md` and ADRs give you and the agent the same terms for your domain, which also shortens its answers.
- TDD loop: `/tdd` runs red, green, refactor.
- Debugging loop: `/diagnosing-bugs` works through a structured diagnosis before attempting a fix.
- Architecture review: `/improve-codebase-architecture` surveys the codebase for places to deepen modules.
- Delivery skills: Skills for specs, tickets, implementation, code review and PR shape, plus some productivity skills.
- Two install modes: A self-updating plugin, or plain files you can edit.

## Strengths
- Small and composable: you can use one skill without buying into the rest.
- Written from daily use by a well-known TypeScript educator, not built as a product.
- Works across most agents: Claude Code, Codex, Cursor, Copilot, Gemini CLI and anything `npx skills` supports.
- Easy to fork and adapt, since each skill is a short Markdown file.

## Watch out for
- Pick one install method per agent; installing both the plugin and the files gives you every skill twice.
- File installs don't update themselves; plugin installs do.
- The skills reflect one person's way of working, so expect to edit some of them.
- `/improve-codebase-architecture` is a survey, not a rescue: it points out problems but won't untangle a messy codebase for you.

## Alternatives
- addyosmani/agent-skills: Another popular personal skills collection, focused on web engineering.
- anthropics/skills: Anthropic's own reference skills, more about documents and tooling than engineering process.
- OpenSpec: A heavier spec-driven workflow if you want the agent to follow a written spec for every change.

## In depth
### Install

```bash
# Claude Code (self-updating plugin)
claude plugin install mattpocock-skills@claude-plugins-official

# Codex
codex plugin marketplace add mattpocock/skills
codex plugin add mattpocock-skills@mattpocock

# Any other agent (editable files)
npx skills@latest add mattpocock/skills -a <agent>
```

Then run `/setup-matt-pocock-skills` once in each repo.

### Where to start
- Try `/grill-me` on your next feature: it's the quickest way to see the difference.
- User-invoked skills can call model-invoked ones, but not other user-invoked skills, so keep that in mind when you chain them.

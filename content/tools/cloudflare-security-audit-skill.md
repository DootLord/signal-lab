---
license: MIT
language: JavaScript
---

## Features
- Six phases: Reconnaissance, coverage-led hunting, candidate validation, structured output, independent verification and reporting.
- Isolated hunters: Sub-agents hunt one area each, guided by a coverage ledger, with critics looking for gaps.
- Adversarial validation: Every candidate goes to a fresh agent that tries to disprove it.
- Clear verdicts: Findings are `confirmed`, `needs_validation` or `rejected`, validated against a JSON schema.
- Attack-class playbooks: Web and auth, client-side, supply chain and CI, cloud and IaC, RPC and messaging, memory safety, desktop and mobile, and LLM/agent risks.
- Additive runs: Repeat runs build on earlier ledgers and findings to target what was missed.
- Reports: Writes REPORT.md, FINDINGS-DETAIL.md and NEEDS-VALIDATION.md from the verified records.

## Strengths
- Built to cut false positives: an agent never confirms its own finding.
- Machine-readable output you can diff between runs or feed into tracking.
- Comes from a real production harness at Cloudflare, not a prompt someone wrote over a weekend.
- Works with any coding agent that supports skills and parallel sub-agents.

## Watch out for
- A full audit uses many sub-agents, so it's slow and can burn a lot of tokens on a big repo.
- To run target code it needs a proper OS-level sandbox with no network; without one, leads stay `needs_validation`.
- Cloudflare's own tests found a single run caught about half of what repeated runs found, so plan on several runs.
- It's a first pass, not a replacement for a professional review of high-risk code.
- No tagged releases; the last commit was in September 2026.

## Alternatives
- Semgrep or CodeQL: Deterministic static analysis, fast and repeatable, but rule-bound.
- Open Code Review: Alibaba's review tool that combines deterministic rules with an LLM agent.
- Betterleaks: For the narrower job of finding leaked secrets.

## In depth
### Install

```bash
npx skills add https://github.com/cloudflare/security-audit-skill --skill security-audit
# user-wide
npx skills add https://github.com/cloudflare/security-audit-skill --skill security-audit --global
```

### Run it
Open your coding agent in the repo and ask:

```
security audit this codebase
find security vulnerabilities in ./src
do a security review, output to ~/audits/my-project
```

Security questions without a full-audit request run in a lighter guidance mode. Output defaults to a folder under `~/security-audit-skill/`, outside your repo.

### Further reading
Cloudflare's post "Build your own vulnerability harness" explains how this skill grew into their fleet-wide system.

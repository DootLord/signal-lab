---
license: Sustainable Use License (fair-code)
language: TypeScript
---

## Features
- Visual workflows: Build automations as connected nodes on a canvas.
- 400+ integrations: Databases, SaaS apps, messaging, cloud services and generic HTTP.
- Triggers: Webhooks, schedules, app events, form submissions and manual runs.
- Code nodes: Drop into JavaScript or Python for any step the built-in nodes don't cover.
- AI nodes: LLM calls, agents with tools, memory and vector stores, built on LangChain.
- Execution history: See every run with the data that passed through each node, and re-run failed ones.
- Self-host or cloud: Run it with Docker or npm, or use n8n's hosted service.

## Strengths
- Free to self-host with unlimited workflows and executions.
- Developers can mix low-code and real code instead of being boxed in.
- Huge community library of workflow templates.
- Good fit for internal glue that non-developers also need to read or tweak.

## Watch out for
- The licence is fair-code, not OSI open source: you can't sell n8n itself as a hosted service.
- Some features (SSO, environments, Git-based source control) are in paid plans.
- Workflows live in n8n's database; exporting them to Git takes deliberate effort.
- Large workflows on a canvas can become hard to review.

## Alternatives
- Zapier or Make: Hosted, polished, pay per task.
- Node-RED: Open-source flow-based programming, popular for IoT.
- Windmill: Open-source scripts and workflows with a code-first approach.
- Trigger.dev: When you'd rather write workflows as TypeScript in your repo.

## In depth
### Run it locally

```bash
docker volume create n8n_data
docker run -it --rm --name n8n -p 5678:5678 \
  -v n8n_data:/home/node/.n8n docker.n8n.io/n8nio/n8n
# open http://localhost:5678
```

Or `npx n8n` if you have Node.js installed.

### Workflows to start with
- Webhook → validate → write to Postgres → post to Slack.
- Every morning: query an API, summarise with an LLM, email the result.
- New GitHub issue → classify with an LLM → add labels and assign.

### Good to know
- Put n8n behind HTTPS and set `WEBHOOK_URL` when you self-host, so webhook URLs are correct.
- Use credentials, not hard-coded keys, in nodes; they're encrypted at rest.

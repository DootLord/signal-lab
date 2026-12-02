---
license: MIT (except ee folders)
language: TypeScript
---

## Features
- Tracing: Every LLM call, tool use, retrieval and agent step, with tokens, cost and latency, nested into traces.
- OpenTelemetry: Built on OTel, so any OTLP sender works alongside the Python and JS/TS SDKs.
- Prompt management: Versioned prompts with caching and a playground, fetched by your app at runtime.
- Evaluations: LLM-as-judge, code evaluators, human labelling, datasets and experiments.
- Dashboards: Metrics, dashboards and alerts on cost, latency and quality.
- AI Gateway (beta): Route model calls through one endpoint.
- API and CLI: A public API with an OpenAPI spec, typed SDKs and a CLI.

## Strengths
- Fully self-hostable with Docker Compose or Helm, so traces and prompts stay on your infrastructure.
- Integrations for OpenAI, LangChain, LlamaIndex, the Vercel AI SDK and many more.
- Tracing, prompts and evals in one tool instead of three.
- Very actively developed, with a large community.

## Watch out for
- Self-hosted instances send basic usage telemetry by default (not your traces or prompts); set `TELEMETRY_ENABLED=false` to turn it off.
- Some enterprise features live in `ee` folders that aren't MIT-licensed.
- Production self-hosting means running Postgres, ClickHouse, Redis and object storage.
- Topics, skill management and the AI Gateway are still beta.

## Alternatives
- promptfoo: Lighter, CLI-first prompt and model testing, without tracing.
- Arize Phoenix: Open-source LLM tracing and evals with a notebook-friendly workflow.
- LangSmith: LangChain's hosted equivalent; not open source.

## In depth
### Self-host

```bash
git clone --depth=1 https://github.com/langfuse/langfuse.git
cd langfuse
docker compose up
```

### Trace a Python app

```bash
pip install langfuse openai
export LANGFUSE_SECRET_KEY="sk-lf-..."
export LANGFUSE_PUBLIC_KEY="pk-lf-..."
export LANGFUSE_BASE_URL="http://localhost:3000"
```

```python
from langfuse import observe
from langfuse.openai import openai  # drop-in wrapper that records every call

@observe()
def answer(question: str) -> str:
    res = openai.chat.completions.create(
        model="gpt-4o-mini",
        messages=[{"role": "user", "content": question}],
    )
    return res.choices[0].message.content
```

### Good to know
- If you use a coding agent, `npx skills add langfuse/skills --skill "langfuse"` installs a skill that adds tracing to your app for you.

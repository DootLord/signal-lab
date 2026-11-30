---
license: Apache-2.0
language: TypeScript
---

## Features
- Tasks in your repo: Write background jobs as async TypeScript functions next to your app code.
- No timeouts: Tasks can run for minutes or hours.
- Retries: Configurable retries with backoff when a task throws.
- Queues and concurrency: Limit how many runs execute at once, per queue or per key (for example, per user).
- Waits: Pause a run for a duration, until a date, or until a token is completed, without paying for idle time.
- Schedules: Cron-style scheduled tasks defined in code.
- Observability: A dashboard with every run, its logs, traces and payloads.
- Realtime: Stream run status and output to your front end.

## Strengths
- No separate queue infrastructure to run if you use the cloud version.
- Works with Next.js, Remix, Express, plain Node and more.
- Good fit for AI workloads: long LLM calls, agent loops and human-in-the-loop approvals.
- Open source and self-hostable with Docker.

## Watch out for
- Tasks run on Trigger.dev's workers, not in your app process, so they need their own environment variables and deploy step.
- Self-hosting means running several services; the cloud version is much less work.
- Costs on the cloud version scale with compute time; check pricing for heavy workloads.
- TypeScript/JavaScript only.

## Alternatives
- Inngest: Event-driven durable functions with a similar developer experience.
- Temporal: Durable workflows at large scale, in several languages, with more operational weight.
- BullMQ: A Redis-based job queue you run yourself.
- n8n: When the workflow should be visual and editable by non-developers.

## In depth
### Add it to a project

```bash
npx trigger.dev@latest init   # creates trigger.config.ts and a /trigger folder
npx trigger.dev@latest dev    # runs your tasks locally against the dashboard
```

### A task

```ts
import { task } from "@trigger.dev/sdk";

export const resizeImage = task({
  id: "resize-image",
  retry: { maxAttempts: 3 },
  run: async (payload: { url: string }) => {
    // download, resize, upload...
    return { ok: true };
  },
});
```

### Trigger it from your app

```ts
import { tasks } from "@trigger.dev/sdk";
import type { resizeImage } from "./trigger/resize-image";

await tasks.trigger<typeof resizeImage>("resize-image", { url });
```

Deploy with `npx trigger.dev@latest deploy`.

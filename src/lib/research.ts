// Starts scripts/research.ts (the Codex research run) in the background for the
// "Find more tools" button, and reads its log for the admin dashboard.
import { spawn } from 'node:child_process';
import { closeSync, existsSync, mkdirSync, openSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { activeScan, finishScan, startScan } from './db.ts';

const TIMEOUT_MIN = Math.min(Math.max(Number(process.env.RESEARCH_TIMEOUT_MIN) || 40, 5), 120);

const runsDir = () => join(dirname(resolve(process.env.DATABASE_PATH || './data/signal-lab.sqlite')), 'runs');
const logPath = (id: number) => join(runsDir(), `${id}.log`);

/** The research run in progress, if any. Runs older than the timeout count as interrupted. */
export function runningResearch() {
  return activeScan('codex', TIMEOUT_MIN + 5);
}

export function startResearch(): { id: number } | { busy: true } {
  if (runningResearch()) return { busy: true };
  const id = startScan('codex');
  mkdirSync(runsDir(), { recursive: true });
  const fd = openSync(logPath(id), 'a');
  try {
    const child = spawn(process.execPath, [resolve('scripts/research.ts'), '--run', String(id)], {
      detached: true, stdio: ['ignore', fd, fd], env: process.env, windowsHide: true,
    });
    child.on('error', (e) => finishScan(id, 0, 0, `Could not start the research run: ${e.message}`.slice(0, 500)));
    child.unref();
  } finally {
    closeSync(fd);
  }
  return { id };
}

/** The last lines of a run's log, or [] if there is none. */
export function researchLog(id: number, lines = 15) {
  const path = logPath(id);
  if (!existsSync(path)) return [];
  return readFileSync(path, 'utf8')
    .replace(/\x1b\[[0-9;]*m/g, '')
    .split('\n')
    .map((l) => l.trimEnd())
    .filter(Boolean)
    .slice(-lines)
    .map((l) => (l.length > 240 ? `${l.slice(0, 240)}…` : l));
}

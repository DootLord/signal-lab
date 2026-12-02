// Data layer. Deliberately has no npm imports so scripts/scan.ts can use it
// directly with Node's built-in TypeScript support.
import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { seedTools } from './seed.ts';
import { loadDetails } from './content.ts';

export const kinds = ['new', 'gem'] as const;
export type Kind = (typeof kinds)[number];
export const statuses = ['published', 'pending', 'rejected'] as const;
export type Status = (typeof statuses)[number];

export type ToolInput = {
  name: string;
  tagline: string;
  description: string;
  replaces: string;
  useWhen: string;
  tryIt: string;
  kind: Kind;
  tags: string[];
  website: string | null;
  repo: string | null;
  docs: string | null;
  foundVia?: string | null;
  foundNote?: string | null;
  // Long-form detail. List fields hold one item per line; features and
  // alternatives use "Title: text". body is a small, safe Markdown subset.
  features?: string;
  body?: string;
  strengths?: string;
  limitations?: string;
  alternatives?: string;
  license?: string;
  language?: string;
  // Optional image URL that overrides logo auto-detection.
  logoUrl?: string | null;
};

export const detailFields = ['features', 'body', 'strengths', 'limitations', 'alternatives', 'license', 'language'] as const;
export type Details = Record<(typeof detailFields)[number], string>;

export type Tool = ToolInput & Details & {
  id: number;
  logoUrl: string | null;
  /** Version stamp of the stored logo (for cache busting), or null when there is none. */
  logo: string | null;
  votes: { up: number; down: number };
  slug: string;
  status: Status;
  createdAt: string;
  publishedAt: string | null;
  updatedAt: string;
};

type Row = {
  id: number; slug: string; name: string; tagline: string; description: string;
  replaces: string; use_when: string; try_it: string; kind: Kind; status: Status;
  website: string | null; repo: string | null; docs: string | null;
  found_via: string | null; found_note: string | null;
  features: string; body: string; strengths: string; limitations: string; alternatives: string; license: string; language: string;
  created_at: string; published_at: string | null; updated_at: string; tags: string | null;
  logo_url: string | null; logo_at: string | null; up: number; down: number;
};

const migrations = [
  `CREATE TABLE tools (
     id INTEGER PRIMARY KEY,
     slug TEXT NOT NULL UNIQUE,
     name TEXT NOT NULL,
     tagline TEXT NOT NULL,
     description TEXT NOT NULL,
     replaces TEXT NOT NULL DEFAULT '',
     use_when TEXT NOT NULL DEFAULT '',
     try_it TEXT NOT NULL DEFAULT '',
     kind TEXT NOT NULL CHECK (kind IN ('new','gem')),
     status TEXT NOT NULL CHECK (status IN ('published','pending','rejected')),
     website TEXT, repo TEXT, docs TEXT,
     found_via TEXT, found_note TEXT,
     created_at TEXT NOT NULL, published_at TEXT, updated_at TEXT NOT NULL
   );
   CREATE TABLE tool_tags (
     tool_id INTEGER NOT NULL REFERENCES tools(id) ON DELETE CASCADE,
     tag TEXT NOT NULL,
     PRIMARY KEY (tool_id, tag)
   );
   CREATE INDEX tool_tags_tag ON tool_tags(tag);
   CREATE INDEX tools_status_published ON tools(status, published_at);
   CREATE TABLE scan_runs (
     id INTEGER PRIMARY KEY,
     started_at TEXT NOT NULL,
     finished_at TEXT,
     candidates INTEGER NOT NULL DEFAULT 0,
     suggested INTEGER NOT NULL DEFAULT 0,
     error TEXT
   );`,
  `ALTER TABLE tools ADD COLUMN features TEXT NOT NULL DEFAULT '';
   ALTER TABLE tools ADD COLUMN body TEXT NOT NULL DEFAULT '';
   ALTER TABLE tools ADD COLUMN strengths TEXT NOT NULL DEFAULT '';
   ALTER TABLE tools ADD COLUMN limitations TEXT NOT NULL DEFAULT '';
   ALTER TABLE tools ADD COLUMN alternatives TEXT NOT NULL DEFAULT '';
   ALTER TABLE tools ADD COLUMN license TEXT NOT NULL DEFAULT '';
   ALTER TABLE tools ADD COLUMN language TEXT NOT NULL DEFAULT '';
   CREATE TABLE meta (key TEXT PRIMARY KEY, value TEXT NOT NULL);`,
  `ALTER TABLE tools ADD COLUMN logo_url TEXT;
   CREATE TABLE logos (
     tool_id INTEGER PRIMARY KEY REFERENCES tools(id) ON DELETE CASCADE,
     mime TEXT, data BLOB, source TEXT, error TEXT,
     fetched_at TEXT NOT NULL
   );
   CREATE TABLE votes (
     tool_id INTEGER NOT NULL REFERENCES tools(id) ON DELETE CASCADE,
     voter TEXT NOT NULL,
     value INTEGER NOT NULL CHECK (value IN (1, -1)),
     ip_hash TEXT NOT NULL,
     created_at TEXT NOT NULL,
     PRIMARY KEY (tool_id, voter)
   );
   CREATE INDEX votes_tool_ip ON votes(tool_id, ip_hash);`,
  // 'scanner' (scripts/scan.ts) or 'codex' (scripts/research.ts, the "Find more tools" button).
  `ALTER TABLE scan_runs ADD COLUMN source TEXT NOT NULL DEFAULT 'scanner';`,
];

/**
 * One-time fill of the long-form fields from content/tools/<slug>.md for tools
 * that don't have them yet (databases seeded before those fields existed).
 * Never overwrites content edited in the admin.
 */
function applyContentDetails(d: DatabaseSync) {
  const KEY = 'content_details_v1';
  if (d.prepare('SELECT 1 FROM meta WHERE key = ?').get(KEY)) return;
  const update = d.prepare(
    `UPDATE tools SET features = ?, body = ?, strengths = ?, limitations = ?, alternatives = ?, license = ?, language = ?, updated_at = ?
     WHERE slug = ? AND body = '' AND features = ''`,
  );
  for (const [slug, x] of loadDetails()) update.run(x.features, x.body, x.strengths, x.limitations, x.alternatives, x.license, x.language, now(), slug);
  d.prepare('INSERT INTO meta (key, value) VALUES (?, ?)').run(KEY, now());
}

let db: DatabaseSync | undefined;

export function getDb(): DatabaseSync {
  if (db) return db;
  const path = resolve(process.env.DATABASE_PATH || './data/signal-lab.sqlite');
  mkdirSync(dirname(path), { recursive: true });
  db = new DatabaseSync(path);
  db.exec('PRAGMA journal_mode = WAL; PRAGMA busy_timeout = 5000; PRAGMA foreign_keys = ON;');
  const { user_version: version } = db.prepare('PRAGMA user_version').get() as { user_version: number };
  for (let i = version; i < migrations.length; i++) {
    db.exec('BEGIN');
    try {
      db.exec(migrations[i]);
      db.exec(`PRAGMA user_version = ${i + 1}`);
      db.exec('COMMIT');
    } catch (error) {
      db.exec('ROLLBACK');
      throw error;
    }
  }
  const { n } = db.prepare('SELECT COUNT(*) AS n FROM tools').get() as { n: number };
  if (n === 0) {
    const details = loadDetails();
    for (const tool of seedTools) createTool({ ...tool, ...details.get(slugify(tool.name)) }, 'published');
  }
  applyContentDetails(db);
  return db;
}

const now = () => new Date().toISOString();

export function slugify(name: string) {
  return name.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'tool';
}

export function normalizeTag(tag: string) {
  return tag.toLowerCase().trim().replace(/[^a-z0-9+#.]+/g, '-').replace(/^-|-$/g, '').slice(0, 30);
}

/** Canonical form of a URL for duplicate detection. */
export function normalizeUrl(url: string) {
  try {
    const u = new URL(url);
    u.hash = '';
    u.hostname = u.hostname.replace(/^www\./, '');
    for (const k of [...u.searchParams.keys()]) if (/^(utm_|ref$|source$)/.test(k)) u.searchParams.delete(k);
    return (u.hostname + u.pathname).replace(/\/$/, '').replace(/\.git$/, '').toLowerCase() + u.search;
  } catch {
    return url.toLowerCase();
  }
}

const SELECT = `SELECT t.*,
  (SELECT group_concat(tag, ',') FROM tool_tags WHERE tool_id = t.id) AS tags,
  (SELECT fetched_at FROM logos WHERE tool_id = t.id AND data IS NOT NULL) AS logo_at,
  (SELECT coalesce(SUM(value = 1), 0) FROM votes WHERE tool_id = t.id) AS up,
  (SELECT coalesce(SUM(value = -1), 0) FROM votes WHERE tool_id = t.id) AS down
  FROM tools t`;

function toTool(r: Row): Tool {
  return {
    id: r.id, slug: r.slug, name: r.name, tagline: r.tagline, description: r.description,
    replaces: r.replaces, useWhen: r.use_when, tryIt: r.try_it, kind: r.kind, status: r.status,
    website: r.website, repo: r.repo, docs: r.docs, foundVia: r.found_via, foundNote: r.found_note,
    features: r.features, body: r.body, strengths: r.strengths, limitations: r.limitations,
    alternatives: r.alternatives, license: r.license, language: r.language,
    createdAt: r.created_at, publishedAt: r.published_at, updatedAt: r.updated_at,
    tags: r.tags ? r.tags.split(',').sort() : [],
    logoUrl: r.logo_url, logo: r.logo_at ? Date.parse(r.logo_at).toString(36) : null,
    votes: { up: Number(r.up), down: Number(r.down) },
  };
}

function uniqueSlug(name: string, excludeId?: number) {
  const base = slugify(name);
  let slug = base;
  for (let i = 2; ; i++) {
    const hit = getDb().prepare('SELECT id FROM tools WHERE slug = ?').get(slug) as { id: number } | undefined;
    if (!hit || hit.id === excludeId) return slug;
    slug = `${base}-${i}`;
  }
}

function setTags(id: number, tags: string[]) {
  const d = getDb();
  d.prepare('DELETE FROM tool_tags WHERE tool_id = ?').run(id);
  const insert = d.prepare('INSERT OR IGNORE INTO tool_tags (tool_id, tag) VALUES (?, ?)');
  for (const tag of tags.map(normalizeTag).filter(Boolean).slice(0, 8)) insert.run(id, tag);
}

const detailValues = (input: ToolInput) => detailFields.map((f) => input[f] ?? '');

export function createTool(input: ToolInput, status: Status): Tool {
  const d = getDb();
  const ts = now();
  const result = d.prepare(
    `INSERT INTO tools (slug, name, tagline, description, replaces, use_when, try_it, kind, status,
       website, repo, docs, found_via, found_note, features, body, strengths, limitations, alternatives, license, language,
       logo_url, created_at, published_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  ).run(
    uniqueSlug(input.name), input.name, input.tagline, input.description, input.replaces, input.useWhen,
    input.tryIt, input.kind, status, input.website, input.repo, input.docs, input.foundVia ?? null,
    input.foundNote ?? null, ...detailValues(input), input.logoUrl ?? null, ts, status === 'published' ? ts : null, ts,
  );
  const id = Number(result.lastInsertRowid);
  setTags(id, input.tags);
  return getToolById(id)!;
}

export function updateTool(id: number, input: ToolInput): Tool | undefined {
  const existing = getToolById(id);
  if (!existing) return undefined;
  getDb().prepare(
    `UPDATE tools SET slug = ?, name = ?, tagline = ?, description = ?, replaces = ?, use_when = ?, try_it = ?,
       kind = ?, website = ?, repo = ?, docs = ?, features = ?, body = ?, strengths = ?, limitations = ?,
       alternatives = ?, license = ?, language = ?, logo_url = ?, updated_at = ? WHERE id = ?`,
  ).run(
    existing.name === input.name ? existing.slug : uniqueSlug(input.name, id), input.name, input.tagline,
    input.description, input.replaces, input.useWhen, input.tryIt, input.kind, input.website, input.repo,
    input.docs, ...detailValues(input), input.logoUrl ?? null, now(), id,
  );
  setTags(id, input.tags);
  return getToolById(id);
}

export function setStatus(id: number, status: Status) {
  getDb().prepare(
    `UPDATE tools SET status = ?, updated_at = ?,
       published_at = CASE WHEN ? = 'published' THEN coalesce(published_at, ?) ELSE published_at END
     WHERE id = ?`,
  ).run(status, now(), status, now(), id);
}

export function deleteTool(id: number) {
  getDb().prepare('DELETE FROM tools WHERE id = ?').run(id);
}

export function getToolById(id: number) {
  const r = getDb().prepare(`${SELECT} WHERE t.id = ?`).get(id) as Row | undefined;
  return r && toTool(r);
}

export function getPublishedBySlug(slug: string) {
  const r = getDb().prepare(`${SELECT} WHERE t.slug = ? AND t.status = 'published'`).get(slug) as Row | undefined;
  return r && toTool(r);
}

export type Query = { q?: string; tag?: string; kind?: Kind; limit?: number; offset?: number; order?: 'recent' | 'name' | 'random' | 'top' };

export function listPublished(query: Query = {}) {
  const where = [`t.status = 'published'`];
  const params: (string | number)[] = [];
  if (query.kind) { where.push('t.kind = ?'); params.push(query.kind); }
  if (query.tag) { where.push('EXISTS (SELECT 1 FROM tool_tags x WHERE x.tool_id = t.id AND x.tag = ?)'); params.push(normalizeTag(query.tag)); }
  if (query.q?.trim()) {
    const like = `%${query.q.trim().toLowerCase().replace(/[\\%_]/g, (c) => '\\' + c)}%`;
    where.push(`(lower(t.name) LIKE ? ESCAPE '\\' OR lower(t.tagline) LIKE ? ESCAPE '\\' OR lower(t.description) LIKE ? ESCAPE '\\'
      OR lower(t.replaces) LIKE ? ESCAPE '\\' OR EXISTS (SELECT 1 FROM tool_tags x WHERE x.tool_id = t.id AND x.tag LIKE ? ESCAPE '\\'))`);
    params.push(like, like, like, like, like);
  }
  const order = query.order === 'name' ? 'lower(t.name)'
    : query.order === 'random' ? 'random()'
    : query.order === 'top' ? 'up DESC, down ASC, t.published_at DESC, t.id DESC'
    : 't.published_at DESC, t.id DESC';
  const filter = `WHERE ${where.join(' AND ')}`;
  const { n } = getDb().prepare(`SELECT COUNT(*) AS n FROM tools t ${filter}`).get(...params) as { n: number };
  const rows = getDb()
    .prepare(`${SELECT} ${filter} ORDER BY ${order} LIMIT ? OFFSET ?`)
    .all(...params, query.limit ?? 24, query.offset ?? 0) as Row[];
  return { total: n, tools: rows.map(toTool) };
}

export function listByStatus(status: Status) {
  return (getDb().prepare(`${SELECT} WHERE t.status = ? ORDER BY t.updated_at DESC`).all(status) as Row[]).map(toTool);
}

export function related(tool: Tool, limit = 4) {
  if (!tool.tags.length) return [];
  const rows = getDb().prepare(
    `${SELECT} WHERE t.status = 'published' AND t.id != ?
       AND t.id IN (SELECT tool_id FROM tool_tags WHERE tag IN (${tool.tags.map(() => '?').join(',')}))
     ORDER BY (SELECT COUNT(*) FROM tool_tags WHERE tool_id = t.id AND tag IN (${tool.tags.map(() => '?').join(',')})) DESC, random()
     LIMIT ?`,
  ).all(tool.id, ...tool.tags, ...tool.tags, limit) as Row[];
  return rows.map(toTool);
}

export function tagCounts() {
  return getDb().prepare(
    `SELECT tag, COUNT(*) AS count FROM tool_tags JOIN tools ON tools.id = tool_id
     WHERE tools.status = 'published' GROUP BY tag ORDER BY count DESC, tag`,
  ).all() as { tag: string; count: number }[];
}

export function siteStats() {
  const d = getDb();
  const since = new Date(Date.now() - 30 * 86_400_000).toISOString();
  const t = d.prepare(
    `SELECT COUNT(*) AS total, coalesce(SUM(kind = 'gem'), 0) AS gems, coalesce(SUM(kind = 'new'), 0) AS fresh,
       coalesce(SUM(published_at >= ?), 0) AS recent
     FROM tools WHERE status = 'published'`,
  ).get(since) as { total: number; gems: number; fresh: number; recent: number };
  const { topics } = d.prepare(
    `SELECT COUNT(DISTINCT tag) AS topics FROM tool_tags JOIN tools ON tools.id = tool_id WHERE tools.status = 'published'`,
  ).get() as { topics: number };
  const { pending } = d.prepare(`SELECT COUNT(*) AS pending FROM tools WHERE status = 'pending'`).get() as { pending: number };
  return { ...t, topics, pending };
}

/** A gem that changes once a week, the same for every visitor. */
export function featuredGem() {
  const ids = (getDb().prepare(`SELECT id FROM tools WHERE status = 'published' AND kind = 'gem' ORDER BY id`).all() as { id: number }[]).map((r) => r.id);
  if (!ids.length) return undefined;
  const week = Math.floor(Date.now() / (7 * 86_400_000));
  return getToolById(ids[week % ids.length]);
}

/** Every URL and slug already known (any status), so the scanner never re-suggests a rejected tool. */
export function knownIdentifiers() {
  const rows = getDb().prepare('SELECT slug, website, repo FROM tools').all() as {
    slug: string; website: string | null; repo: string | null;
  }[];
  const urls = new Set<string>();
  const slugs = new Set<string>();
  for (const r of rows) {
    slugs.add(r.slug);
    for (const u of [r.website, r.repo]) if (u) urls.add(normalizeUrl(u));
  }
  return { urls, slugs };
}

export type ScanSource = 'scanner' | 'codex';

export type ScanRun = {
  id: number; source: ScanSource; started_at: string; finished_at: string | null;
  candidates: number; suggested: number; error: string | null;
};

export function startScan(source: ScanSource = 'scanner') {
  return Number(getDb().prepare('INSERT INTO scan_runs (started_at, source) VALUES (?, ?)').run(now(), source).lastInsertRowid);
}

export function getScan(id: number) {
  return getDb().prepare('SELECT * FROM scan_runs WHERE id = ?').get(id) as ScanRun | undefined;
}

/** The newest unfinished run of this source that started within the last `withinMinutes`, if any. */
export function activeScan(source: ScanSource, withinMinutes: number) {
  const since = new Date(Date.now() - withinMinutes * 60_000).toISOString();
  return getDb().prepare('SELECT * FROM scan_runs WHERE source = ? AND finished_at IS NULL AND started_at > ? ORDER BY id DESC LIMIT 1')
    .get(source, since) as ScanRun | undefined;
}

/** Name and links of every tool in any status, so a research run knows what to skip. */
export function catalogueLinks() {
  return getDb().prepare('SELECT name, status, website, repo FROM tools ORDER BY lower(name)').all() as {
    name: string; status: Status; website: string | null; repo: string | null;
  }[];
}

export function finishScan(id: number, candidates: number, suggested: number, error: string | null = null) {
  getDb().prepare('UPDATE scan_runs SET finished_at = ?, candidates = ?, suggested = ?, error = ? WHERE id = ?')
    .run(now(), candidates, suggested, error, id);
}

export function recentScans(limit = 10) {
  return getDb().prepare('SELECT * FROM scan_runs ORDER BY id DESC LIMIT ?').all(limit) as ScanRun[];
}

/** Slugs of every published tool, for linking alternatives that are also in the catalogue. */
export function publishedSlugs() {
  return new Set((getDb().prepare(`SELECT slug FROM tools WHERE status = 'published'`).all() as { slug: string }[]).map((r) => r.slug));
}

// ───────────────── Logos ─────────────────

export function getLogoBySlug(slug: string) {
  return getDb().prepare(
    `SELECT l.mime, l.data, t.status FROM logos l JOIN tools t ON t.id = l.tool_id WHERE t.slug = ? AND l.data IS NOT NULL`,
  ).get(slug) as { mime: string; data: Uint8Array; status: Status } | undefined;
}

export function getLogoInfo(id: number) {
  return getDb().prepare('SELECT source, error, fetched_at, data IS NOT NULL AS found FROM logos WHERE tool_id = ?').get(id) as
    { source: string | null; error: string | null; fetched_at: string; found: number } | undefined;
}

export type FetchedLogo = { mime: string; data: Uint8Array; source: string };

/** Stores a fetched logo, or records a failed attempt so it isn't retried on every start. */
export function saveLogo(id: number, logo: FetchedLogo | { error: string }) {
  const found = 'data' in logo;
  getDb().prepare(
    `INSERT INTO logos (tool_id, mime, data, source, error, fetched_at) VALUES (?, ?, ?, ?, ?, ?)
     ON CONFLICT (tool_id) DO UPDATE SET mime = excluded.mime, data = excluded.data, source = excluded.source,
       error = excluded.error, fetched_at = excluded.fetched_at`,
  ).run(id, found ? logo.mime : null, found ? logo.data : null, found ? logo.source : null, found ? null : logo.error.slice(0, 300), now());
}

/** Tools whose logo has never been looked up, failed a while ago, or is due a refresh. */
export function toolsNeedingLogos(retryFailedAfterDays = 7, refreshAfterDays = 30) {
  const failed = new Date(Date.now() - retryFailedAfterDays * 86_400_000).toISOString();
  const stale = new Date(Date.now() - refreshAfterDays * 86_400_000).toISOString();
  return (getDb().prepare(
    `SELECT t.id FROM tools t LEFT JOIN logos l ON l.tool_id = t.id
     WHERE t.status != 'rejected' AND (l.tool_id IS NULL
       OR (l.data IS NULL AND l.fetched_at < ?) OR (l.data IS NOT NULL AND l.fetched_at < ?))
     ORDER BY t.status = 'published' DESC, t.id`,
  ).all(failed, stale) as { id: number }[]).map((r) => r.id);
}

// ───────────────── Recommendations ─────────────────

export type VoteValue = 1 | -1;

/** A random per-install salt, so stored network hashes can't be reversed by hashing every IPv4 address. */
export function voteSalt() {
  const d = getDb();
  const read = () => (d.prepare(`SELECT value FROM meta WHERE key = 'vote_salt'`).get() as { value: string } | undefined)?.value;
  const existing = read();
  if (existing) return existing;
  d.prepare(`INSERT OR IGNORE INTO meta (key, value) VALUES ('vote_salt', ?)`).run(Buffer.from(crypto.getRandomValues(new Uint8Array(32))).toString('hex'));
  return read()!;
}

export function voteTally(toolId: number) {
  return getDb().prepare(
    'SELECT coalesce(SUM(value = 1), 0) AS up, coalesce(SUM(value = -1), 0) AS down FROM votes WHERE tool_id = ?',
  ).get(toolId) as { up: number; down: number };
}

export function getVote(toolId: number, voter: string): VoteValue | 0 {
  const r = getDb().prepare('SELECT value FROM votes WHERE tool_id = ? AND voter = ?').get(toolId, voter) as { value: VoteValue } | undefined;
  return r?.value ?? 0;
}

/** How many other voters on this network have already voted on this tool. */
export function votersOnNetwork(toolId: number, ipHash: string, exceptVoter: string) {
  const { n } = getDb().prepare('SELECT COUNT(*) AS n FROM votes WHERE tool_id = ? AND ip_hash = ? AND voter != ?')
    .get(toolId, ipHash, exceptVoter) as { n: number };
  return n;
}

/** Records, changes or (with 0) removes a visitor's vote. */
export function setVote(toolId: number, voter: string, value: VoteValue | 0, ipHash: string) {
  const d = getDb();
  if (value === 0) d.prepare('DELETE FROM votes WHERE tool_id = ? AND voter = ?').run(toolId, voter);
  else d.prepare(
    `INSERT INTO votes (tool_id, voter, value, ip_hash, created_at) VALUES (?, ?, ?, ?, ?)
     ON CONFLICT (tool_id, voter) DO UPDATE SET value = excluded.value, ip_hash = excluded.ip_hash`,
  ).run(toolId, voter, value, ipHash, now());
}

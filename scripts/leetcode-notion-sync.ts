import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const NOTION_API = 'https://api.notion.com/v1';
const NOTION_VERSION = '2026-12-01';
const PROBLEM_FOLDER = /^\d+-([a-z0-9-]+)$/;
const ZERO_SHA = /^0+$/;

type UnknownRecord = Readonly<Record<string, unknown>>;

interface SyncConfig {
  readonly token: string;
  readonly dataSourceId: string;
  readonly beforeSha: string;
  readonly afterSha: string;
}

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === 'object' && value !== null;
}

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required env var ${name}`);
  return value;
}

export function extractProblemSlugs(paths: readonly string[]): string[] {
  const slugs = new Set<string>();
  for (const path of paths) {
    const [folder, ...rest] = path.split('/');
    if (rest.length === 0) continue;
    const match = PROBLEM_FOLDER.exec(folder);
    if (match) slugs.add(match[1]);
  }
  return [...slugs];
}

function listChangedFiles(beforeSha: string, afterSha: string): string[] {
  const args = ZERO_SHA.test(beforeSha)
    ? ['ls-tree', '-r', '--name-only', afterSha]
    : ['diff', '--name-only', '--diff-filter=ACMR', beforeSha, afterSha];
  return execFileSync('git', args, { encoding: 'utf8' }).split('\n').filter(Boolean);
}

async function notionRequest(
  config: SyncConfig,
  method: 'POST' | 'PATCH',
  path: string,
  body: UnknownRecord,
): Promise<unknown> {
  const response = await fetch(`${NOTION_API}${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${config.token}`,
      'Notion-Version': NOTION_VERSION,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    throw new Error(`Notion ${method} ${path} failed: ${response.status} ${await response.text()}`);
  }
  return response.json();
}

// query replies carry only the title property, so the filter itself must be exact
function exactLinkFilter(slug: string): UnknownRecord {
  return {
    or: [
      { property: 'Link', url: { contains: `problems/${slug}/` } },
      { property: 'Link', url: { ends_with: `problems/${slug}` } },
    ],
  };
}

async function findRowIds(config: SyncConfig, slug: string): Promise<string[]> {
  const body = await notionRequest(config, 'POST', `/data_sources/${config.dataSourceId}/query`, {
    filter: exactLinkFilter(slug),
  });
  if (!isRecord(body) || !Array.isArray(body.results)) {
    console.warn(`Unexpected query reply, keys: ${isRecord(body) ? Object.keys(body).join(', ') : typeof body}`);
    return [];
  }
  const ids = body.results.filter(isRecord).map((row) => row.id).filter((id) => typeof id === 'string');
  console.log(`Query for ${slug} returned ${ids.length} row(s).`);
  return ids;
}

async function markDone(config: SyncConfig, pageId: string): Promise<void> {
  await notionRequest(config, 'PATCH', `/pages/${pageId}`, {
    properties: { Status: { status: { name: 'Done' } } },
  });
}

async function main(): Promise<void> {
  const config: SyncConfig = {
    token: requireEnv('NOTION_TOKEN'),
    dataSourceId: requireEnv('NOTION_DSA_DATA_SOURCE_ID'),
    beforeSha: requireEnv('BEFORE_SHA'),
    afterSha: requireEnv('AFTER_SHA'),
  };
  const slugs = extractProblemSlugs(listChangedFiles(config.beforeSha, config.afterSha));
  if (slugs.length === 0) {
    console.log('No LeetCode problem folders changed; nothing to sync.');
    return;
  }
  for (const slug of slugs) {
    const rowIds = await findRowIds(config, slug);
    if (rowIds.length === 0) {
      console.warn(`No Notion tracker row with Link /problems/${slug}; skipped.`);
      continue;
    }
    for (const rowId of rowIds) {
      await markDone(config, rowId);
      console.log(`Marked ${slug} Done in Notion.`);
    }
  }
}

const isEntrypoint = process.argv[1] !== undefined
  && import.meta.url === pathToFileURL(resolve(process.argv[1])).href;

if (isEntrypoint) {
  main().catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : String(error));
    process.exit(1);
  });
}

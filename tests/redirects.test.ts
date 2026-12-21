import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as nodeModule from 'node:module';
import { existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { MERGED_PAGES } from '../src/data/mergedPages.ts';

// next.config.ts imports its data files without an extension (Next resolves
// them). Teach node's loader the same rule so the test can run the real
// `redirects()` and not a copy of its logic.
// registerHooks is Node 22.15+/24; the installed @types/node does not declare it yet.
type ResolveHook = (specifier: string, context: { parentURL?: string }, nextResolve: (s: string, c?: unknown) => unknown) => unknown;
const { registerHooks } = nodeModule as unknown as { registerHooks: (hooks: { resolve: ResolveHook }) => void };

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith('.') && context.parentURL && !/\.[a-z]+$/.test(specifier)) {
      const url = new URL(`${specifier}.ts`, context.parentURL);
      if (existsSync(fileURLToPath(url))) return nextResolve(url.href, context);
    }
    return nextResolve(specifier, context);
  },
});

type Rule = { source: string; destination: string; permanent?: boolean; statusCode?: number; has?: { type: string; value?: string }[] };

const config = (await import(pathToFileURL(new URL('../next.config.ts', import.meta.url).pathname).href)).default;
const rules: Rule[] = await config.redirects();

const bare = (p: string) => (p.length > 1 && p.endsWith('/') ? p.slice(0, -1) : p);

test('real redirects(): every merged URL, slash and bare, is permanent and goes to its canonical', () => {
  for (const [from, to] of Object.entries(MERGED_PAGES)) {
    for (const source of [from, bare(from)]) {
      const rule = rules.find((r) => r.source === source);
      assert.ok(rule, `no rule for ${source}`);
      assert.equal(rule.permanent, true, `${source} is not permanent`);
      assert.equal(bare(rule.destination), bare(to), `${source} goes to ${rule.destination}, expected ${to}`);
    }
  }
});

test('real redirects(): no rule lands on another redirecting URL (one hop)', () => {
  // Host-conditional rules (www) never fire on the apex, so they cannot be a second hop.
  const sources = new Set(rules.filter((r) => !r.has).map((r) => r.source));
  for (const r of rules) {
    if (/^https?:/.test(r.destination) || r.destination.includes(':')) continue; // external or pattern
    assert.ok(!sources.has(r.destination), `${r.source} -> ${r.destination} is itself redirected`);
  }
});

test('real redirects(): no merged URL is the destination of any rule', () => {
  const merged = new Set(Object.keys(MERGED_PAGES).flatMap((p) => [p, bare(p)]));
  for (const r of rules) assert.ok(!merged.has(r.destination), `${r.source} -> ${r.destination} lands on a merged page`);
});

test('real redirects(): the www host rules come FIRST, are 301 (not 308) and go to the apex keeping the path', () => {
  const www = rules.slice(0, 3);
  assert.deepEqual(www.map((r) => r.source), ['/', '/:path+/', '/:path*']);
  for (const r of www) {
    assert.deepEqual(r.has, [{ type: 'host', value: 'www.zasyasolutions.com' }]);
    assert.equal(r.statusCode, 301);
    assert.equal(r.permanent, undefined, 'permanent would give 308');
  }
  assert.deepEqual(www.map((r) => r.destination), [
    'https://zasyasolutions.com/',
    'https://zasyasolutions.com/:path+/',
    'https://zasyasolutions.com/:path*',
  ]);
  const hostRules = rules.filter((r) => r.has?.some((h) => h.type === 'host'));
  assert.equal(hostRules.length, 3, 'only the www rules match by host');
});

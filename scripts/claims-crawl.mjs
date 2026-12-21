#!/usr/bin/env node
/**
 * T-28783 / T-28863 claims crawl. After `next build`:
 *   node scripts/claims-crawl.mjs [out.csv]
 *
 * Lists every number and AI claim in the built site, per URL and per surface,
 * and classifies it. Exit 1 when any number is UNMAPPED, i.e. matches no class
 * in claims-lib.mjs, which is what "no number without a register row" means in
 * practice. CI runs this after the build (see .gitlab-ci.yml, job claims_crawl).
 *
 * Surfaces (T-28863): body text, <title> + meta description/keywords/twitter
 * (meta), og tags (og), img alt (alt), aria-label (aria), JSON-LD string values
 * (jsonld), and the built /llms.txt (llms). The layout.tsx keywords are the
 * <meta name="keywords"> of every page.
 *
 * Classes and their rules live in claims-lib.mjs; exact (page, token) pairs in
 * claims-allowlist.mjs. "AI claims" are listed (kind=ai) for the owner; rewording
 * them waits for the approved positioning doc, so they never fail the run.
 */
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { scanHtml, scanText } from './claims-lib.mjs';

const root = new URL('..', import.meta.url).pathname;
const appDir = join(root, '.next/server/app');
const out = process.argv[2];
if (!existsSync(appDir)) { console.error('No build found at .next/server/app. Run `npm run build` first.'); process.exit(2); }
const files = [];
(function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else if (p.endsWith('.html')) files.push(p); } })(appDir);

const rows = [];
for (const f of files) {
  const page = '/' + relative(appDir, f).replace(/index\.html$/, '').replace(/\.html$/, '/').replace(/\/\/$/, '/');
  if (/^\/(_global-error|_not-found)\/$/.test(page)) continue;
  rows.push(...scanHtml(page, readFileSync(f, 'utf8')));
}
// llms.txt is a route, not a page: its built body sits beside the pages.
const llms = join(appDir, 'llms.txt.body');
if (!existsSync(llms)) { console.error('Built llms.txt not found at ' + llms); process.exit(2); }
rows.push(...scanText('/llms.txt', 'llms', readFileSync(llms, 'utf8').replace(/\s+/g, ' ')));

const q = (s) => '"' + String(s).replace(/"/g, '""') + '"';
if (out) writeFileSync(out, 'url,surface,kind,claim,context,class\n' + rows.map((r) => r.map(q).join(',')).join('\n') + '\n');
const by = {}; for (const r of rows) by[r[5]] = (by[r[5]] ?? 0) + 1;
console.log(`pages: ${files.length}; rows: ${rows.length}`, by);
const bad = rows.filter((r) => r[5] === 'UNMAPPED');
for (const r of bad) console.log(`UNMAPPED ${r[0]}  [${r[1]}]  ${r[3]}  …${r[4]}…`);
process.exit(bad.length ? 1 : 0);

#!/usr/bin/env node
/**
 * T-28775 crawl check, run after `next build`:
 *   node scripts/check-merged-links.mjs
 *
 * AC2: no merged URL in the sitemaps, every canonical still prerendered.
 * AC3: no built page links to a merged (redirecting) URL.
 * AC4: canonical pages have unique <title> (<=60) and description (<=160).
 *
 * Reads the merged list from src/data/mergedPages.ts (single source) and the
 * HTML Next wrote under .next/server/app. Exit 1 on any failure.
 */
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const src = readFileSync(join(root, 'src/data/mergedPages.ts'), 'utf8');
const pairs = [...src.matchAll(/^\s*'(\/[^']+\/)':\s*'(\/[^']+\/)',/gm)].map((m) => [m[1], m[2]]);
if (pairs.length !== 13) throw new Error(`expected 13 merged pages, parsed ${pairs.length}`);
const merged = new Set(pairs.map((p) => p[0]));
const canon = [...new Set(pairs.map((p) => p[1]))];

const appDir = join(root, '.next/server/app');
const htmlFiles = [];
(function walk(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith('.html')) htmlFiles.push(p);
  }
})(appDir);

const norm = (h) => {
  try {
    const u = new URL(h, 'https://zasyasolutions.com');
    if (u.hostname !== 'zasyasolutions.com') return null;
    return u.pathname.endsWith('/') ? u.pathname : u.pathname + '/';
  } catch {
    return null;
  }
};

const problems = [];
const metaOf = {};
for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const page = '/' + relative(appDir, file).replace(/index\.html$/, '').replace(/\.html$/, '/').replace(/\/\/$/, '/');
  for (const m of html.matchAll(/<a\b[^>]*?\bhref="([^"]+)"/g)) {
    const n = norm(m[1].replace(/&amp;/g, '&'));
    if (n && merged.has(n)) problems.push(`link  ${page} -> ${m[1]}`);
  }
  if (canon.includes(page)) {
    const title = (html.match(/<title>([^<]*)<\/title>/) ?? [])[1];
    const desc = (html.match(/<meta name="description" content="([^"]*)"/) ?? [])[1];
    metaOf[page] = { title, desc };
  }
  if (merged.has(page)) problems.push(`built ${page} was prerendered (should only redirect)`);
}

for (const c of canon) {
  if (!metaOf[c]) problems.push(`canonical ${c} not prerendered`);
}
const titles = new Map();
for (const [page, { title, desc }] of Object.entries(metaOf)) {
  if (!title || title.length > 60) problems.push(`title  ${page}: ${title?.length ?? 'missing'} chars`);
  if (!desc || desc.length > 160) problems.push(`desc   ${page}: ${desc?.length ?? 'missing'} chars`);
  if (titles.has(title)) problems.push(`title  ${page} duplicates ${titles.get(title)}`);
  titles.set(title, page);
}

// Sitemaps: static (next-sitemap) lives in public/, server one is a route.
for (const f of ['public/sitemap.xml', 'public/sitemap-0.xml']) {
  const p = join(root, f);
  if (!existsSync(p)) continue;
  const xml = readFileSync(p, 'utf8');
  for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const n = norm(m[1]);
    if (n && merged.has(n)) problems.push(`sitemap ${f} lists ${m[1]}`);
  }
  // public/sitemap.xml is only the index; the URL list is sitemap-0.xml.
  if (f.endsWith('sitemap-0.xml'))
    for (const c of canon) if (!xml.includes(`https://zasyasolutions.com${c}`)) problems.push(`sitemap ${f} missing canonical ${c}`);
}

console.log(`pages scanned: ${htmlFiles.length}; merged: ${merged.size}; canonicals: ${canon.length}`);
if (problems.length) {
  console.log(problems.join('\n'));
  console.log(`FAIL: ${problems.length} problem(s)`);
  process.exit(1);
}
console.log('OK');

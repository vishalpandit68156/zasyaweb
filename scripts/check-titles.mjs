#!/usr/bin/env node
/**
 * Title gate: every sitemap URL renders a `<title>` of 60 characters or fewer,
 * and no two URLs share one.
 *
 *   node scripts/check-titles.mjs                         # against `npm run start`
 *   node scripts/check-titles.mjs https://zasyasolutions.com
 *
 * ── Why it reads rendered HTML ──────────────────────────────────────────────
 *
 * A `<title>` is assembled from four places: the root template in
 * `src/app/layout.tsx` (which adds " — Zasya Solutions", 18 characters), a
 * `seoTitle` in `src/data`, a literal in a route's `pageMeta()`, and for
 * WordPress posts the REST headline unless `INSIGHT_SEO_TITLES` overrides it.
 * A source-level check would have to re-implement that resolution and would
 * miss the WordPress half entirely. The 2026-09 SEO audit found 26 titles over
 * 60 and one duplicate pair; the page is the only place they all meet.
 *
 * Sitemap `<loc>`s are production URLs, so their origin is swapped for the
 * target's. Four requests at a time — the target is one PM2 process.
 */
const BASE = (process.argv[2] || 'http://localhost:3000').replace(/\/$/, '');
const MAX = 60;
const CONCURRENCY = 4;

const decode = (s) =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;|&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');

const localise = (u) => BASE + new URL(u).pathname;

async function locs(path) {
  const res = await fetch(BASE + path);
  if (!res.ok) throw new Error(`${path} → ${res.status}`);
  return [...(await res.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

async function allUrls() {
  const index = await locs('/sitemap.xml');
  const children = index.filter((u) => u.endsWith('.xml'));
  const pages = index.filter((u) => !u.endsWith('.xml'));
  for (const child of children) pages.push(...(await locs(new URL(child).pathname)));
  return [...new Set(pages)];
}

const urls = await allUrls();
const results = [];
for (let i = 0; i < urls.length; i += CONCURRENCY) {
  const batch = urls.slice(i, i + CONCURRENCY);
  results.push(
    ...(await Promise.all(
      batch.map(async (u) => {
        const res = await fetch(localise(u));
        const html = await res.text();
        const m = html.match(/<title>([^<]*)<\/title>/);
        return { url: u, status: res.status, title: m ? decode(m[1]).trim() : null };
      }),
    )),
  );
}

const fail = [];
const byTitle = new Map();
for (const r of results) {
  if (r.status !== 200) fail.push(`${r.status}  ${r.url}`);
  else if (!r.title) fail.push(`no <title>  ${r.url}`);
  else {
    if (r.title.length > MAX) fail.push(`${r.title.length} chars  ${r.url}\n    ${r.title}`);
    byTitle.set(r.title, [...(byTitle.get(r.title) || []), r.url]);
  }
}
for (const [title, list] of byTitle) {
  if (list.length > 1) fail.push(`duplicate "${title}"\n    ${list.join('\n    ')}`);
}

console.log(`${results.length} URLs checked against ${BASE}`);
if (fail.length) {
  console.error(`\n${fail.length} problem(s):\n\n${fail.join('\n')}`);
  process.exit(1);
}
console.log(`All titles ≤ ${MAX} characters and unique.`);

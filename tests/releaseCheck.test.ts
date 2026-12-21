import { test } from 'node:test';
import assert from 'node:assert/strict';

// T-29121: the pure parts of scripts/release-check.mjs, on fixtures. The build, the
// server and the browser are not tested here; the command itself is the test of those.
const lib = await import('../scripts/release-check-lib.mjs');
const {
  routesForFiles, parseMap, checkHops, followRedirects, extractJsonLdTypes, checkJsonLd,
  extractInternalLinks, evaluateLinks, formatReport, overallOk, CURATED_PAGES,
} = lib;

const MERGED = { '/services/old/': '/services/new/', '/solutions/x/': '/services/new/' };

test('routesForFiles: curated pages and merged targets are always in', () => {
  const r = routesForFiles([], MERGED);
  for (const p of CURATED_PAGES) assert.ok(r.pages.includes(p), p);
  assert.ok(r.pages.includes('/services/new/'));
  assert.equal(r.pages.includes('/services/old/'), false, 'a merged source is a redirect, not a page');
});

test('routesForFiles: page and data files map to their routes; others are listed as unmapped', () => {
  const r = routesForFiles(
    ['src/app/team/page.tsx', 'src/app/page.tsx', 'src/data/about.ts', 'src/components/ContactForm.tsx',
     'src/app/services/[slug]/page.tsx', 'scripts/foo.mjs', 'src/lib/unknown.ts'],
    MERGED,
  );
  for (const p of ['/team/', '/', '/about/', '/contact/', '/services/']) assert.ok(r.pages.includes(p), p);
  assert.deepEqual(r.unmapped.sort(), ['src/lib/unknown.ts'], 'scripts/ files add no route and are not unmapped');
});

test('routesForFiles: list is sorted and unique', () => {
  const r = routesForFiles(['src/app/page.tsx', 'src/app/page.tsx'], MERGED);
  assert.deepEqual(r.pages, [...new Set(r.pages)].sort());
});

test('parseMap reads quoted path pairs and ignores comments', () => {
  const src = `export const M = {\n  // c\n  '/a/': '/b/',\n  '/c': '/d/', // x\n};`;
  assert.deepEqual(parseMap(src), { '/a/': '/b/', '/c': '/d/' });
});

test('checkHops: one 301 hop to a 200 target passes', () => {
  const hops = [{ url: '/a/', status: 301, location: '/b/' }, { url: '/b/', status: 200 }];
  assert.deepEqual(checkHops('/a/', '/b/', hops), { ok: true });
});

test('checkHops: two hops fails and names the chain', () => {
  const hops = [
    { url: '/a/', status: 301, location: '/m/' },
    { url: '/m/', status: 301, location: '/b/' },
    { url: '/b/', status: 200 },
  ];
  const r = checkHops('/a/', '/b/', hops);
  assert.equal(r.ok, false);
  assert.match(r.reason, /2 hops/);
  assert.match(r.reason, /\/a\/ -> \/m\/ -> \/b\//);
});

test('checkHops: wrong target, non-301 status, dead target all fail', () => {
  assert.equal(checkHops('/a/', '/b/', [{ url: '/a/', status: 301, location: '/z/' }, { url: '/z/', status: 200 }]).ok, false);
  assert.match(checkHops('/a/', '/b/', [{ url: '/a/', status: 302, location: '/b/' }, { url: '/b/', status: 200 }]).reason, /302/);
  assert.equal(checkHops('/a/', '/b/', [{ url: '/a/', status: 308, location: '/b/' }, { url: '/b/', status: 200 }]).ok, true, '308 is what next sends for permanent');
  assert.match(checkHops('/a/', '/b/', [{ url: '/a/', status: 301, location: '/b/' }, { url: '/b/', status: 404 }]).reason, /404/);
  assert.match(checkHops('/a/', '/b/', [{ url: '/a/', status: 200 }]).reason, /not a redirect|200/);
});

test('checkHops: absolute apex Location compares by path', () => {
  const hops = [{ url: '/a/', status: 301, location: 'https://zasyasolutions.com/b/' }, { url: '/b/', status: 200 }];
  assert.equal(checkHops('/a/', '/b/', hops).ok, true);
});

test('followRedirects walks a fake fetch and stops at a non-redirect or the cap', async () => {
  const table: Record<string, { status: number; location?: string }> = {
    '/a/': { status: 301, location: '/m/' }, '/m/': { status: 308, location: '/b/' }, '/b/': { status: 200 },
    '/loop/': { status: 301, location: '/loop/' },
  };
  const f = async (p: string) => table[p] ?? { status: 404 };
  const hops = await followRedirects(f, '/a/');
  assert.deepEqual(hops.map((h: { status: number }) => h.status), [301, 308, 200]);
  const loop = await followRedirects(f, '/loop/', 5);
  assert.equal(loop.length, 5);
});

const ld = (obj: unknown) => `<script type="application/ld+json">${JSON.stringify(obj)}</script>`;

test('extractJsonLdTypes flattens @graph, arrays and multiple blocks', () => {
  const html = ld({ '@context': 'x', '@graph': [{ '@type': 'Service' }, { '@type': ['Organization', 'Thing'] }] }) +
    ld([{ '@type': 'BreadcrumbList' }]) + ld({ '@type': 'FAQPage' });
  assert.deepEqual(extractJsonLdTypes(html).sort(), ['BreadcrumbList', 'FAQPage', 'Organization', 'Service', 'Thing']);
});

test('checkJsonLd: required, forbidden and exact-count rules', () => {
  const good = ld({ '@type': 'Service' }) + ld({ '@type': 'BreadcrumbList' });
  assert.deepEqual(checkJsonLd(good, { required: ['Service', 'BreadcrumbList'], forbidden: ['FAQPage'] }), []);
  const bad = ld({ '@type': 'BreadcrumbList' }) + ld({ '@type': 'FAQPage' });
  const f = checkJsonLd(bad, { required: ['Service', 'BreadcrumbList'], forbidden: ['FAQPage'] });
  assert.equal(f.length, 2);
  assert.ok(f.some((x: string) => /missing Service/.test(x)));
  assert.ok(f.some((x: string) => /FAQPage/.test(x)));
  const twice = ld({ '@type': 'Organization' }) + ld({ '@type': 'Organization' });
  assert.match(checkJsonLd(twice, { exactly: { Organization: 1 } })[0], /Organization.*2/);
  assert.deepEqual(checkJsonLd(ld({ '@type': 'Organization' }), { exactly: { Organization: 1 } }), []);
});

test('extractInternalLinks: internal paths only, no files, no fragments, deduped', () => {
  const html = `<a href="/a/">x</a><a href="/a/#top">x</a><a href="https://zasyasolutions.com/b/">x</a>
    <a href="https://other.com/c/">x</a><a href="mailto:a@b.c">x</a><a href="/file.pdf">x</a><a href="/_next/x.css">x</a>
    <a href="tel:1">x</a><a href="#frag">x</a><a href="/q/?x=1">x</a>`;
  assert.deepEqual(extractInternalLinks(html).sort(), ['/a/', '/b/', '/q/?x=1']);
});

test('evaluateLinks: 404 and redirect chains are failures, a single redirect is only counted', () => {
  const results = {
    '/ok/': [{ url: '/ok/', status: 200 }],
    '/one/': [{ url: '/one/', status: 308, location: '/ok/' }, { url: '/ok/', status: 200 }],
    '/dead/': [{ url: '/dead/', status: 404 }],
    '/chain/': [{ url: '/chain/', status: 301, location: '/m/' }, { url: '/m/', status: 301, location: '/ok/' }, { url: '/ok/', status: 200 }],
  };
  const r = evaluateLinks(results, { '/dead/': ['/p/'] });
  assert.equal(r.checked, 4);
  assert.equal(r.redirects, 1);
  assert.deepEqual(r.notFound, [{ url: '/dead/', status: 404, from: ['/p/'] }]);
  assert.equal(r.chains.length, 1);
  assert.equal(r.chains[0].url, '/chain/');
  assert.equal(r.failures.length, 2);
});

test('formatReport: one line per check, counts, failures and shots; overallOk follows the checks', () => {
  const checks = [
    { name: 'Build', ok: true, summary: 'built in 40s' },
    { name: '301 map', ok: false, summary: '1 of 78 failed', failures: ['/a/ : 2 hops'] },
    { name: 'Claims', ok: true, summary: '13 UNMAPPED (known)' },
  ];
  const md = formatReport({ checks, shots: ['release-check-out/shots/home-390.png'], pages: ['/', '/a/'], date: '2026-11-24' });
  assert.match(md, /PASS\s+Build/);
  assert.match(md, /FAIL\s+301 map/);
  assert.match(md, /- \/a\/ : 2 hops/);
  assert.match(md, /release-check-out\/shots\/home-390\.png/);
  assert.match(md, /Result: FAIL/);
  assert.equal(overallOk(checks), false);
  assert.equal(overallOk([checks[0], checks[2]]), true);
  assert.match(formatReport({ checks: [checks[0]], shots: [], pages: [], date: 'd' }), /Result: PASS/);
});

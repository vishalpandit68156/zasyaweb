#!/usr/bin/env node
/**
 * T-29121 release test pack. One command:
 *   npm run release-check [-- --no-build] [-- --pages /a/,/b/] [-- --base origin/release/x]
 *
 * Builds the release as the live deploy does (NEXT_PUBLIC_ALLOW_INDEXING=true next build +
 * next-sitemap), starts it on a free local port, checks the pages the release changed and
 * writes release-check-out/report.md plus screenshots. Exit 1 when any check fails.
 * The server is killed in a finally block, always. Nothing leaves the machine: GA4 is a
 * stub in the page and the contact API is intercepted by the browser (page.route).
 *
 * Playwright: the repo's own if installed, else PLAYWRIGHT_PATH (a package directory).
 */
import { execFile, spawn } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { createServer } from 'node:net';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import {
  checkHops, checkJsonLd, evaluateLinks, extractInternalLinks, followRedirects, formatReport,
  overallOk, parseMap, routesForFiles,
} from './release-check-lib.mjs';

const root = new URL('..', import.meta.url).pathname;
const OUT = join(root, 'release-check-out');
const SHOTS = join(OUT, 'shots');
const args = process.argv.slice(2);
const flag = (n) => args.includes(n);
const opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const BASE_REF = opt('--base', 'origin/release/story-302-connect-the-dots');
const WIDTHS = [1440, 768, 390];
const PARALLEL = 2;

const checks = [];
const shots = [];
let pagesChecked = [];
const log = (m) => console.log(`[release-check] ${m}`);
const sh = (cmd, a, o = {}) => new Promise((res) => {
  execFile(cmd, a, { cwd: root, maxBuffer: 64 * 1024 * 1024, ...o }, (err, stdout, stderr) => res({ code: err ? (err.code ?? 1) : 0, stdout, stderr }));
});
const runLive = (cmd, a, env) => new Promise((res) => {
  const p = spawn(cmd, a, { cwd: root, env: { ...process.env, ...env }, stdio: ['ignore', 'inherit', 'inherit'] });
  p.on('exit', (c) => res(c ?? 1));
});
const freePort = () => new Promise((res) => { const s = createServer(); s.listen(0, '127.0.0.1', () => { const { port } = s.address(); s.close(() => res(port)); }); });
const add = (c) => { checks.push(c); log(`${c.ok ? 'PASS' : 'FAIL'} ${c.name}: ${c.summary}`); };
async function pool(items, n, fn) {
  const q = [...items]; const out = [];
  await Promise.all(Array.from({ length: n }, async () => { for (let it; (it = q.shift()) !== undefined;) out.push(await fn(it)); }));
  return out;
}

async function loadPlaywright() {
  const req = createRequire(join(root, 'package.json'));
  for (const spec of [() => req.resolve('playwright'), () => process.env.PLAYWRIGHT_PATH && req.resolve(process.env.PLAYWRIGHT_PATH)]) {
    try { const p = spec(); if (p) { const m = await import(pathToFileURL(p).href); return m.chromium ? m : m.default; } } catch { /* next */ }
  }
  return null;
}

async function main() {
  rmSync(OUT, { recursive: true, force: true });
  mkdirSync(SHOTS, { recursive: true });
  const t0 = Date.now();

  // ---- pages -------------------------------------------------------------
  const merged = parseMap(readFileSync(join(root, 'src/data/mergedPages.ts'), 'utf8'));
  const retired = parseMap(readFileSync(join(root, 'src/data/retiredPosts.ts'), 'utf8'));
  let pages; let unmapped = [];
  const pagesArg = opt('--pages');
  if (pagesArg) pages = pagesArg.split(',').map((p) => p.trim()).filter(Boolean);
  else {
    const d = await sh('git', ['diff', '--name-only', `${BASE_REF}...HEAD`]);
    if (d.code !== 0) throw new Error(`git diff against ${BASE_REF} failed: ${d.stderr.trim()}`);
    ({ pages, unmapped } = routesForFiles(d.stdout.split('\n').filter(Boolean), merged));
  }
  pagesChecked = pages;
  log(`${pages.length} pages to check${pagesArg ? ' (--pages override)' : ` against ${BASE_REF}`}`);

  // ---- 1. build ----------------------------------------------------------
  if (flag('--no-build')) {
    add({ name: 'Build', ok: existsSync(join(root, '.next/BUILD_ID')), summary: '--no-build: reusing the existing .next (not rebuilt)' });
  } else {
    const env = { NEXT_PUBLIC_ALLOW_INDEXING: 'true', NEXT_TELEMETRY_DISABLED: '1' };
    const b0 = Date.now();
    const c1 = await runLive('npx', ['next', 'build'], env);
    const c2 = c1 === 0 ? await runLive('npx', ['next-sitemap'], env) : c1;
    add({ name: 'Build', ok: c2 === 0, summary: `next build + next-sitemap ${c2 === 0 ? 'ok' : `failed (exit ${c2})`} in ${Math.round((Date.now() - b0) / 1000)}s`,
      failures: c2 === 0 ? undefined : ['build failed, see the console output above'] });
    if (c2 !== 0) return;
  }

  // ---- server ------------------------------------------------------------
  const port = await freePort();
  const base = `http://127.0.0.1:${port}`;
  const server = spawn('npx', ['next', 'start', '-p', String(port), '-H', '127.0.0.1'], { cwd: root, env: { ...process.env, NEXT_TELEMETRY_DISABLED: '1' }, stdio: ['ignore', 'pipe', 'pipe'], detached: true });
  let serverLog = '';
  server.stdout.on('data', (d) => { serverLog += d; }); server.stderr.on('data', (d) => { serverLog += d; });
  try {
    let up = false;
    for (let i = 0; i < 60 && !up; i++) {
      try { up = (await fetch(`${base}/`, { redirect: 'manual' })).status > 0; } catch { await new Promise((r) => setTimeout(r, 1000)); }
    }
    add({ name: 'Server start', ok: up, summary: up ? `next start on ${base}` : 'next start did not answer in 60s', failures: up ? undefined : [serverLog.slice(-500)] });
    if (!up) return;

    const fetchOne = async (p) => {
      const r = await fetch(base + p, { redirect: 'manual' });
      await r.arrayBuffer().catch(() => {});
      return { status: r.status, location: r.headers.get('location') ?? undefined };
    };
    const fetchHtml = async (p) => { const r = await fetch(base + p, { redirect: 'manual' }); return { status: r.status, html: await r.text() }; };

    // ---- pages answer 200, keep HTML -------------------------------------
    const html = {}; const badPages = [];
    await pool(pages, 4, async (p) => { const r = await fetchHtml(p); html[p] = r.html; if (r.status !== 200) badPages.push(`${p} answers ${r.status}`); });
    add({ name: 'Changed pages answer 200', ok: badPages.length === 0, summary: `${pages.length - badPages.length} of ${pages.length}`, failures: badPages,
      notes: unmapped.length ? [`${unmapped.length} changed files map to no route (their pages are covered only if listed): ${unmapped.join(', ')}`] : undefined });

    // ---- 3. screenshots + overflow ---------------------------------------
    const pw = await loadPlaywright();
    if (!pw) {
      add({ name: 'Screenshots and overflow', ok: false, summary: 'Playwright not found. Install it or set PLAYWRIGHT_PATH to a playwright package directory.', failures: ['no playwright'] });
    } else {
      const browser = await pw.chromium.launch();
      try {
        const overflow = []; let taken = 0;
        const jobs = pages.flatMap((p) => WIDTHS.map((w) => [p, w]));
        await pool(jobs, PARALLEL, async ([p, w]) => {
          const ctx = await browser.newContext({ viewport: { width: w, height: 900 } });
          const page = await ctx.newPage();
          await page.route(/google-analytics|googletagmanager|doubleclick/, (r) => r.abort());
          try {
            await page.goto(base + p, { waitUntil: 'load', timeout: 60000 });
            await page.waitForTimeout(400);
            const m = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
            if (m.sw !== m.iw) overflow.push(`${p} at ${w}px: scrollWidth ${m.sw} != innerWidth ${m.iw}`);
            const f = join(SHOTS, `${p === '/' ? 'home' : p.replace(/^\/|\/$/g, '').replace(/\//g, '_')}-${w}.png`);
            await page.screenshot({ path: f, fullPage: true });
            shots.push(f.replace(root, '')); taken++;
          } catch (e) { overflow.push(`${p} at ${w}px: ${String(e.message).split('\n')[0]}`); }
          await ctx.close();
        });
        shots.sort();
        add({ name: 'Screenshots and no horizontal overflow', ok: overflow.length === 0, summary: `${taken} of ${jobs.length} screenshots (${pages.length} pages x ${WIDTHS.join('/')}); ${overflow.length} overflow or error`, failures: overflow });

        // ---- 8. lead test --------------------------------------------------
        const leadFails = [];
        const external = []; let leadRuns = 0;
        for (const [label, reply, expected] of [['ok:true', { ok: true }, 1], ['ok:true, ignored:true', { ok: true, ignored: true }, 0]]) {
          const ctx = await browser.newContext();
          const page = await ctx.newPage();
          await page.addInitScript(() => { window.__ga = []; window.gtag = (...a) => window.__ga.push(a); window.dataLayer = window.dataLayer || []; });
          let posts = 0;
          await page.route('**/*', (r) => {
            const u = new URL(r.request().url());
            if (u.hostname === '127.0.0.1' && u.pathname === '/api/contact/') { posts++; return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(reply) }); }
            if (u.hostname === '127.0.0.1' && u.pathname === '/api/contact') { posts++; return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(reply) }); }
            if (u.hostname !== '127.0.0.1') { external.push(u.hostname); return r.abort(); }
            return r.continue();
          });
          try {
            await page.goto(`${base}/contact/`, { waitUntil: 'load' });
            await page.fill('#contact-name', 'Release Check');
            await page.fill('#contact-email', 'release-check@example.invalid');
            await page.fill('#contact-message', 'Automated release check. Stubbed, never sent.');
            await page.click('#contact-form button[type=submit]');
            await page.waitForFunction(() => document.body.innerText.includes('Message sent') || document.querySelector('[role=alert]'), null, { timeout: 15000 });
            await page.waitForTimeout(300);
            const n = await page.evaluate(() => window.__ga.filter((a) => a[0] === 'event' && a[1] === 'generate_lead').length);
            leadRuns++;
            if (posts !== 1) leadFails.push(`${label}: expected 1 stubbed POST to /api/contact, saw ${posts}`);
            if (n !== expected) leadFails.push(`${label}: generate_lead fired ${n} times, expected ${expected}`);
          } catch (e) { leadFails.push(`${label}: ${String(e.message).split('\n')[0]}`); }
          await ctx.close();
        }
        add({ name: 'Lead test (stubbed GA4 + contact API)', ok: leadFails.length === 0, summary: `${leadRuns} of 2 scenarios ran; accepted submit fires generate_lead once, ignored submit fires none; ${external.length} external requests blocked`, failures: leadFails });
      } finally { await browser.close(); }
    }

    // ---- 4. link crawl ----------------------------------------------------
    const linkedFrom = {};
    for (const p of pages) for (const l of extractInternalLinks(html[p] ?? '')) (linkedFrom[l] ??= []).push(p);
    const sitemapUrls = new Set();
    for (const sm of ['/sitemap-0.xml', '/server-sitemap.xml']) {
      try {
        const r = await fetch(base + sm);
        if (r.ok) for (const m of (await r.text()).matchAll(/<loc>([^<]+)<\/loc>/g)) { const u = new URL(m[1]); sitemapUrls.add(u.pathname + u.search); }
      } catch { /* reported by the count */ }
    }
    for (const u of sitemapUrls) (linkedFrom[u] ??= []).push('sitemap');
    const targets = Object.keys(linkedFrom);
    const results = {};
    await pool(targets, 8, async (u) => { results[u] = await followRedirects(fetchOne, u); });
    const ev = evaluateLinks(results, linkedFrom);
    add({ name: 'Link crawl', ok: ev.failures.length === 0 && sitemapUrls.size > 0,
      summary: `${ev.checked} URLs (${sitemapUrls.size} sitemap, ${targets.length - sitemapUrls.size} page-only); ${ev.notFound.length} internal 404s; ${ev.chains.length} redirect chains; ${ev.redirects} single redirects`,
      failures: sitemapUrls.size ? ev.failures : ['no sitemap URLs read', ...ev.failures] });

    // ---- 5. 301 map -------------------------------------------------------
    // A retired post that pointed at a merged page is re-pointed by next.config.ts to the page it merged into.
    const pairs = [...Object.entries(merged), ...Object.entries(retired)];
    const mapFails = [];
    await pool(pairs, 8, async ([from, to]) => {
      const bare = from.replace(/\/$/, '');
      for (const src of new Set([from, bare])) {
        if (!src) continue;
        const r = checkHops(src, merged[to] ?? to, await followRedirects(fetchOne, src));
        if (!r.ok) mapFails.push(r.reason);
      }
    });
    add({ name: '301 map (merged pages + retired posts, one hop)', ok: mapFails.length === 0,
      summary: `${Object.keys(merged).length} merged + ${Object.keys(retired).length} retired sources, slashed and bare forms: ${mapFails.length} failures`, failures: mapFails.sort() });

    // ---- 6. JSON-LD -------------------------------------------------------
    const rebuilt = ['/industries/logistics/', '/services/shopify-development/', '/services/mcp-server-development/', '/about/'];
    const ldFails = []; let ldChecked = 0;
    const ld = async (p, rules) => { const h = html[p] ?? (await fetchHtml(p)).html; ldChecked++; for (const f of checkJsonLd(h, rules)) ldFails.push(`${p}: ${f}`); };
    for (const p of ['/services/shopify-development/', '/services/mcp-server-development/']) await ld(p, { required: ['Service', 'BreadcrumbList'], forbidden: ['FAQPage'] });
    await ld('/industries/logistics/', { required: ['BreadcrumbList'], forbidden: ['FAQPage'] });
    // /email-marketing-agency/ and /products/<slug>/ emit FAQPage on purpose (comments in their page files), so they are not checked for its absence.
    await ld('/about/', { exactly: { Organization: 1 }, forbidden: ['FAQPage'] });
    for (const p of pages) if (/^\/industries\/[^/]+\/$/.test(p) && p !== '/industries/logistics/') await ld(p, { required: ['BreadcrumbList'] });
    add({ name: 'JSON-LD', ok: ldFails.length === 0, summary: `${ldChecked} pages checked (Service+Breadcrumb on service pages, Breadcrumb on industries, no FAQPage on ${rebuilt.length} rebuilt pages, Organization once on /about/); ${ldFails.length} failures`, failures: ldFails });

    // ---- 9. www -----------------------------------------------------------
    const curl = await sh('curl', ['-s', '-o', '/dev/null', '-w', '%{http_code} %{redirect_url}', '-H', 'Host: www.zasyasolutions.com', `${base}/`]);
    const [code, loc] = curl.stdout.trim().split(' ');
    const wwwOk = code === '301' && loc === 'https://zasyasolutions.com/';
    add({ name: 'www redirect', ok: wwwOk, summary: `curl -H 'Host: www.zasyasolutions.com' / -> ${code} ${loc}`, failures: wwwOk ? undefined : [`expected 301 https://zasyasolutions.com/, got ${code} ${loc}`] });

    // ---- 7. claims crawl --------------------------------------------------
    const cc = await sh('node', ['scripts/claims-crawl.mjs']);
    const lines = cc.stdout.split('\n').filter(Boolean);
    const un = lines.filter((l) => l.startsWith('UNMAPPED'));
    add({ name: 'Claims crawl', ok: cc.code === 0,
      summary: `${(lines[0] ?? 'no output').replace(/\s*\{.*$/, '')}; exit ${cc.code} (CI's job fails on any UNMAPPED); ${un.length} UNMAPPED${un.length === 13 ? ' = the 13 known, waiting on copy decisions' : ''}`,
      failures: un.length ? un : (cc.code ? [cc.stderr.trim() || 'claims crawl failed'] : undefined),
      notes: un.length ? ['UNMAPPED rows are listed under Failures; they fail here exactly as the CI claims_crawl job fails.'] : undefined });
    log(`checks done in ${Math.round((Date.now() - t0) / 1000)}s`);
  } finally {
    try { process.kill(-server.pid, 'SIGTERM'); } catch { /* already gone */ }
    try { server.kill('SIGTERM'); } catch { /* already gone */ }
  }
}

let crashed = null;
try { await main(); } catch (e) { crashed = e; add({ name: 'Release check ran to the end', ok: false, summary: 'crashed', failures: [String(e.stack || e)] }); }
const date = new Date().toISOString().slice(0, 10);
mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'report.md'), formatReport({ checks, shots, pages: pagesChecked, date }));
log(`report: ${join(OUT, 'report.md')}`);
process.exit(overallOk(checks) && !crashed ? 0 : 1);

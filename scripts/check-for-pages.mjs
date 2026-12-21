#!/usr/bin/env node
/**
 * T-29461 acceptance checks for the /for/ offer template (V4), the agency
 * production page and the /email-marketing-agency/ logo groups.
 *
 *   BASE=http://localhost:3100 node scripts/check-for-pages.mjs
 *
 * Run it against `next start` of a build made with NEXT_PUBLIC_ALLOW_INDEXING=true
 * (the robots check needs it). It reads RENDERED HTML and `src/` only: it never
 * scans `.next/**` bundles, which are minified single-line files.
 *
 * Optional layout and form checks drive Chromium through playwright-core. Point
 * PW_CORE at a playwright-core directory (the repo does not depend on it) and
 * OUT at a folder for screenshots. Without PW_CORE they report SKIP, never PASS.
 *
 * ⚠️ NUMBERS. Every number-ish token on the agency page must be mapped below to
 * a row in `../../zasya-strategy/00-claims-register.md`. A token with no entry
 * fails the run: that is how an invented figure gets caught.
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const BASE = (process.env.BASE || 'http://localhost:3100').replace(/\/$/, '');
const OUT = process.env.OUT || path.join(process.cwd(), '.check-out');
const PW_CORE = process.env.PW_CORE;

const FOR_PAGES = [
  '/for/freight-operators/leak-audit/',
  '/for/email-agencies/production-partnership/',
  '/for/shopify-brands/flow-coverage/',
  '/for/shopify-brands/first-three-flows/',
  '/for/shopify-brands/integration-audit/',
];
const AGENCY = '/for/email-agencies/production-partnership/';
const EMAIL = '/email-marketing-agency/';

const results = [];
const record = (name, ok, detail = '') => {
  results.push({ name, ok, detail });
  console.log(`${ok === 'skip' ? 'SKIP' : ok ? 'PASS' : 'FAIL'}  ${name}${detail ? `  [${detail}]` : ''}`);
};
const check = (name, cond, detail) => record(name, Boolean(cond), cond ? '' : detail);

const pages = new Map();
for (const p of [...FOR_PAGES, EMAIL]) {
  try {
    const res = await fetch(BASE + p, { redirect: 'manual' });
    pages.set(p, { status: res.status, html: await res.text() });
  } catch (e) {
    pages.set(p, { status: 0, html: '', err: String(e) });
  }
}

const visible = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&#x27;|&#39;|&rsquo;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ');

/* AC-5: status, robots, canonical ------------------------------------------ */
for (const p of [...FOR_PAGES, EMAIL]) {
  const { status, html } = pages.get(p);
  check(`200 ${p}`, status === 200, `status ${status}`);
  const robots = html.match(/<meta name="robots" content="([^"]*)"/)?.[1] ?? '';
  check(`robots index,follow ${p}`, /index/.test(robots) && !/noindex/.test(robots), `robots="${robots}"`);
  const canon = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
  check(`self canonical ${p}`, canon === `https://zasyasolutions.com${p}`, `canonical=${canon}`);
}

/* AC-1: stray markup ------------------------------------------------------- */
for (const p of FOR_PAGES) {
  const t = visible(pages.get(p).html);
  check(`no stray "_+_" / "undefined" / "[object" ${p}`, !/_\+_|\bundefined\b|\[object/.test(t), 'found');
}

/* AC-2: agency page words -------------------------------------------------- */
{
  const html = pages.get(AGENCY).html;
  const t = visible(html);
  const must = [
    '50+',
    '18+',
    'agencies we already produce for, under their name',
    '2,000+',
    'email production tasks delivered in the last 12 months',
    'Klaviyo Partner Program',
    'We also build DialOnCloud, the email and SMS campaign system our own outreach runs on.',
    'anil@zasyasolutions.com',
    'We never approach your clients, during the engagement or after it ends',
    'https://deskchime.com/book/zasyasolutions/discovery-call',
  ];
  for (const s of must) check(`agency has "${s.slice(0, 48)}"`, t.includes(s) || html.includes(s), 'missing');
  const mustNot = ['Gojiberry', '$14K+', '76%', 'Henry Fuentes', 'Upwork', 'Engineering since 2015', '12 months of continuous'];
  for (const s of mustNot) check(`agency lacks "${s}"`, !t.includes(s), 'present');
  check('agency makes no hours/hrs claim', !/\d[\d.,]*\s*(hours?|hrs?|h)\b/i.test(t), 'found a figure + hours');
  check('agency makes no open-rate claim', !/open[- ]rates?/i.test(t), 'found open rate');
}

/* AC-3: brand names -------------------------------------------------------- */
const BANNED = /10X Health|Mavuno|LockedIn|Trend Transport/i;
for (const p of [...FOR_PAGES, EMAIL]) {
  const t = pages.get(p).html; // whole HTML incl. the RSC payload, not only visible text
  const hit = t.match(BANNED)?.[0];
  check(`no banned brand names in rendered ${p}`, !hit, `hit "${hit}"`);
}
{
  const t = visible(pages.get(EMAIL).html);
  for (const n of ['MySpaCover', 'The Beard Club', 'Built by us', 'DialOnCloud', 'Deskchime', 'IamVector', 'FolioRipple']) {
    const found = t.toLowerCase().includes(n.toLowerCase()) || pages.get(EMAIL).html.toLowerCase().includes(`alt="${n.toLowerCase()}"`);
    check(`email page shows "${n}"`, found, 'missing');
  }
}
for (const f of ['src/data/wedges.ts', 'src/data/lifecycleEmail.ts', 'src/data/emailAgency.ts']) {
  const src = fs.readFileSync(f, 'utf8');
  const hit = src.match(BANNED)?.[0];
  check(`no banned brand names in ${f}`, !hit, `hit "${hit}"`);
}

/* Link budget: outreach pages do not link into the main site ------------- */
{
  const hrefs = (html) => [...new Set([...html.matchAll(/<a [^>]*href="([^"]*)"/g)].map((m) => m[1]))];
  for (const p of FOR_PAGES) {
    const list = hrefs(pages.get(p).html);
    console.log(`      hrefs ${p}: ${list.join(' ')}`);
  }
  // The agency door has one job: a filled form or a booked call. Allowed exits only:
  // in-page anchors (incl. the form), the DeskChime booking link, the mailto, the privacy policy.
  const allowedAgency = (h) => h.startsWith('#') || h === 'https://deskchime.com/book/zasyasolutions/discovery-call' || h === 'mailto:anil@zasyasolutions.com' || h === '/privacy-policy/';
  const extra = hrefs(pages.get(AGENCY).html).filter((h) => !allowedAgency(h));
  check('agency door: only #anchors, booking link, mailto and privacy policy (header, body and footer)', extra.length === 0, `extra: ${extra.join(' ')}`);
}

/* v3.7: the hero carries no portfolio image and no portfolio brand name ---- */
{
  const html = pages.get(AGENCY).html;
  const hero = html.match(/<section class="wedge-hero"[\s\S]*?<\/section>/)?.[0] ?? '';
  check('agency hero region found', hero.length > 500, 'no <section class="wedge-hero">');
  check('hero has no <img> and no portfolio email path', !/<img|assets\/emails\/|\be06\b|\be16\b|\be19\b|email-19/i.test(hero), 'image or portfolio path in hero');
  check('hero has no Sven / Drift / tuft', !/Sven|Drift|tuft/i.test(hero), 'brand name in hero');
  const work = html.match(/<section id="work"[\s\S]*?<\/section>/)?.[0] ?? '';
  check('work-samples block renders (3 samples)', (work.match(/<img/g) ?? []).length === 3, `imgs ${(work.match(/<img/g) ?? []).length}`);
  const rest = html.replace(work, '');
  check('Sven / Drift / tuft appear nowhere outside the work block', !/Sven|Drift|tuft/i.test(rest), 'brand name outside the work block');
}

/* AC-4: every number-ish token on the agency page maps to a register row ---- */
{
  const REGISTER = {
    '50+': 'T-29461 row: 50+ brands (HRM ticket count 27 Nov 2026: 45 named brands + 20 dropshipping stores, Dec 2025 onward)',
    '18+': 'T-29461 row: 18+ months (OWNER-ATTESTED, Anil 27 Nov 2026; earlier work tracked in a previous system, not HRM)',
    '5': 'T-29461 row: 5 agencies (HRM ticket count 27 Nov 2026; never named on the page)',
    '2,000+': 'T-29461 row: 2,000+ email production tasks, last 12 months (HRM: 2,029 client email tickets, Dec 2025-Nov 2026)',
    '12': 'T-29461 row: 2,000+ tasks (the "last 12 months" window is part of that claim; it is NOT a duration claim)',
    '30': 'T-29425 row: 30-minute booking length (matches the DeskChime event)',
    'half volume': 'T-29461 row: first month at half volume (commercial term, Anil)',
  };
  // Form option lists (client-count bands) and the 1-2-3 step numerals are UI, not claims.
  const main = visible(pages.get(AGENCY).html.replace(/<select[\s\S]*?<\/select>/g, ' ').replace(/<span aria-hidden="true">\d<\/span>/g, ' ')).replace(/©\s*\d{4}/g, '');
  const tokens = [...new Set(main.match(/\$?\d[\d,.]*\+?%?|half volume/g) ?? [])].filter((t) => !/^0\d$/.test(t)); // 01-07: list ordinals, not claims
  console.log('      number-ish tokens on the agency page:', tokens.join(' | '));
  for (const tok of tokens) check(`number "${tok}" has a register row`, REGISTER[tok], 'no register mapping');
}

/* AC-1 + AC-5: layout and the form event (Chromium) ------------------------- */
if (!PW_CORE) {
  record('layout, screenshots and form event (needs PW_CORE)', 'skip', 'set PW_CORE to a playwright-core dir');
} else {
  const { chromium } = await import(pathToFileURL(path.join(PW_CORE, 'index.mjs')).href).catch(() => import(pathToFileURL(path.join(PW_CORE, 'index.js')).href));
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  try {
    for (const p of FOR_PAGES) {
      for (const w of [1440, 720, 390, 320]) {
        const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, deviceScaleFactor: 1 });
        const page = await ctx.newPage();
        await page.goto(BASE + p, { waitUntil: 'networkidle' });
        // Scroll once so lazy images load before the full-page capture.
        await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 80)); } window.scrollTo(0, 0); });
        const sw = await page.evaluate(() => document.documentElement.scrollWidth);
        check(`no horizontal scroll ${p} @${w}`, sw <= w, `scrollWidth ${sw}`);
        if (w !== 720) {
          const slug = p.split('/').filter(Boolean).slice(1).join('-');
          await page.screenshot({ path: path.join(OUT, `${slug}-${w}.png`), fullPage: true });
        }
        await ctx.close();
      }
    }
    // Form event: stub the endpoint so nothing is sent, spy on gtag.
    for (const p of FOR_PAGES) {
      const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await ctx.newPage();
      await page.route('**/api/contact', (route) =>
        route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ ok: true }) }),
      );
      await page.addInitScript(() => {
        window.__events = [];
        window.gtag = (...a) => window.__events.push(a);
      });
      await page.goto(BASE + p, { waitUntil: 'networkidle' });
      const form = page.locator('form').first();
      await form.locator('input[name="name"]').fill('Test Person');
      await form.locator('input[name="email"]').fill('test@example.com');
      await form.locator('button[type="submit"]').click();
      await page.waitForFunction(() => window.__events.length > 0, null, { timeout: 5000 }).catch(() => {});
      const ev = await page.evaluate(() => window.__events);
      const lead = ev.find((e) => e[1] === 'generate_lead');
      check(`generate_lead with form_id "wedge" on submit ${p}`, lead && lead[2]?.form_id === 'wedge', JSON.stringify(ev));
      await ctx.close();
    }
  } finally {
    await browser.close();
  }
}

const failed = results.filter((r) => r.ok === false);
console.log(`\n${results.length - failed.length} ok/skip, ${failed.length} failed`);
process.exit(failed.length ? 1 : 0);

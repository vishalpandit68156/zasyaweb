import './aliasHook.ts';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

// T-28778: /email-marketing-agency/ first screen for cold-outreach visitors, and the
// internal links that point at it. The URL is in sent emails: it must not move.

const { LIFECYCLE_EMAIL } = await import('../src/data/lifecycleEmail.ts');
const data = await import('../src/data/index.ts');
const nav = await import('../src/data/navigation.ts');
const { captureFirstTouch } = await import('../src/lib/leadSource.ts');
const { SERVICES, CASE_STUDIES, INDUSTRIES } = data;
const { HOME_STEPS, NAV_GROUPS } = nav;

const PAGE = '/email-marketing-agency/';

test('first screen: offer line names order and fulfilment data', () => {
  assert.match(LIFECYCLE_EMAIL.hero.lede, /order and fulfillment data/i);
});

test('first screen: booking CTA is "Book a value call" and scrolls to the booking embed', () => {
  assert.equal(LIFECYCLE_EMAIL.hero.primaryLabel, 'Book a value call');
  assert.equal(LIFECYCLE_EMAIL.hero.primaryHref, '#start');
});

test('first screen: proof is the cleared Gojiberry figure, verbatim, and the client is not named', () => {
  const { proof } = LIFECYCLE_EMAIL.hero;
  const reg = LIFECYCLE_EMAIL.retention.stats[0];
  assert.deepEqual(proof, { value: reg.value, label: reg.label });
  assert.equal(proof.value, '$14K+');
  assert.doesNotMatch(JSON.stringify(proof), /gojiberry/i);
});

test('first screen: one DialOnCloud line linking to the canonical product URL', () => {
  assert.equal(LIFECYCLE_EMAIL.hero.dialoncloud.href, '/products/dialoncloud/');
  assert.match(LIFECYCLE_EMAIL.hero.dialoncloud.text, /DialOnCloud/);
});

test('the booking embed section the CTA scrolls to still exists, with the audit form (#brief) beside it', () => {
  const src = readFileSync(new URL('../src/app/email-marketing-agency/page.tsx', import.meta.url), 'utf8');
  assert.match(src, /<Section tone="dark" id="start">/);
  assert.match(src, /<DeskChimeInline url=\{LIFECYCLE_EMAIL\.start\.bookingUrl\} \/>/);
  assert.match(src, /<details id="brief"/);
});

test('query string: utm and dc_cid on /email-marketing-agency/ are parsed by first-touch capture', () => {
  const m = new Map<string, string>();
  const store = { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) };
  const got = captureFirstTouch(
    store,
    { url: 'https://zasyasolutions.com/email-marketing-agency/?utm_source=apollo&utm_medium=email&utm_campaign=x&dc_cid=y', referrer: '' },
    1000,
  );
  assert.equal(got.utm_source, 'apollo');
  assert.equal(got.utm_medium, 'email');
  assert.equal(got.utm_campaign, 'x');
  assert.equal(got.dc_cid, 'y');
  assert.equal(got.landing_page, PAGE);
});

// ── Inlinks ────────────────────────────────────────────────────────────────
const svc = SERVICES.find((s) => s.slug === 'email-marketing-systems')!;
const study = CASE_STUDIES.find((c) => c.slug === 'gojiberry-klaviyo-automation')!;
const ecommerce = INDUSTRIES.find((i) => i.slug === 'ecommerce')!;
const growStep = HOME_STEPS.find((s) => s.id === 'grow')!;

const inlinks: Record<string, string | undefined> = {
  'services/email-marketing-systems': svc.cta?.secondaryUrl,
  'industries/ecommerce': ecommerce.emailWork?.href,
  'case-studies/gojiberry-klaviyo-automation': study.cta?.secondaryUrl,
  'home Grow step': growStep.page.href,
};

test('at least 4 pages link to /email-marketing-agency/ with the trailing-slash canonical URL', () => {
  for (const [from, href] of Object.entries(inlinks)) assert.equal(href, PAGE, `${from} -> ${href}`);
  assert.ok(Object.values(inlinks).filter((h) => h === PAGE).length >= 4);
});

test('the main nav Grow group also links to it', () => {
  assert.ok(NAV_GROUPS.find((g) => g.id === 'grow')!.items!.some((i) => i.href === PAGE));
});

// Built HTML: only when `next build` has run (the build step runs this file again).
const appDir = new URL('../.next/server/app', import.meta.url).pathname;
test('built HTML: at least 4 other pages contain <a href="/email-marketing-agency/">', { skip: !existsSync(appDir) }, () => {
  const hits: string[] = [];
  (function walk(d: string) {
    for (const f of readdirSync(d)) {
      const p = join(d, f);
      if (statSync(p).isDirectory()) walk(p);
      else if (p.endsWith('.html') && !p.includes('/email-marketing-agency.html')) {
        if (readFileSync(p, 'utf8').includes('href="/email-marketing-agency/"')) hits.push(p.slice(appDir.length));
      }
    }
  })(appDir);
  for (const must of ['/services/email-marketing-systems.html', '/industries/ecommerce.html', '/case-studies/gojiberry-klaviyo-automation.html', '/index.html']) {
    assert.ok(hits.includes(must), `${must} missing from ${hits.join(', ')}`);
  }
  assert.ok(hits.length >= 4);
});

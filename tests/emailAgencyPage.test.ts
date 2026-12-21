import './aliasHook.ts';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as nodeModule from 'node:module';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';

/**
 * T-29171: /lifecycle-email/ is repositioned as /email-marketing-agency/ (301 from the old URL).
 */
const read = (p: string) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const sentences = (s: string) => (s.match(/[.!?](\s|$)/g) ?? []).length;

const { EMAIL_AGENCY } = await import('../src/data/emailAgency.ts');

test('title, H1 and meta description follow the brief', () => {
  assert.equal(EMAIL_AGENCY.seoTitle, 'Email Marketing Automation Agency for Shopify & Klaviyo | Zasya');
  assert.equal(EMAIL_AGENCY.h1, 'Email marketing automation for Shopify brands, built in Klaviyo');
  const d = EMAIL_AGENCY.seoDesc;
  assert.ok(d.length >= 140 && d.length <= 155, `description is ${d.length} chars`);
  assert.match(d, /email marketing agency/i);
  assert.ok(!/\d/.test(d), 'no numbers in the description');
});

test('page renders the sections, both hero CTAs and keeps the lead form', () => {
  const src = read('src/app/email-marketing-agency/page.tsx');
  assert.ok(!existsSync(new URL('../src/app/lifecycle-email', import.meta.url)), 'old route folder is gone');
  assert.equal(Object.keys(EMAIL_AGENCY.headings).length, 14);
  for (const k of Object.keys(EMAIL_AGENCY.headings)) assert.ok(src.includes(`headings.${k}`), k);
  assert.equal(EMAIL_AGENCY.hero.primaryLabel, 'Get a free Klaviyo flow audit');
  assert.equal(EMAIL_AGENCY.hero.secondaryLabel, 'Book a call');
  assert.equal(EMAIL_AGENCY.what.cards.length, 6);
  assert.match(src, /<LifecycleForm/);
  assert.match(src, /FAQPage/);
  assert.match(src, /Service/);
  assert.match(src, /BreadcrumbList/);
});

test('partner line is text only and claims no tier or certification; DialOnCloud is proof of expertise', async () => {
  assert.equal(EMAIL_AGENCY.why.partner, 'Enrolled in the Klaviyo Partner Program');
  const { TEXT_CLAIMS } = await import('../scripts/claims-allowlist.mjs');
  assert.ok(TEXT_CLAIMS.some((c: { page: string; text: string }) => c.page === '/email-marketing-agency/' && c.text === EMAIL_AGENCY.why.partner));
  assert.deepEqual(EMAIL_AGENCY.partnerPills, ['Klaviyo', 'Shopify · Partner', 'DialOnCloud · ours']);
  const src = read('src/app/email-marketing-agency/page.tsx');
  assert.ok(!/<Image[^>]*klaviyo/i.test(src), 'no Klaviyo logo');
  const all = JSON.stringify(EMAIL_AGENCY);
  assert.ok(!/certified|official klaviyo|gold|silver|platinum|elite|referred/i.test(all));
  assert.match(EMAIL_AGENCY.why.dialoncloud.text, /We build our own outreach product, DialOnCloud/);
  assert.equal(EMAIL_AGENCY.why.dialoncloud.href, '/products/dialoncloud/');
});

test('proof uses only the registered Gojiberry figures and links the case study', () => {
  assert.deepEqual(EMAIL_AGENCY.proof.stats.map((s: { value: string }) => s.value), ['$14K+', '45–55%', '76%']);
  assert.equal(EMAIL_AGENCY.proof.href, '/case-studies/gojiberry-klaviyo-automation/');
});

test('short sections: no paragraph over two sentences; FAQ answers carry no numbers', () => {
  const texts: string[] = [EMAIL_AGENCY.hero.lede, EMAIL_AGENCY.who.lede, EMAIL_AGENCY.proof.body, EMAIL_AGENCY.closing.lede];
  for (const c of EMAIL_AGENCY.what.cards) texts.push(c.body);
  for (const t of texts) assert.ok(sentences(t) <= 2, t);
  for (const f of EMAIL_AGENCY.faqs) {
    assert.ok(sentences(f.a) <= 2, f.a);
    assert.ok(!/\d/.test(f.a), f.a);
  }
  assert.equal(EMAIL_AGENCY.faqs.length, 3);
});

const walk = (dir: string, out: string[] = []) => {
  for (const n of readdirSync(dir)) {
    const p = `${dir}/${n}`;
    if (statSync(p).isDirectory()) walk(p, out);
    else if (/\.(tsx?|mjs)$/.test(n)) out.push(p);
  }
  return out;
};

test('no internal link in src points at /lifecycle-email/ except the redirect rule', () => {
  const root = fileURLToPath(new URL('../src', import.meta.url));
  const bad = walk(root)
    .filter((f) => !f.endsWith('/next.config.ts'))
    .filter((f) => /(^|[^-\w])\/lifecycle-email\b/.test(readFileSync(f, 'utf8')));
  assert.deepEqual(bad.map((f) => f.slice(root.length)), []);
});

test('real redirects(): /lifecycle-email 301s to /email-marketing-agency/, slash and bare, in one hop', async () => {
  type R = { source: string; destination: string; permanent?: boolean };
  const { registerHooks } = nodeModule as unknown as {
    registerHooks: (h: { resolve: (s: string, c: { parentURL?: string }, n: (s: string, c?: unknown) => unknown) => unknown }) => void;
  };
  registerHooks({
    resolve(specifier, context, nextResolve) {
      if (specifier.startsWith('.') && context.parentURL && !/\.[a-z]+$/.test(specifier)) {
        const url = new URL(`${specifier}.ts`, context.parentURL);
        if (existsSync(fileURLToPath(url))) return nextResolve(url.href, context);
      }
      return nextResolve(specifier, context);
    },
  });
  const config = (await import(pathToFileURL(new URL('../next.config.ts', import.meta.url).pathname).href)).default;
  const rules: R[] = await config.redirects();
  for (const source of ['/lifecycle-email', '/lifecycle-email/']) {
    const r = rules.find((x) => x.source === source);
    assert.ok(r, `no rule for ${source}`);
    assert.equal((r as R & { statusCode?: number }).statusCode, 301);
    assert.equal(r.destination.replace(/\/$/, ''), '/email-marketing-agency');
  }
});

test('T-29190: the rich lifecycle sections are back, in reader order, and the rewrite keeps title, H1 and hero', () => {
  const src = read('src/app/email-marketing-agency/page.tsx');
  const order = [
    '<PageHero', '<EmailWorkMarquee', '<video', 'lp-proof-grid', '<StageSwitcher', 'lp.leaks', '<RootCause',
    'lp-vs', 'lp-engine', '<ShortsSlider', '<ClientQuoteCarousel', '<ProofQuotes', '<LogoGroups',
    '<SendPathArtwork', 'lp-phases', 'E.headings.why', '<FAQSection', 'id="start"',
  ];
  let at = -1;
  for (const m of order) {
    const i = src.indexOf(m, at + 1);
    assert.ok(i > at, `${m} missing or out of order`);
    at = i;
  }
  assert.match(src, /channelHref/);
  assert.ok(!/<OfferPair/.test(src), 'audit tiers are not restored: the free audit + plan offer is the close');
  assert.ok(!/How it works/i.test(JSON.stringify(EMAIL_AGENCY)), 'duplicate "How it works" is gone');
  assert.equal(EMAIL_AGENCY.h1, 'Email marketing automation for Shopify brands, built in Klaviyo');
  assert.equal(EMAIL_AGENCY.hero.primaryHref, '#brief');
  assert.equal(EMAIL_AGENCY.hero.secondaryHref, '#start');
});

test('T-29190: restored copy carries no certification, tier, price or "not an email agency" line', async () => {
  const { LIFECYCLE_EMAIL: lp } = await import('../src/data/lifecycleEmail.ts');
  const txt = JSON.stringify({ c: lp.contrast, f: lp.framework, p: lp.phases, d: lp.deliverability, e: lp.engine, r: lp.rootCause, l: lp.leaks });
  assert.ok(!/certified|official klaviyo|not an email agency|\$\d/i.test(txt));
  assert.ok(!lp.contrast.rows.some((r: { label: string }) => /klaviyo status/i.test(r.label)));
  assert.match(lp.contrast.title, /email marketing agenc/i);
});

test('T-29190: only one section heading says "deliverability"', () => {
  const hits = Object.values(EMAIL_AGENCY.headings).filter((h) => /deliverability/i.test(String(h)));
  assert.deepEqual(hits, ['Klaviyo deliverability, backed by our own sending platform']);
  assert.equal(EMAIL_AGENCY.headings.deliverability, 'Inbox placement: the plumbing comes first');
});

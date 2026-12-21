import './aliasHook.ts';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { isMergedPath } from '../src/data/mergedPages.ts';

const nav = await import('../src/data/navigation.ts');
const data = await import('../src/data/index.ts');
const { NAV_GROUPS, FOOTER_STEP_COLUMNS, FOOTER_MORE_COLUMNS, FOOTER_LEGAL, HOME_STEPS, ZASYA_MEDIA_URL } = nav;
const { SERVICES, SERVICE_PILLARS, CASE_STUDIES } = data;

const navLinks = NAV_GROUPS.flatMap((g) => [{ href: g.href, title: g.label }, ...(g.items ?? []), ...(g.footerLinks ?? [])]);
const footerLinks = [...FOOTER_STEP_COLUMNS, ...FOOTER_MORE_COLUMNS]
  .flatMap((c) => [...(c.href ? [{ href: c.href, title: c.heading }] : []), ...c.links])
  .concat(FOOTER_LEGAL);
const all = [...navLinks, ...footerLinks];
const internal = all.filter((l) => !l.href.startsWith('http'));

test('nav order is Build, Connect, Automate, Grow, then Logistics, Ecommerce, Work, Company', () => {
  assert.deepEqual(NAV_GROUPS.map((g) => g.label), ['Build', 'Connect', 'Automate', 'Grow', 'Logistics', 'Ecommerce', 'Work', 'Company']);
});

test('every internal nav and footer href ends in "/" and is not a merged (redirecting) page', () => {
  assert.ok(internal.length > 40, `only ${internal.length} internal links`);
  for (const l of internal) {
    assert.match(l.href, /^\/[^?#]*\/$/, `${l.href} must end in "/" and carry no fragment or query`);
    assert.equal(isMergedPath(l.href), false, `${l.href} is in MERGED_PAGES`);
  }
});

test('nothing in the nav or footer links to a /for/* wedge page', () => {
  for (const l of internal) assert.equal(l.href.startsWith('/for/'), false, l.href);
});

test('every internal service link resolves to a service record, titled by the record', () => {
  const titled = [
    ...NAV_GROUPS.flatMap((g) => g.items ?? []),
    ...[...FOOTER_STEP_COLUMNS, ...FOOTER_MORE_COLUMNS].flatMap((c) => c.links),
  ];
  for (const l of titled.filter((x) => x.href.startsWith('/services/') && x.href !== '/services/')) {
    const slug = l.href.split('/')[2];
    const s = SERVICES.find((x) => x.slug === slug) ?? SERVICE_PILLARS.find((x) => x.slug === slug);
    assert.ok(s, `${l.href} has no service or pillar record`);
    const names = [s!.title, s!.shortTitle];
    assert.ok(names.includes(l.title), `${l.href} is titled "${l.title}", the record says "${s!.title}"`);
  }
});

test('the required destinations are present in the right group', () => {
  const group = (id: string) => NAV_GROUPS.find((g) => g.id === id)!;
  const hrefs = (id: string) => [group(id).href, ...(group(id).items ?? []).map((i) => i.href)];
  assert.ok(hrefs('build').includes('/services/custom-software-development/'));
  assert.ok(hrefs('build').includes('/services/shopify-development/'));
  assert.ok(hrefs('connect').includes('/services/api-integrations/'));
  assert.ok(hrefs('connect').includes('/ecosystem/'));
  assert.ok(hrefs('automate').includes('/services/ai-automation/'));
  assert.ok(hrefs('automate').includes('/services/mcp-server-development/'));
  assert.ok(hrefs('grow').includes('/email-marketing-agency/'));
  assert.ok(hrefs('grow').includes('/products/dialoncloud/'));
  assert.ok(hrefs('grow').includes(ZASYA_MEDIA_URL));
  assert.equal(group('logistics').href, '/industries/logistics/');
  assert.equal(group('ecommerce').href, '/industries/ecommerce/');
  assert.equal(group('work').href, '/case-studies/');
  for (const required of ['/team/', '/careers/', '/about/', '/contact/']) {
    assert.ok(hrefs('company').includes(required), `Company nav keeps ${required}`);
    assert.ok(footerLinks.some((l) => l.href === required), `footer keeps ${required}`);
  }
});

test('footer has one column per step, in order, and every live service is still linked', () => {
  assert.deepEqual(FOOTER_STEP_COLUMNS.map((c) => c.heading), ['Build', 'Connect', 'Automate', 'Grow']);
  const linked = new Set(footerLinks.map((l) => l.href));
  for (const s of SERVICES.filter((x) => !isMergedPath(`/services/${x.slug}/`))) {
    assert.ok(linked.has(`/services/${s.slug}/`), `footer drops /services/${s.slug}/`);
  }
  assert.ok(footerLinks.some((l) => l.href === ZASYA_MEDIA_URL));
});

test('Zasya Media is the only external destination in the nav and footer data', () => {
  const external = all.filter((l) => l.href.startsWith('http'));
  assert.ok(external.length > 0);
  for (const l of external) assert.equal(l.href, ZASYA_MEDIA_URL);
});

test('Nav.tsx reads the shared data, keeps the booking CTA, the mobile menu and Escape-to-close', () => {
  const src = readFileSync(new URL('../src/components/v3/Nav.tsx', import.meta.url), 'utf8');
  assert.ok(src.includes('{BOOKING_LABEL}'));
  assert.ok(src.includes('id="v3-mobile-menu"'));
  assert.ok(src.includes("event.key !== 'Escape'"));
  assert.ok(src.includes("from '@/data/navigation'"), 'Nav reads the shared data');
  const foot = readFileSync(new URL('../src/components/v3/Footer.tsx', import.meta.url), 'utf8');
  assert.ok(foot.includes("from '@/data/navigation'"), 'Footer reads the shared data');
});

test('home steps: four, in order, each with its own existing case study and canonical pages', () => {
  assert.deepEqual(HOME_STEPS.map((s) => s.name), ['Build', 'Connect', 'Automate', 'Grow']);
  assert.equal(new Set(HOME_STEPS.map((s) => s.proof.slug)).size, 4, 'one distinct proof per step');
  for (const s of HOME_STEPS) {
    assert.ok(CASE_STUDIES.some((c) => c.slug === s.proof.slug), `${s.id}: case study ${s.proof.slug}`);
    for (const l of [s.page, ...s.more]) {
      assert.match(l.href, /^\/.*\/$/);
      assert.equal(isMergedPath(l.href), false, l.href);
    }
  }
});

test('home copy: bring your own AI, never "our AI", no startups, no figures', () => {
  const text = JSON.stringify(HOME_STEPS).toLowerCase();
  assert.equal(/\bour (own )?ai\b|ai-powered|proprietary ai/.test(text), false);
  assert.equal(/startup/.test(text), false);
  const prose = HOME_STEPS.map((s) => s.copy + ' ' + s.proof.line).join(' ').replace(/\b3PL\b/g, '3pl-term');
  assert.equal(/\d/.test(prose.replace('3pl-term', '')), false, 'no digits in step copy or proof lines');
  assert.ok(text.includes('bring your own ai'));
});

import './aliasHook.ts';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { isMergedPath, MERGED_PAGES } from '../src/data/mergedPages.ts';
import { WEDGES } from '../src/data/wedges.ts';

const data = await import('../src/data/index.ts');
const { SERVICES, INDUSTRIES, CASE_STUDIES } = data;

// The root layout appends this to every <title>; the 60-character budget is on what the browser shows.
const TITLE_SUFFIX = ' — Zasya Solutions';
const shopify = SERVICES.find((s) => s.slug === 'shopify-development')!;

const strings = (v: unknown): string[] => JSON.stringify(v ?? []).match(/"(?:[^"\\]|\\.)*"/g)?.map((s) => JSON.parse(s) as string) ?? [];
const values = (v: unknown): string[] => (typeof v === 'string' ? [v] : v && typeof v === 'object' ? Object.values(v).flatMap(values) : []);
const pageText = values(shopify).join(' ');
const lower = pageText.toLowerCase();

test('the service record exists and is routable at /services/shopify-development/', () => {
  assert.ok(shopify, 'SERVICES has shopify-development');
  assert.equal(SERVICES.filter((s) => s.slug === 'shopify-development').length, 1);
  assert.equal(isMergedPath('/services/shopify-development/'), false);
  assert.equal(new Set(SERVICES.map((s) => s.num)).size, SERVICES.length, 'service numbers are unique');
});

test('title is 60 characters or fewer as rendered, and names "shopify development agency"', () => {
  const rendered = shopify.seoTitle + TITLE_SUFFIX;
  assert.ok(rendered.length <= 60, `${rendered.length}: ${rendered}`);
  assert.match(shopify.seoTitle.toLowerCase(), /shopify development agency/);
});

test('meta description is 160 characters or fewer and carries the primary and a secondary phrase', () => {
  assert.ok(shopify.seoDesc.length <= 160, `${shopify.seoDesc.length}`);
  assert.match(shopify.seoDesc.toLowerCase(), /shopify development agency/);
  assert.match(shopify.seoDesc.toLowerCase(), /shopify (erp|3pl) integration/);
});

test('H1 is built on "shopify development agency"', () => {
  assert.ok(shopify.h1, 'h1 is set');
  assert.match(shopify.h1!.toLowerCase(), /shopify development agency/);
});

test('generic "ecommerce" industry wording stays off the title and H1 (that is /industries/ecommerce/)', () => {
  assert.equal(/ecommerce/i.test(shopify.seoTitle + ' ' + shopify.h1), false);
});

test('secondary phrases appear in the copy, and "shopify wms integration" is a section heading', () => {
  for (const phrase of ['shopify erp integration', 'shopify 3pl integration', 'shopify custom app development', 'shopify wms integration']) {
    assert.ok(lower.includes(phrase), phrase);
  }
  assert.ok(shopify.sections?.some((s) => /shopify wms integration/i.test(s.title)), 'a section title carries the WMS phrase');
});

test('the page names store builds, custom apps and logic, integrations, and the hand-off', () => {
  const eyebrows = (shopify.sections ?? []).map((s) => s.eyebrow.toLowerCase());
  for (const e of ['store builds', 'custom apps and logic', 'integrations']) assert.ok(eyebrows.includes(e), e);
  for (const word of ['3PL', 'WMS', 'ERP', 'carrier', 'Klaviyo', 'subscription', 'inventory']) {
    assert.ok(new RegExp(`\\b${word}`, 'i').test(pageText), word);
  }
  assert.match(lower, /myspacover/);
  assert.match(lower, /trend transport/);
  assert.match(lower, /system to system/);
});

test('AI is "bring your own", never "our AI"', () => {
  assert.ok(lower.includes('bring your own ai'));
  assert.equal(/\bour (own )?ai\b|ai-powered|proprietary ai/.test(lower), false);
});

const URLS = {
  ecommerce: '/industries/ecommerce/',
  logistics: '/industries/logistics/',
  beard: '/case-studies/the-beard-club-ecommerce-platform/',
  spa: '/case-studies/myspacover-ecommerce-automation/',
  trend: '/case-studies/trend-transport-logistics-automation/',
  api: '/services/api-integrations/',
};
const links = new Set<string>([
  ...strings(shopify.sections).filter((s) => s.startsWith('/')),
  ...(shopify.relatedIndustrySlugs ?? []).map((s) => `/industries/${s}/`),
]);

test('at least four internal links in, to canonical trailing-slash URLs that exist and are not redirected', () => {
  for (const key of ['ecommerce', 'beard', 'spa', 'api'] as const) {
    assert.ok(links.has(URLS[key]), `links to ${URLS[key]}`);
  }
  for (const l of links) {
    assert.match(l, /\/$/, `${l} has a trailing slash`);
    assert.equal(isMergedPath(l), false, `${l} is a redirected URL`);
    assert.equal(l in MERGED_PAGES, false);
  }
  assert.ok(INDUSTRIES.some((i) => i.slug === 'ecommerce'));
  assert.ok(SERVICES.some((s) => s.slug === 'api-integrations'));
  for (const slug of ['the-beard-club-ecommerce-platform', 'myspacover-ecommerce-automation', 'trend-transport-logistics-automation']) {
    assert.ok(CASE_STUDIES.some((c) => c.slug === slug), slug);
  }
});

test('the logistics pillar links to the Shopify page (the ecommerce-to-logistics bridge)', () => {
  const logistics = INDUSTRIES.find((i) => i.slug === 'logistics')!;
  assert.ok(strings(logistics.pillar).includes('/services/shopify-development/'));
});

test('wedges stay isolated: no /for/ href in the record, and no wedge data links to the page', () => {
  assert.equal(strings(shopify).some((s) => s.includes('/for/')), false);
  assert.equal(JSON.stringify(WEDGES).includes('shopify-development'), false);
});

test('proof is linked, not copied: no 12-word run is shared with the case studies', () => {
  const words = (t: string) => t.toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter(Boolean);
  const N = 12;
  const shingles = (w: string[]) => { const s = new Set<string>(); for (let i = 0; i + N <= w.length; i++) s.add(w.slice(i, i + N).join(' ')); return s; };
  const caseShingles = new Set<string>();
  for (const c of CASE_STUDIES) for (const s of strings(c)) for (const sh of shingles(words(s))) caseShingles.add(sh);
  const shared: string[] = [];
  for (const s of strings(shopify)) for (const sh of shingles(words(s))) if (caseShingles.has(sh)) shared.push(sh);
  assert.deepEqual(shared, []);
});

test('no unsourced numbers in the new copy', () => {
  // The engagement timeline ("Week 1", "Weeks 3–N"), the service number and the "30 min" trust line are template furniture shared with every service.
  const copy = { ...shopify, engagementProcess: undefined, num: undefined, cta: undefined };
  assert.deepEqual(values(copy).filter((s) => !s.startsWith('/')).join(' ').replace(/3PLs?/g, '').match(/\S*\d\S*/g) ?? [], []);
});

test('the booking CTA reuses the site booking link', () => {
  assert.equal(shopify.cta?.primaryUrl, 'https://deskchime.com/book/zasyasolutions/discovery-call');
});

test('the hero artwork has its own Shopify variant, not the web-development fallback', () => {
  const art = readFileSync(new URL('../src/components/v3/ServiceArtwork.tsx', import.meta.url), 'utf8');
  assert.match(art, /'shopify-development': \{ icon: '\w+', label: 'SHOPIFY DEVELOPMENT'/);
});

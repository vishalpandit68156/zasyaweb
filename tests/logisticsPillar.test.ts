import './aliasHook.ts';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { MERGED_PAGES, isMergedPath } from '../src/data/mergedPages.ts';
import { WEDGES } from '../src/data/wedges.ts';

const data = await import('../src/data/index.ts');
const { INDUSTRIES, SERVICES, CASE_STUDIES, EUGENE_ECOSYSTEM } = data;

// The root layout appends this to every <title>; the 60-character budget is on what the browser shows.
const TITLE_SUFFIX = ' — Zasya Solutions';
const logistics = INDUSTRIES.find((i) => i.slug === 'logistics')!;
const study = CASE_STUDIES.find((c) => c.slug === 'trend-transport-logistics-automation')!;

const strings = (v: unknown): string[] => JSON.stringify(v ?? []).match(/"(?:[^"\\]|\\.)*"/g)?.map((s) => JSON.parse(s) as string) ?? [];
const values = (v: unknown): string[] => (typeof v === 'string' ? [v] : v && typeof v === 'object' ? Object.values(v).flatMap(values) : []);
const pageText = strings(logistics).join(' ');
const lower = pageText.toLowerCase();

const URLS = {
  api: '/services/api-integrations/',
  ecosystem: '/ecosystem/',
  audit: '/for/freight-operators/leak-audit/',
  caseStudy: '/case-studies/trend-transport-logistics-automation/',
  self: '/industries/logistics/',
};

test('title is 60 characters or fewer as rendered, and names logistics automation', () => {
  const rendered = logistics.seoTitle + TITLE_SUFFIX;
  assert.ok(rendered.length <= 60, `${rendered.length}: ${rendered}`);
  assert.match(logistics.seoTitle.toLowerCase(), /logistics automation/);
});

test('meta description is 160 characters or fewer and names logistics automation and integration', () => {
  assert.ok(logistics.seoDesc.length <= 160, `${logistics.seoDesc.length}`);
  assert.match(logistics.seoDesc.toLowerCase(), /logistics automation/);
  assert.match(logistics.seoDesc.toLowerCase(), /integration/);
});

test('H1 is built on "logistics automation"', () => {
  assert.ok(logistics.h1, 'logistics.h1 is set');
  assert.match(`${logistics.h1!.lead} ${logistics.h1!.accent}`.toLowerCase(), /logistics automation/);
});

test('secondary phrases appear in the copy', () => {
  for (const phrase of ['logistics integration', 'wms integration', 'tms integration', 'carrier api integration', 'edi']) {
    assert.ok(lower.includes(phrase), phrase);
  }
});

test('page covers TMS, WMS, ERP, EDI, carrier and accounting', () => {
  for (const word of ['TMS', 'WMS', 'ERP', 'EDI', 'carrier', 'accounting']) {
    assert.ok(new RegExp(`\\b${word}\\b`, 'i').test(pageText), word);
  }
});

test('EDI and APIs are framed as working together, not as a replacement', () => {
  assert.ok(lower.includes('make edi and apis work together'));
  assert.equal(/we replace edi|replace your edi|edi is dead|edi replacement/.test(lower), false);
});

test('AI is "bring your own", never "our AI"', () => {
  assert.ok(lower.includes('bring your own ai'));
  assert.equal(/\bour (own )?ai\b|ai-powered|proprietary ai/.test(lower), false);
});

test('Trend Transport proof is above the fold and links to the case study', () => {
  assert.ok(logistics.heroProof, 'heroProof is set');
  assert.equal(logistics.heroProof!.href, URLS.caseStudy);
  assert.match(logistics.heroProof!.text, /Trend Transport/);
});

test('the pillar links to its four targets, and every target exists at its canonical URL', () => {
  const links = new Set<string>([logistics.heroProof!.href, ...strings(logistics.pillar).filter((s) => s.startsWith('/'))]);
  for (const key of ['api', 'ecosystem', 'audit', 'caseStudy'] as const) {
    assert.ok(links.has(URLS[key]), `pillar links to ${URLS[key]}`);
    assert.equal(isMergedPath(URLS[key]), false, `${URLS[key]} is a redirected URL`);
  }
  assert.ok(SERVICES.some((s) => s.slug === 'api-integrations'));
  assert.ok(CASE_STUDIES.some((c) => c.slug === 'trend-transport-logistics-automation'));
  assert.ok(existsSync(new URL('../src/app/ecosystem/page.tsx', import.meta.url)));
  assert.ok(WEDGES.some((w) => w.audience === 'freight-operators' && w.offer === 'leak-audit'));
});

test('no link target is an unbuilt page (the EDI vs API post)', () => {
  assert.equal(strings(logistics).some((s) => /^\/(insights|services|solutions)\/edi/.test(s)), false);
});

test('each of the four targets links back to /industries/logistics/ from its data', () => {
  const api = SERVICES.find((s) => s.slug === 'api-integrations')!;
  assert.ok(api.relatedIndustrySlugs?.includes('logistics'), 'api-integrations');
  assert.equal(study.cta?.secondaryUrl, URLS.self, 'case study');
  const wedge = WEDGES.find((w) => w.audience === 'freight-operators' && w.offer === 'leak-audit')!;
  assert.equal(wedge.industrySlug, 'logistics', 'leak audit wedge');
  assert.equal((EUGENE_ECOSYSTEM.connection as { industryHref?: string }).industryHref, URLS.self, 'ecosystem');
});

test('the logistics page is not redirected away', () => {
  assert.equal(MERGED_PAGES[URLS.self], undefined);
});

test('the case study is linked, not copied: no 12-word run is shared', () => {
  const words = (t: string) => t.toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter(Boolean);
  const N = 12;
  const shingles = (w: string[]) => { const s = new Set<string>(); for (let i = 0; i + N <= w.length; i++) s.add(w.slice(i, i + N).join(' ')); return s; };
  // Every string of the case study except fields that are the study's own identity (title, links).
  const caseShingles = new Set<string>();
  for (const s of strings(study)) for (const sh of shingles(words(s))) caseShingles.add(sh);
  const shared: string[] = [];
  for (const s of strings(logistics)) for (const sh of shingles(words(s))) if (caseShingles.has(sh)) shared.push(sh);
  assert.deepEqual(shared, []);
});

test('no unsourced numbers in the new copy', () => {
  const copy = values({ h1: logistics.h1, heroProof: logistics.heroProof, pillar: logistics.pillar, problem: logistics.problem, faq: logistics.faq.slice(0, 4) }).join(' ');
  assert.deepEqual(copy.replace(/\/[a-z0-9/-]*\//g, '').replace(/3PLs?/g, '').match(/\S*\d\S*/g) ?? [], []);
});

import './aliasHook.ts';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const data = await import('../src/data/index.ts');
const { industryJsonLd } = await import('../src/lib/industryLd.ts');
const { INDUSTRIES } = data;

type Node = { '@type': string; itemListElement?: { '@type': string; position: number; name: string; item: string }[] };

test('every industry page emits a valid BreadcrumbList (Home > Industries > page)', () => {
  for (const ind of INDUSTRIES) {
    const nodes = industryJsonLd(ind, ind.slug) as Node[];
    const crumbs = nodes.filter((n) => n['@type'] === 'BreadcrumbList');
    assert.equal(crumbs.length, 1, ind.slug);
    const items = crumbs[0].itemListElement!;
    assert.equal(items.length, 3);
    items.forEach((it, i) => {
      assert.equal(it['@type'], 'ListItem');
      assert.equal(it.position, i + 1);
      assert.ok(it.name.length > 0);
      assert.match(it.item, /^https:\/\/zasyasolutions\.com\/.*\/$|^https:\/\/zasyasolutions\.com\/$/);
    });
    assert.equal(items[2].item, `https://zasyasolutions.com/industries/${ind.slug}/`);
  }
});

test('no FAQPage JSON-LD on any industry page; on-page Q&A text stays', () => {
  for (const ind of INDUSTRIES) {
    assert.equal(JSON.stringify(industryJsonLd(ind, ind.slug)).includes('FAQPage'), false, ind.slug);
  }
  assert.ok(INDUSTRIES.find((i) => i.slug === 'logistics')!.faq.length > 0);
  const page = readFileSync(new URL('../src/app/industries/[slug]/page.tsx', import.meta.url), 'utf8');
  assert.equal(/FAQPage/.test(page.replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, '')), false, 'template builds no FAQPage');
  assert.match(page, /<FAQSection/);
});

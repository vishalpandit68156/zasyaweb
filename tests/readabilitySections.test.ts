import './aliasHook.ts';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

/**
 * T-29143: six release pages read as sections, not as an article. Same look, same
 * components; long runs of prose became lists, cells and rows.
 */
const read = (p: string) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const words = (s: string) => s.trim().split(/\s+/).length;
const sentences = (s: string) => (s.match(/[.!?](\s|$)/g) ?? []).length;

const { PRODUCTS, SERVICES, INTERNAL_STACK, EUGENE_ECOSYSTEM } = await import('../src/data/index.ts');
const dc = PRODUCTS.find((p) => p.slug === 'dialoncloud')!;

test('services: "Built for these teams" is a list, not a dot-joined run', () => {
  const src = read('src/app/services/[slug]/page.tsx');
  const after = src.split('Built for these teams')[1].slice(0, 500);
  assert.ok(!/whoFor\.join\(/.test(after), 'no join under the label');
  assert.match(after, /<ul className="v3-outcard-list">[\s\S]*whoFor\.map/);
  for (const slug of ['shopify-development', 'mcp-server-development']) {
    assert.ok((SERVICES.find((s) => s.slug === slug)!.whoFor ?? []).length >= 3, slug);
  }
});

test('dialoncloud: hero is one sentence, the differentiator is three cells', () => {
  assert.equal(sentences(dc.heroDesc!), 1);
  assert.ok(words(dc.heroDesc!) <= 40);
  assert.equal(dc.differentCells?.length, 3);
  const src = read('src/app/products/[slug]/page.tsx');
  assert.match(src, /<HairlineGrid cols=\{3\}>\s*\{p\.differentCells\.map/);
});

test('products: the closing ecosystem line is short, the proof list is not inlined', () => {
  const src = read('src/app/products/[slug]/page.tsx');
  const after = src.split('One of our own products.')[1].slice(0, 900);
  assert.ok(!/builtByProofLine/.test(after));
});

test('about: "We simplify" is three cells, not prose paragraphs', () => {
  const src = read('src/app/about/page.tsx');
  const part = src.split('We simplify, so you can decide.')[1].split('</Section>')[0];
  assert.match(part, /<HairlineGrid cols=\{3\}>/);
  assert.ok(!/v3-prose/.test(part));
});

test('ecosystem: each product is a row with a status pill; the owner story is not repeated', () => {
  const src = read('src/app/ecosystem/page.tsx');
  const own = src.split('Our own company is one of these ecosystems.')[1];
  assert.match(own, /<IndexRow/);
  assert.match(own, /badge=\{\{/);
  assert.ok(!own.includes('className="v3-tool"'));
  assert.ok(!/EUGENE_ECOSYSTEM\.connection\.body/.test(src), 'connection body repeat removed');
  assert.ok(src.includes('EUGENE_ECOSYSTEM.connection.industryHref'));
  assert.ok(Object.values(INTERNAL_STACK).flat().every((t) => t.name && (t.role || t.does)));
  assert.ok(EUGENE_ECOSYSTEM.connection.body.length > 0);
});

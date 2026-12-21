import './aliasHook.ts';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

/**
 * T-29233: copy fixes from the 2026-11-24 audit against the positioning doc.
 * Home second line, the DialOnCloud guardrails line, Klaviyo wording, and the
 * agency wedge figure that is not in the claims register.
 */
const read = (p: string) => readFileSync(new URL(p, import.meta.url), 'utf8');
const data = await import('../src/data/index.ts');
const { EMAIL_AGENCY } = await import('../src/data/emailAgency.ts');
const wedges = read('../src/data/wedges.ts');

test('home: second hero line sits under the H1; title, H1 and Organization stay', () => {
  const page = read('../src/app/page.tsx');
  assert.ok(page.includes("Your business is already an ecosystem. The parts just aren't connected."));
  assert.ok(page.includes("titleLines={['We build connected', 'digital ecosystems', 'that create value.']}"));
  assert.ok(page.includes("title: 'Zasya Solutions — Digital Ecosystem Builders',"));
  assert.ok(page.includes("'@type': 'Organization',"));
  // under the H1 means in belowTitle, which renders directly after the h1
  assert.match(page, /belowTitle=\{[\s\S]{0,200}already an ecosystem/);
});

test('dialoncloud: the guardrails line is on the product record', () => {
  const line = 'Your AI, our guardrails. Agents draft, people approve, reports prove lift.';
  const p = (data.PRODUCTS as any[]).find((x) => x.slug === 'dialoncloud');
  assert.ok(p, 'product record');
  assert.ok(String(p.heroSub ?? '').includes(line));
  assert.ok(String(p.heroSub).length > line.length, 'keeps the existing hero body');
});

function walk(dir: string, out: string[] = []): string[] {
  for (const n of readdirSync(dir)) {
    const f = join(dir, n);
    if (statSync(f).isDirectory()) walk(f, out);
    else if (/\.(tsx?|css|mdx?|json)$/.test(n)) out.push(f);
  }
  return out;
}

test('klaviyo: "official Klaviyo partner" appears nowhere in src', () => {
  const root = new URL('../src', import.meta.url).pathname;
  const bad = walk(root).filter((f) => /official\s+klaviyo\s+partner/i.test(readFileSync(f, 'utf8')));
  assert.deepEqual(bad, []);
});

test('klaviyo: the "Works with" pill is plain Klaviyo; Shopify stays a partner', () => {
  assert.equal(EMAIL_AGENCY.partnerPills[0], 'Klaviyo');
  assert.ok(EMAIL_AGENCY.partnerPills.includes('Shopify · Partner'));
  assert.ok(!EMAIL_AGENCY.partnerPills.some((p: string) => /klaviyo.*partner/i.test(p)));
});

test('agency wedge: no eleven-brands / 11 DTC / four-months figure', () => {
  const w = (wedges.match(/production-partnership[\s\S]*$/) ?? [''])[0];
  assert.doesNotMatch(wedges, /Eleven brands|eleven brands|11 DTC|four continuous months/);
  assert.ok(w.includes('within one working day'));
});

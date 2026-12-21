import './aliasHook.ts';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isMergedPath } from '../src/data/mergedPages.ts';

/**
 * T-28779: DialOnCloud is the middle system (rule book + system of record) that
 * customers connect their own AI to over MCP. It has no AI of its own; only the
 * website chat widget has a small built-in one. Never "our own AI".
 */
const data = await import('../src/data/index.ts');
const nav = await import('../src/data/navigation.ts');
const { LIFECYCLE_EMAIL } = await import('../src/data/lifecycleEmail.ts');
const { PRODUCTS, INTERNAL_STACK, SERVICES, SOLUTIONS } = data;

const dc = PRODUCTS.find((p) => p.slug === 'dialoncloud')!;
const growTool = INTERNAL_STACK.Growth.find((t) => t.name === 'DialonCloud')!;

/** Every public string that describes DialOnCloud. */
const copy = [
  JSON.stringify(dc),
  JSON.stringify(growTool),
  JSON.stringify(LIFECYCLE_EMAIL.hero.dialoncloud),
  JSON.stringify(LIFECYCLE_EMAIL.engine),
  JSON.stringify(SOLUTIONS.find((s) => s.slug === 'email-marketing-automation')?.productProof),
].join('\n');
const lower = copy.toLowerCase();

test('copy: no "our own AI", no "No AI in the product", no "not sold"', () => {
  assert.ok(!/\bour own ai\b/.test(lower)); // "your own AI" is the wanted phrasing
  assert.ok(!/no ai in the product/.test(lower));
  assert.ok(!/there is no ai in/.test(lower));
  assert.ok(!/no ai anywhere/.test(lower));
  assert.ok(!/not sold/.test(lower));
  assert.ok(!/we do not sell it/.test(lower));
  assert.ok(!/internal[- ]only/.test(lower));
});

test('copy: MCP and "the AI you already use" are on the product record', () => {
  const rec = JSON.stringify(dc);
  assert.ok(rec.includes('MCP'));
  assert.ok(rec.toLowerCase().includes('the ai you already use'));
  assert.match(rec, /read access/i);
  assert.match(rec, /draft/i);
  assert.match(rec, /approve/i);
});

test('copy: the chat widget is the one built-in AI, and it is named as that', () => {
  const rec = JSON.stringify(dc).toLowerCase();
  assert.ok(rec.includes('chat widget'));
  assert.ok(rec.includes('small built-in'));
});

test('copy: no pricing and no unregistered numbers on the product record', () => {
  const rec = JSON.stringify(dc);
  assert.ok(!/[$₹€£]\s?\d/.test(rec));
  assert.ok(!/\b\d+\s?(tools|modes)\b/i.test(rec));
});

test('copy: the lifecycle line matches the positioning in a few words', () => {
  const t = LIFECYCLE_EMAIL.hero.dialoncloud.text;
  assert.match(t, /DialOnCloud/);
  assert.ok(!/outreach platform/i.test(t));
  assert.ok(t.length < 120, `${t.length} chars`);
});

test('inlinks: the four pages link /products/dialoncloud/ in their own content', () => {
  const svc = SERVICES.find((s) => s.slug === 'email-marketing-systems')!;
  const crm = SOLUTIONS.find((s) => s.slug === 'crm-lead-automation')!;
  const svcLinks = JSON.stringify(svc.sections ?? []);
  assert.ok(svcLinks.includes('/products/dialoncloud/'), 'email-marketing-systems');
  assert.equal(crm.productProof?.slug, 'dialoncloud', 'crm-lead-automation renders productProof -> /products/<slug>');
  assert.equal(LIFECYCLE_EMAIL.hero.dialoncloud.href, '/products/dialoncloud/');
  assert.equal(LIFECYCLE_EMAIL.engine.ctaHref, '/products/dialoncloud/', 'engine CTA uses the canonical trailing-slash URL');
  const grow = nav.HOME_STEPS.find((s) => s.id === 'grow')!;
  assert.ok([grow.page, ...grow.more].some((l) => l.href === '/products/dialoncloud/'));
  for (const h of ['/services/email-marketing-systems/', '/solutions/crm-lead-automation/', '/email-marketing-agency/', '/products/dialoncloud/']) {
    assert.equal(isMergedPath(h), false, `${h} is merged away`);
  }
});

test('the Grow step names DialOnCloud with the bring-your-own-AI line', () => {
  const grow = nav.HOME_STEPS.find((s) => s.id === 'grow')!;
  assert.match(grow.copy, /DialOnCloud/);
  assert.match(grow.copy.toLowerCase(), /ai you already use|your own ai/);
});

import './aliasHook.ts';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

/** T-28847: one role line per ecosystem member on /ecosystem (decision log /docs/491 §4). */
const { PRODUCTS, INTERNAL_STACK } = await import('../src/data/index.ts');
const all = Object.values(INTERNAL_STACK).flat();
const tool = (n: string) => all.find((t) => t.name.toLowerCase() === n.toLowerCase())!;

test('each of the four members has exactly one role line', () => {
  for (const n of ['IamVector', 'FolioRipple', 'Deskchime', 'DialonCloud']) {
    assert.ok(tool(n), `${n} card exists`);
    assert.equal(typeof tool(n).role, 'string', `${n} role`);
  }
});

test('role lines match the decision-log roles', () => {
  assert.match(tool('IamVector').role!, /free SVG and icon library for designers/i);
  assert.match(tool('IamVector').role!, /top of (the )?funnel/i);
  assert.match(tool('FolioRipple').role!, /profiles/i);
  assert.match(tool('FolioRipple').role!, /resumes/i);
  assert.match(tool('FolioRipple').role!, /agency hiring/i);
  assert.match(tool('Deskchime').role!, /feedback and communication/i);
  assert.match(tool('Deskchime').role!, /booking tool/i);
  const dc = tool('DialonCloud').role!;
  assert.match(dc, /rule book and system of record/i);
  assert.match(dc, /email, SMS and call/i);
  assert.match(dc, /MCP/);
  assert.match(dc, /chat widget/i);
  assert.match(dc, /your AI, our guardrails/i);
  assert.ok(!/\bour own ai\b/i.test(dc));
});

test('iamvector links to iamvector.com and carries a designers link to Zasya Media', () => {
  const links = tool('IamVector').links ?? [];
  assert.ok(links.some((l) => l.href === 'https://iamvector.com'));
  assert.ok(links.some((l) => l.href === 'https://zasyamedia.com' && /designer/i.test(l.label)));
  assert.equal(tool('IamVector').href, '/products/iamvector');
});

test('/products/iamvector is reachable from the index, and renders role + links', () => {
  const src = readFileSync(new URL('../src/app/ecosystem/page.tsx', import.meta.url), 'utf8');
  assert.ok(src.includes('tool.role'));
  assert.ok(src.includes('tool.links'));
  assert.ok(src.includes('tool.href'));
});

test('iamvector product title and description do not target the bare brand query', () => {
  const p = PRODUCTS.find((x) => x.slug === 'iamvector')!;
  assert.match(p.seoTitle, /^how we built/i);
  assert.ok(!/free svg/i.test(p.seoTitle));
  assert.ok(!/free svg/i.test(p.seoDesc));
  assert.match(p.seoDesc, /built|build/i);
  assert.ok(p.seoDesc.length <= 160, 'meta description length');
});

test('role lines carry no new numbers', () => {
  for (const n of ['IamVector', 'FolioRipple', 'Deskchime', 'DialonCloud']) {
    assert.ok(!/\d/.test(tool(n).role!), `${n} role has a digit`);
  }
});

import './aliasHook.ts';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const data = await import('../src/data/index.ts');
const { serviceJsonLd } = await import('../src/lib/serviceLd.ts');
const { SERVICES } = data;

type Node = { '@type': string; name?: string; url?: string; itemListElement?: { '@type': string; position: number; name: string; item: string }[] };

test('every service page emits a Service and a valid BreadcrumbList (Home > Services > page)', () => {
  for (const s of SERVICES) {
    const nodes = serviceJsonLd(s, s.slug) as Node[];
    assert.deepEqual(nodes.map((n) => n['@type']).sort(), ['BreadcrumbList', 'Service'], s.slug);
    const crumbs = nodes.find((n) => n['@type'] === 'BreadcrumbList')!.itemListElement!;
    assert.equal(crumbs.length, 3);
    crumbs.forEach((it, i) => {
      assert.equal(it['@type'], 'ListItem');
      assert.equal(it.position, i + 1);
      assert.ok(it.name.length > 0);
      assert.match(it.item, /^https:\/\/zasyasolutions\.com\/.*\/$|^https:\/\/zasyasolutions\.com\/$/);
    });
    assert.equal(crumbs[1].item, 'https://zasyasolutions.com/services/');
    assert.equal(crumbs[2].item, `https://zasyasolutions.com/services/${s.slug}/`);
    const svc = nodes.find((n) => n['@type'] === 'Service')!;
    assert.equal(svc.url, `https://zasyasolutions.com/services/${s.slug}/`);
  }
});

test('no FAQPage JSON-LD on any service or pillar page; on-page Q&A text stays', () => {
  for (const s of SERVICES) {
    assert.equal(JSON.stringify(serviceJsonLd(s, s.slug)).includes('FAQPage'), false, s.slug);
  }
  const page = readFileSync(new URL('../src/app/services/[slug]/page.tsx', import.meta.url), 'utf8');
  assert.equal(/FAQPage/.test(page.replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, '')), false, 'template builds no FAQPage');
  assert.equal((page.match(/<FAQSection/g) ?? []).length, 2, 'pillar and service templates still render FAQSection');
});

test('the MCP page emits exactly Service and BreadcrumbList, with Services as its parent crumb', () => {
  const m = SERVICES.find((x) => x.slug === 'mcp-server-development')!;
  assert.ok(m, 'mcp-server-development exists');
  const nodes = serviceJsonLd(m, m.slug) as Node[];
  assert.deepEqual(nodes.map((n) => n['@type']).sort(), ['BreadcrumbList', 'Service']);
  assert.equal(JSON.stringify(nodes).includes('FAQPage'), false);
  const crumbs = nodes.find((n) => n['@type'] === 'BreadcrumbList')!.itemListElement!;
  assert.equal(crumbs[2].item, 'https://zasyasolutions.com/services/mcp-server-development/');
});

import './aliasHook.ts';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { isMergedPath, MERGED_PAGES } from '../src/data/mergedPages.ts';
import { WEDGES } from '../src/data/wedges.ts';

const data = await import('../src/data/index.ts');
const { SERVICES, SERVICE_PILLARS, PRODUCTS, INDUSTRIES } = data;

// The root layout appends this to every <title>; the 60-character budget is on what the browser shows.
const TITLE_SUFFIX = ' — Zasya Solutions';
const SLUG = 'mcp-server-development';
const mcp = SERVICES.find((s) => s.slug === SLUG)!;

const strings = (v: unknown): string[] => JSON.stringify(v ?? []).match(/"(?:[^"\\]|\\.)*"/g)?.map((s) => JSON.parse(s) as string) ?? [];
const values = (v: unknown): string[] => (typeof v === 'string' ? [v] : v && typeof v === 'object' ? Object.values(v).flatMap(values) : []);
const pageText = values(mcp).join(' ');
const lower = pageText.toLowerCase();
// The CTA block carries the booking URL (deskchime.com), which is plumbing, not proof.
const proseLower = values({ ...mcp, cta: undefined }).join(' ').toLowerCase();

/**
 * The only product connectors the page may name as proof.
 *
 * Source: zasya-strategy/positioning-2026-11.md, §4 "The MCP page (#28785)":
 *   "Proof is 'our own products ship MCP connectors' (DialOnCloud, Zasya Ops /
 *   HRM Insights per Anil). No tool counts or usage numbers may be quoted until
 *   they have register rows." (line 81; §3 table line 53 and §5.2 say the same
 *   of DialOnCloud, "the middle system that customers connect their own AI to").
 * Zasya Ops / HRM Insights is named only "per Anil", with nothing in the claims
 * register, so it stays out until there is a row. 00-claims-register.md names no
 * MCP connector at all.
 */
const PROOF_ALLOWLIST = ['DialonCloud'];
const NOT_ALLOWED_AS_PROOF = ['Zasya Ops', 'HRM Insights', 'DeskChime', 'Smriti', 'Saarthi', 'Folio Ripple', 'Zasya Watch'];

test('the service record exists and is routable at /services/mcp-server-development/', () => {
  assert.ok(mcp, 'SERVICES has mcp-server-development');
  assert.equal(SERVICES.filter((s) => s.slug === SLUG).length, 1);
  assert.equal(isMergedPath(`/services/${SLUG}/`), false);
  assert.equal(new Set(SERVICES.map((s) => s.num)).size, SERVICES.length, 'service numbers are unique');
  assert.ok(SERVICE_PILLARS.some((p) => p.slug === mcp.pillar));
});

test('title is 60 characters or fewer as rendered, and built on "mcp server development"', () => {
  const rendered = mcp.seoTitle + TITLE_SUFFIX;
  assert.ok(rendered.length <= 60, `${rendered.length}: ${rendered}`);
  assert.match(mcp.seoTitle.toLowerCase(), /mcp server development/);
});

test('meta description is 160 characters or fewer, with the primary and a secondary phrase', () => {
  assert.ok(mcp.seoDesc.length <= 160, `${mcp.seoDesc.length}`);
  assert.match(mcp.seoDesc.toLowerCase(), /mcp server development/);
  assert.match(mcp.seoDesc.toLowerCase(), /chatgpt crm integration/);
});

test('H1 is built on "mcp server development"', () => {
  assert.ok(mcp.h1, 'h1 is set');
  assert.match(mcp.h1!.toLowerCase(), /mcp server development/);
});

test('wording phrases appear in the copy; targeted-elsewhere phrases do not', () => {
  for (const phrase of ['custom mcp server development', 'mcp integration services', 'chatgpt crm integration']) {
    assert.ok(lower.includes(phrase), phrase);
  }
  assert.equal(lower.includes('ai automation agency'), false, 'belongs to /services/ai-automation/');
  assert.equal(lower.includes('connect claude to shopify'), false, 'future blog post');
  assert.equal(strings(mcp).some((s) => s.includes('/insights/')), false, 'no blog link: the post does not exist yet');
});

test('guardrails are stated: read access, draft-only writes, human approval, audit trail', () => {
  assert.match(lower, /read access/);
  assert.match(lower, /draft/);
  assert.match(lower, /approv/);
  assert.match(lower, /audit trail/);
  assert.ok(lower.includes('bring your own ai'));
  const steps = [...(mcp.mechanism?.steps ?? []), ...(mcp.mechanism?.branches ?? []).map((b) => b.step), ...(mcp.mechanism?.end ? [mcp.mechanism.end] : [])];
  assert.ok(steps.some((s) => s.tone === 'gate'), 'the mechanism has a gate');
  assert.ok(mcp.mechanism?.caption, 'the figure is captioned');
});

test('AI is "bring your own", never ours', () => {
  const banned = [/\bour (own )?ai\b/, /\bour ai model/, /proprietary ai/, /ai-powered/, /\bour (own )?(llm|model)\b/];
  for (const re of banned) assert.equal(re.test(lower), false, String(re));
});

test('no market statistics or third-party usage figures', () => {
  assert.equal(/klaviyo/.test(lower), false, 'no Klaviyo MCP usage example');
  assert.equal(/\d+\s*%|percent/.test(lower), false);
});

test('proof is limited to the allowlist, and every proof item is on it', () => {
  const proof = mcp.sections?.find((s) => /proof/i.test(s.eyebrow));
  assert.ok(proof, 'a Proof section exists');
  assert.ok(proof!.items.length > 0);
  for (const item of proof!.items) {
    assert.ok(PROOF_ALLOWLIST.some((p) => p.toLowerCase() === item.name.toLowerCase()), `${item.name} is not on the proof allowlist`);
  }
  for (const name of NOT_ALLOWED_AS_PROOF) assert.equal(proseLower.includes(name.toLowerCase()), false, `${name} is not an approved connector`);
  assert.ok(PROOF_ALLOWLIST.every((p) => PRODUCTS.some((x) => x.name === p)), 'allowlist names are real products on the site');
});

test('no unsourced numbers in the new copy', () => {
  // Step numerals in the mechanism figure ("01", "04a") are sequence labels, not figures.
  const mechanism = JSON.parse(JSON.stringify(mcp.mechanism), (k, v) => (k === 'n' ? undefined : v));
  const copy = { ...mcp, mechanism, engagementProcess: undefined, num: undefined, cta: undefined };
  assert.deepEqual(values(copy).filter((s) => !s.startsWith('/')).join(' ').match(/\S*\d\S*/g) ?? [], []);
});

test('the booking CTA reuses the site booking link', () => {
  assert.equal(mcp.cta?.primaryUrl, 'https://deskchime.com/book/zasyasolutions/discovery-call');
});

test('outbound links are canonical, trailing-slash, not redirected, and never into a wedge', () => {
  const links = strings({ ...mcp, cta: undefined }).filter((s) => s.startsWith('/'));
  assert.ok(links.length >= 3);
  for (const l of links) {
    assert.match(l, /\/$/, `${l} has a trailing slash`);
    assert.equal(isMergedPath(l), false, `${l} is redirected`);
    assert.equal(l in MERGED_PAGES, false);
    assert.equal(l.startsWith('/for/'), false);
  }
  assert.ok(links.includes('/products/dialoncloud/'));
  assert.equal(JSON.stringify(WEDGES).includes(SLUG), false);
  assert.ok(INDUSTRIES.some((i) => i.slug === 'logistics'));
});

test('at least three inbound links: AI & automation pillar, API integrations, DialonCloud, Shopify', () => {
  const pillar = SERVICE_PILLARS.find((p) => p.slug === 'ai-automation')!;
  assert.ok(pillar.subServiceSlugs.includes(SLUG), 'pillar lists it');
  assert.equal(mcp.pillar, 'ai-automation', 'so the pillar page grid renders it');
  assert.equal(isMergedPath('/services/ai-automation/'), false, 'the pillar is the canonical, not merged elsewhere');
  const api = SERVICES.find((s) => s.slug === 'api-integrations')!;
  assert.ok(api.relatedServiceSlugs?.includes(SLUG), 'api-integrations links in');
  const shopify = SERVICES.find((s) => s.slug === 'shopify-development')!;
  assert.ok(shopify.relatedServiceSlugs?.includes(SLUG), 'the Shopify page links in');
  const dc = PRODUCTS.find((p) => p.slug === 'dialoncloud')!;
  assert.equal(isMergedPath('/products/dialoncloud/'), false);
  assert.ok(dc.relatedServiceSlugs?.includes(SLUG), 'the DialonCloud product page links in');
  for (const s of [api, shopify]) assert.ok((s.relatedServiceSlugs ?? []).length <= 5, `${s.slug} stays at five related services or fewer`);
});

test('the hero artwork has its own MCP variant, not a fallback label', () => {
  const art = readFileSync(new URL('../src/components/v3/ServiceArtwork.tsx', import.meta.url), 'utf8');
  assert.match(art, /'mcp-server-development': \{ icon: '\w+', label: 'MCP SERVER DEVELOPMENT'/);
  assert.match(art, /\| 'mcp-server-development'/);
});

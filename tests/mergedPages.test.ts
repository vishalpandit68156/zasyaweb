import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MERGED_PAGES, isMergedPath, mergedSlugs, applyMerges } from '../src/data/mergedPages.ts';

type Rule = { source: string; destination: string; permanent: boolean };

test('13 merged pages, every canonical is itself not merged (no chains)', () => {
  assert.equal(Object.keys(MERGED_PAGES).length, 13);
  for (const [from, to] of Object.entries(MERGED_PAGES)) {
    assert.match(from, /^\/[a-z0-9/-]+\/$/, from);
    assert.match(to, /^\/[a-z0-9/-]+\/$/, to);
    assert.equal(MERGED_PAGES[to], undefined, `${from} -> ${to} is a chain`);
    assert.notEqual(from, to);
  }
});

test('AC1: every merged URL becomes a permanent rule to its canonical', () => {
  const rules = applyMerges([]);
  for (const [from, to] of Object.entries(MERGED_PAGES)) {
    const r = rules.find((x: Rule) => x.source === from);
    assert.ok(r, `rule for ${from}`);
    assert.equal(r.destination, to);
    assert.equal(r.permanent, true);
  }
});

test('AC1: existing rules pointing at a merged URL are re-pointed in one hop', () => {
  const input: Rule[] = [
    { source: '/old-a', destination: '/services/cloud-devops-reliability/', permanent: true },
    { source: '/old-b/', destination: '/solutions/mvp-to-platform/', permanent: true },
    { source: '/old-c/', destination: '/solutions/crm-lead-automation/', permanent: true },
    { source: '/old-d', destination: 'https://cms.zasyasolutions.com/x', permanent: true },
  ];
  const out = applyMerges(input);
  const get = (s: string) => out.find((x: Rule) => x.source === s)!.destination;
  assert.equal(get('/old-a'), '/services/devops-cloud/');
  assert.equal(get('/old-b/'), '/services/custom-software-development/');
  assert.equal(get('/old-c/'), '/solutions/crm-lead-automation/');
  assert.equal(get('/old-d'), 'https://cms.zasyasolutions.com/x');
  const merged = new Set(Object.keys(MERGED_PAGES));
  for (const r of out) assert.equal(merged.has(r.destination), false, `${r.source} still targets a merged URL`);
});

test('merge rules come before any wildcard so order does not matter', () => {
  const out = applyMerges([{ source: '/solutions/:slug*', destination: '/x/', permanent: true }]);
  assert.equal(out[out.length - 1].source, '/solutions/:slug*');
});

test('helpers: isMergedPath ignores slash form, mergedSlugs per section', () => {
  assert.equal(isMergedPath('/solutions/mvp-to-platform'), true);
  assert.equal(isMergedPath('/solutions/mvp-to-platform/'), true);
  assert.equal(isMergedPath('/solutions/crm-lead-automation/'), false);
  assert.ok(mergedSlugs('solutions').includes('workflow-automation'));
  assert.ok(mergedSlugs('services').includes('core-engineering'));
  assert.deepEqual(mergedSlugs('insights').sort(), ['ai-workflows', 'automation-flows']);
});

test('legacy WordPress prefixes for merged insights go straight to the canonical (no two-hop via /insights/:slug)', () => {
  const out = applyMerges([{ source: '/blog/:slug', destination: '/insights/:slug/', permanent: true }]);
  for (const prefix of ['/resources/blog', '/resources/insights', '/resources/uncategorized', '/blog']) {
    for (const slug of ['ai-workflows', 'automation-flows']) {
      const r = out.find((x: Rule) => x.source === `${prefix}/${slug}/`);
      assert.ok(r, `${prefix}/${slug}`);
      assert.equal(r.destination, MERGED_PAGES[`/insights/${slug}/`]);
      assert.ok(out.findIndex((x: Rule) => x.source === r.source) < out.findIndex((x: Rule) => x.source === '/blog/:slug'));
    }
  }
});

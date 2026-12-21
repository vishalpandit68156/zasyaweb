import './aliasHook.ts';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isMergedPath } from '../src/data/mergedPages.ts';
import { RETIRED_SLUGS } from '../src/data/retiredPosts.ts';

const { SERVICES, SERVICE_PILLARS, INSIGHTS } = await import('../src/data/index.ts');

// The canonicals that render a "Further reading" band. The two industry pages
// have no related-posts field or band (see the T-28775 report).
const CANONICAL_SLUGS = [
  'ai-automation',
  'business-process-automation',
  'email-marketing-systems',
  'custom-software-development',
  'application-modernization',
  'internal-tools',
  'devops-cloud',
];

const record = (slug: string) => [...SERVICE_PILLARS, ...SERVICES].find((r) => r.slug === slug)!;
const sets = CANONICAL_SLUGS.map((slug) => ({ slug, related: record(slug).relatedInsightSlugs ?? [] }));

test('AC5: every canonical has a non-empty related set that resolves to a real post', () => {
  const known = new Set(INSIGHTS.map((i) => i.slug));
  for (const { slug, related } of sets) {
    assert.ok(related.length > 0, `${slug} has no related posts`);
    assert.equal(new Set(related).size, related.length, `${slug} repeats a post`);
    for (const r of related) assert.ok(known.has(r), `${slug} points at unknown post ${r}`);
  }
});

test('AC5: no related set contains a merged or retired post', () => {
  for (const { slug, related } of sets) {
    for (const r of related) {
      assert.ok(!isMergedPath(`/insights/${r}/`), `${slug} links merged post ${r}`);
      assert.ok(!RETIRED_SLUGS.has(r), `${slug} links retired post ${r}`);
    }
  }
});

test('AC5: related sets differ by topic, at least 3 distinct sets and never the same three everywhere', () => {
  const key = (r: string[]) => [...r].sort().join('|');
  const distinct = new Set(sets.map((s) => key(s.related)));
  assert.ok(distinct.size >= 3, `only ${distinct.size} distinct sets`);
  assert.equal(distinct.size, sets.length, 'two canonicals share an identical set');
});

import './aliasHook.ts';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MERGED_PAGES } from '../src/data/mergedPages.ts';

const data = await import('../src/data/index.ts');
const folded = await import('../src/lib/folded.ts');
const { SERVICES, SERVICE_PILLARS, INDUSTRIES } = data;

type Fold = { path: string; before: string[]; after: string[]; faq: { q: string; a: string }[]; skipped: { reason: string; text: string }[] };

const strings = (v: unknown): string[] => JSON.stringify(v ?? []).match(/"(?:[^"\\]|\\.)*"/g)?.map((s) => JSON.parse(s) as string) ?? [];

function foldOf(canonical: string): Fold {
  const [, section, slug] = canonical.split('/');
  if (section === 'industries') {
    const rec = INDUSTRIES.find((x) => x.slug === slug)!;
    const r = folded.foldIndustry(rec);
    return { path: canonical, before: strings(rec), after: strings(r.record), faq: r.record.faq, skipped: r.skipped };
  }
  const pillar = SERVICE_PILLARS.find((x) => x.slug === slug);
  if (pillar) {
    const r = folded.foldPillar(pillar);
    return { path: canonical, before: strings(pillar), after: strings(r.record), faq: r.record.faq, skipped: r.skipped };
  }
  const rec = SERVICES.find((x) => x.slug === slug)!;
  const r = folded.foldService(rec);
  return { path: canonical, before: strings(rec), after: strings(r.record), faq: r.record.faq, skipped: r.skipped };
}

const CANONICALS: string[] = folded.FOLD_CANONICALS;

test('nine canonicals receive folded copy', () => {
  assert.equal(CANONICALS.length, 9);
});

test('AC4: every canonical with a merged source gains copy, and every canonical record exists', () => {
  for (const c of CANONICALS) {
    const f = foldOf(c);
    assert.ok(f.after.length >= f.before.length, `${c} lost text`);
  }
  // The pages that carry the big merged solutions must actually grow.
  for (const c of ['/services/ai-automation/', '/services/business-process-automation/', '/services/email-marketing-systems/', '/industries/ecommerce/', '/industries/logistics/', '/services/custom-software-development/', '/services/application-modernization/', '/services/internal-tools/']) {
    const f = foldOf(c);
    assert.ok(f.after.length > f.before.length, `${c} gained nothing from its merged sources`);
  }
});

test('AC4: folded lists carry no duplicate item and no duplicate FAQ question', () => {
  for (const c of CANONICALS) {
    const f = foldOf(c);
    const qs = f.faq.map((x) => x.q.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim());
    assert.equal(new Set(qs).size, qs.length, `${c} repeats a FAQ question`);
    const [, section, slug] = c.split('/');
    const rec = section === 'industries' ? foldIndustry(slug) : section === 'services' ? foldedRecord(slug) : null;
    for (const [key, list] of Object.entries(rec ?? {})) {
      if (!Array.isArray(list) || list.some((x) => typeof x !== 'string')) continue;
      const norm = (list as string[]).map((x) => x.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim());
      assert.equal(new Set(norm).size, norm.length, `${c} ${key} has a repeated item`);
    }
  }
});

function foldIndustry(slug: string) {
  return folded.foldIndustry(INDUSTRIES.find((x) => x.slug === slug)!).record as unknown as Record<string, unknown>;
}
function foldedRecord(slug: string) {
  const pillar = SERVICE_PILLARS.find((x) => x.slug === slug);
  if (pillar) return folded.foldPillar(pillar).record as unknown as Record<string, unknown>;
  return folded.foldService(SERVICES.find((x) => x.slug === slug)!).record as unknown as Record<string, unknown>;
}

test('AC4: nothing folded links to, or names, a merged URL', () => {
  const merged = Object.keys(MERGED_PAGES);
  for (const c of CANONICALS) {
    const f = foldOf(c);
    const added = f.after.filter((s) => !f.before.includes(s));
    for (const s of added) for (const m of merged) assert.ok(!s.includes(m), `${c}: folded text mentions ${m}`);
  }
});

test('AC4/positioning: folded text names no startups and carries no figure or duration', () => {
  for (const c of CANONICALS) {
    const f = foldOf(c);
    const added = f.after.filter((s) => !f.before.includes(s));
    for (const s of added) {
      assert.ok(!/start-?ups?\b|\bfounders?\b|\binvestors?\b|\bseed-stage\b|\bhackathon\b/i.test(s), `${c}: startup copy folded: ${s}`);
      assert.ok(!/\b(two|three|four|five|six|ten|twice)\s+(times|as)\b|\d+\s*[–-]\s*\d+|\d+\s*(%|k\b|x\b|weeks?|days?|hours?|months?|years?|\+)|[$₹£€]\s?\d/i.test(s), `${c}: unsourced figure folded: ${s}`);
    }
  }
});

test('AC4: titles and descriptions of the canonicals are unique and within 60 / 160', () => {
  const rows = CANONICALS.map((c) => {
    const [, section, slug] = c.split('/');
    const r = section === 'industries' ? INDUSTRIES.find((x) => x.slug === slug)! : [...SERVICE_PILLARS, ...SERVICES].find((x) => x.slug === slug)!;
    return { c, t: r.seoTitle, d: r.seoDesc };
  });
  for (const r of rows) {
    // layout.tsx appends " — Zasya Solutions" (18 chars) to every title.
    assert.ok(r.t.length + 18 <= 60, `${r.c} title too long: ${r.t.length + 18}`);
    assert.ok(r.d.length <= 160, `${r.c} description too long: ${r.d.length}`);
  }
  assert.equal(new Set(rows.map((r) => r.t)).size, rows.length, 'duplicate titles');
  assert.equal(new Set(rows.map((r) => r.d)).size, rows.length, 'duplicate descriptions');
});

test('near-duplicate deliverables on /services/ai-automation/ are dropped, their first twin stays', () => {
  const pillar = SERVICE_PILLARS.find((x) => x.slug === 'ai-automation')!;
  const list = folded.foldPillar(pillar).record.whatWeDeliver;
  for (const dup of folded.NEAR_DUPLICATES) assert.ok(!list.includes(dup), `"${dup}" should not be listed`);
  assert.ok(list.includes('Lead qualification workflows'));
  assert.ok(list.includes('Meeting and action item summaries'));
});

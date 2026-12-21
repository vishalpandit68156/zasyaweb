import { SERVICES, SERVICE_PILLARS, SOLUTIONS } from '@/data';
import type { FAQ, Service, ServicePillar, Industry, Solution } from '@/data';
import { MERGED_PAGES, canonicalFor, isMergedPath } from '@/data/mergedPages';

/**
 * Merged-page copy carried onto the canonical (T-28775, AC4).
 *
 * The merged pages' data records stay in `src/data/index.ts`, but their routes
 * 301, so their copy would vanish from the site. Rather than copy it, this
 * derives it at render time: every entry of MERGED_PAGES whose target is the
 * canonical and which has a data record is a *source*, and each source's list
 * fields are appended to the canonical's own list in the band that already
 * renders that list. No new band, heading or visual style is introduced, and
 * no copy is written here.
 *
 * Kept out of the canonical when:
 *  - the canonical already says it (token overlap, see `isDup`), so where both
 *    say the same thing the canonical wins;
 *  - the text names startups (not the buyer, positioning-2026-11 §2) or carries
 *    a figure / duration with no claims-register row (`unsourced`).
 * Everything skipped is returned in `skipped`, so a reviewer can see it.
 */

export interface Skipped {
  from: string;
  field: string;
  reason: 'duplicate' | 'startup' | 'unsourced-number';
  text: string;
}

const STOP = new Set(['the', 'and', 'for', 'with', 'that', 'this', 'are', 'you', 'your', 'our', 'not', 'from', 'into', 'than', 'then', 'when', 'what', 'they', 'their', 'will', 'can', 'has', 'have', 'been', 'its', 'any', 'all', 'but', 'who']);

function tokens(text: string): Set<string> {
  return new Set(
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, ' ')
      .split(' ')
      .map((w) => w.replace(/(ing|ed|es|s)$/, ''))
      .filter((w) => w.length > 2 && !STOP.has(w)),
  );
}

/** Containment of the smaller token set in the larger one. */
function overlap(a: string, b: string): number {
  const A = tokens(a);
  const B = tokens(b);
  if (A.size === 0 || B.size === 0) return 0;
  let hit = 0;
  for (const t of A) if (B.has(t)) hit += 1;
  return hit / Math.min(A.size, B.size);
}

const DUP_AT = 0.7;

/**
 * Pairs the containment score misses because the wording differs, not the
 * meaning (found by reading /services/ai-automation/ on 2026-11-21). The first
 * of each pair stays; the one listed here is dropped when it is folded in.
 * Kept as an explicit list on purpose: a looser threshold also merges items
 * that are genuinely different ("Ticket triage and support classification" vs
 * "Support ticket routing and escalation").
 */
export const NEAR_DUPLICATES = new Set<string>([
  'Lead qualification and scoring automation', // = "Lead qualification workflows"
  'Meeting and document summarization pipelines', // = "Meeting and action item summaries"
]);

const isDup = (text: string, pool: string[]) => NEAR_DUPLICATES.has(text) || pool.some((p) => overlap(text, p) >= DUP_AT);
/** Questions are short, so two phrasings of one question overlap less than two list items do. */
const FAQ_DUP_AT = 0.6;

const NUMBER_CLAIM = /\b(two|three|four|five|six|ten|twice)\s+(times|as)\b|\d+\s*[–-]\s*\d+|\d+\s*(%|k\b|x\b|weeks?|days?|hours?|hrs?|months?|years?|\+)|[$₹£€]\s?\d/i;
const STARTUP = /start-?ups?\b|\bfounders?\b|\binvestors?\b|\bseed-stage\b|\bhackathon\b/i;

function screen(text: string): Skipped['reason'] | null {
  if (STARTUP.test(text)) return 'startup';
  if (NUMBER_CLAIM.test(text)) return 'unsourced-number';
  return null;
}

type Source = Service | Solution | ServicePillar;

/** Merged paths that fold into `canonical`, with their data record. */
export function foldSources(canonical: string): { path: string; rec: Source }[] {
  const out: { path: string; rec: Source }[] = [];
  for (const [from, to] of Object.entries(MERGED_PAGES)) {
    if (to !== canonical) continue;
    const [, section, slug] = from.split('/');
    const pool: Source[] = section === 'services' ? [...SERVICE_PILLARS, ...SERVICES] : section === 'solutions' ? SOLUTIONS : [];
    const rec = pool.find((r) => r.slug === slug);
    if (rec) out.push({ path: from, rec });
  }
  return out;
}

/** The lists a canonical renders, by the field a source's list lands in. */
interface Lists {
  problems: string[];
  whatWeDeliver: string[];
  whoFor: string[];
  stack: string[];
  whyZasya: Array<{ t: string; d: string }>;
  faq: FAQ[];
}

function addStrings(
  into: string[],
  items: string[] | undefined,
  ctx: { from: string; field: string },
  skipped: Skipped[],
  allow: (text: string) => boolean = () => true,
) {
  for (const text of items ?? []) {
    if (!allow(text)) continue;
    const bad = screen(text);
    if (bad) {
      skipped.push({ ...ctx, reason: bad, text });
    } else if (isDup(text, into)) {
      skipped.push({ ...ctx, reason: 'duplicate', text });
    } else {
      into.push(text);
    }
  }
}

function absorb(lists: Lists, sources: { path: string; rec: Source }[], skipped: Skipped[]) {
  for (const { path: from, rec } of sources) {
    const r = rec as Partial<Service & Solution & ServicePillar>;
    const at = (field: string) => ({ from, field });
    addStrings(lists.problems, r.problems, at('problems'), skipped);
    addStrings(lists.problems, r.signs, at('signs'), skipped);
    addStrings(lists.whatWeDeliver, r.whatWeDeliver, at('whatWeDeliver'), skipped);
    addStrings(lists.whatWeDeliver, r.builds, at('builds'), skipped);
    addStrings(lists.whatWeDeliver, r.scope, at('scope'), skipped);
    addStrings(lists.whatWeDeliver, r.projectTypes, at('projectTypes'), skipped);
    addStrings(lists.whoFor, r.whoFor, at('whoFor'), skipped);
    addStrings(lists.stack, r.integrations, at('integrations'), skipped);
    addStrings(lists.stack, r.stack, at('stack'), skipped);
    for (const w of r.whyZasya ?? []) {
      const text = `${w.t}. ${w.d}`;
      const bad = screen(text);
      if (bad) skipped.push({ ...at('whyZasya'), reason: bad, text });
      else if (lists.whyZasya.some((x) => overlap(x.t, w.t) >= DUP_AT || overlap(`${x.t} ${x.d}`, text) >= DUP_AT)) {
        skipped.push({ ...at('whyZasya'), reason: 'duplicate', text });
      } else lists.whyZasya.push(w);
    }
    for (const f of r.faq ?? []) {
      const text = `${f.q} ${f.a}`;
      const bad = screen(text);
      if (bad) skipped.push({ ...at('faq'), reason: bad, text: f.q });
      else if (lists.faq.some((x) => overlap(x.q, f.q) >= FAQ_DUP_AT)) skipped.push({ ...at('faq'), reason: 'duplicate', text: f.q });
      else lists.faq.push(f);
    }
  }
}

export interface FoldedExtras {
  mechanism?: Service['mechanism'];
  principlesSection?: Service['principlesSection'];
}

function extrasFrom(sources: { rec: Source }[], own: FoldedExtras): FoldedExtras {
  let { mechanism, principlesSection } = own;
  for (const { rec } of sources) {
    const r = rec as Partial<Service & Solution>;
    mechanism ??= r.mechanism;
    // A solution's `contextNote` ("Where X should not be used") is the same
    // shape as a service's principlesSection title + body, minus the lists.
    principlesSection ??= r.principlesSection ?? (r.contextNote ? { title: r.contextNote.title, body: r.contextNote.body } : undefined);
  }
  return { mechanism, principlesSection };
}

const emptyLists = (): Lists => ({ problems: [], whatWeDeliver: [], whoFor: [], stack: [], whyZasya: [], faq: [] });

export interface FoldResult<T> {
  record: T;
  skipped: Skipped[];
}

/** A Service canonical with its merged sources' list items appended. */
export function foldService(s: Service): FoldResult<Service> {
  const sources = foldSources(`/services/${s.slug}/`);
  const skipped: Skipped[] = [];
  if (sources.length === 0) return { record: s, skipped };
  const lists: Lists = {
    problems: [...(s.problems ?? [])],
    whatWeDeliver: [...s.whatWeDeliver],
    whoFor: [...(s.whoFor ?? [])],
    stack: [...s.stack],
    whyZasya: [...(s.whyZasya ?? [])],
    faq: [...s.faq],
  };
  absorb(lists, sources, skipped);
  const extras = extrasFrom(sources, s);
  return {
    record: {
      ...s,
      problems: lists.problems.length ? lists.problems : s.problems,
      whatWeDeliver: lists.whatWeDeliver,
      whoFor: lists.whoFor.length ? lists.whoFor : s.whoFor,
      stack: lists.stack,
      whyZasya: lists.whyZasya.length ? lists.whyZasya : s.whyZasya,
      faq: lists.faq,
      mechanism: extras.mechanism,
      principlesSection: extras.principlesSection,
    },
    skipped,
  };
}

export interface FoldedPillar extends FoldedExtras {
  whoFor: string[];
  problems: string[];
  whatWeDeliver: string[];
  whyZasya: Array<{ t: string; d: string }>;
  faq: FAQ[];
}

/** What a pillar canonical carries from its merged sources: its own whoFor plus the folded bands. */
export function foldPillar(p: ServicePillar): FoldResult<FoldedPillar> {
  const sources = foldSources(`/services/${p.slug}/`);
  const skipped: Skipped[] = [];
  const lists = emptyLists();
  lists.whoFor = [...p.whoFor];
  absorb(lists, sources, skipped);
  const extras = extrasFrom(sources, {});
  return {
    record: {
      whoFor: lists.whoFor,
      problems: lists.problems,
      whatWeDeliver: lists.whatWeDeliver,
      whyZasya: lists.whyZasya,
      faq: lists.faq,
      ...extras,
    },
    skipped,
  };
}

/** An Industry canonical with a merged solution's signs, builds, scope and FAQ appended to its own lists. */
export function foldIndustry(ind: Industry): FoldResult<Industry> {
  const sources = foldSources(`/industries/${ind.slug}/`);
  const skipped: Skipped[] = [];
  if (sources.length === 0) return { record: ind, skipped };
  const struggles = [...ind.struggles];
  const builds = [...ind.builds];
  const automations = [...ind.automations];
  const faq = [...ind.faq];
  for (const { path: from, rec } of sources) {
    const r = rec as Solution;
    addStrings(struggles, r.signs, { from, field: 'signs' }, skipped);
    addStrings(builds, r.builds, { from, field: 'builds' }, skipped);
    addStrings(automations, r.scope, { from, field: 'scope' }, skipped);
    for (const f of r.faq ?? []) {
      const bad = screen(`${f.q} ${f.a}`);
      if (bad) skipped.push({ from, field: 'faq', reason: bad, text: f.q });
      else if (faq.some((x) => overlap(x.q, f.q) >= FAQ_DUP_AT)) skipped.push({ from, field: 'faq', reason: 'duplicate', text: f.q });
      else faq.push(f);
    }
  }
  return { record: { ...ind, struggles, builds, automations, faq }, skipped };
}

/** Every folded canonical path, for the tests and the audit. */
export const FOLD_CANONICALS: string[] = [...new Set(Object.values(MERGED_PAGES))];

/** Re-point a link at a merged page to its canonical; anything else is returned unchanged. */
export const liveHref = (href: string): string => (isMergedPath(href) ? canonicalFor(href) : href);

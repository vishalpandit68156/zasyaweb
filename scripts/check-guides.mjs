#!/usr/bin/env node
/**
 * Quality gate for the guides, and the coverage check for every page that
 * carries further reading.
 *
 * Run it after adding or editing a guide:
 *
 *   node scripts/check-guides.mjs
 *
 * ── Why it parses records rather than grepping slugs ────────────────────────
 *
 * An earlier version of this check matched `slug: "..."` anywhere inside a
 * section and reported 31 pages with one of them missing further reading. There
 * is no such page: `dialoncloud` is a nested `productProof.slug` inside the
 * email-marketing-automation solution, and the check had invented a gap that
 * then went into the content map. So records are found by their top-level brace
 * and slugs only read from a four-space-indented field.
 *
 * ── The redaction re-run ────────────────────────────────────────────────────
 *
 * import-doc.mjs screens the imported draft. This screens what actually shipped,
 * because the rewrite happens in between and can reintroduce a name. Same rule
 * list, imported from redaction-rules.mjs — two copies of a safety check is how
 * one of them silently stops matching.
 */
import fs from 'node:fs';
import { buildRules, scan } from './redaction-rules.mjs';

const src = fs.readFileSync('src/data/index.ts', 'utf8');
const fail = [];
const warn = (msg) => fail.push(msg);

/** Top-level records in an exported array, keyed by their own slug. */
function records(start, end) {
  const a = src.indexOf(`export const ${start}`);
  const b = src.indexOf(`export const ${end}`);
  if (a < 0 || b < 0) throw new Error(`cannot locate ${start}..${end}`);
  const out = new Map();
  const re = /^ {2}\{/gm;
  re.lastIndex = a;
  let m;
  while ((m = re.exec(src)) && m.index < b) {
    const st = m.index;
    let nxt = src.indexOf('\n  {', st + 3);
    const e = nxt !== -1 && nxt < b ? nxt : b;
    const chunk = src.slice(st, e);
    const sm = chunk.match(/^ {4}slug:\s*"([a-z0-9-]+)"/m);
    if (sm) out.set(sm[1], chunk);
  }
  return out;
}

const listOf = (chunk, field) => {
  const m = chunk.match(new RegExp(`^ {4}${field}:\\s*\\[([\\s\\S]*?)\\]`, 'm'));
  return m ? [...m[1].matchAll(/"([a-z0-9-]+)"/g)].map((x) => x[1]) : [];
};

const insights = records('INSIGHTS', 'HOW_WE_WORK');

/**
 * The corpus is the local insights merged with the WordPress feed, so
 * src/data alone cannot tell whether a link resolves — checking against it
 * reported thirteen good links to WordPress articles as broken.
 *
 * The last build already resolved the merged set, and every page it prerendered
 * is a slug that exists. That is the honest source and it needs no network. If
 * the site has not been built, WordPress-sourced links are skipped rather than
 * failed, and the run says so — a check that cannot see half the corpus must
 * not report confidently on it.
 */
const BUILT = '.next/server/app/insights';
const built = fs.existsSync(BUILT)
  ? new Set(fs.readdirSync(BUILT).filter((f) => f.endsWith('.html')).map((f) => f.slice(0, -5)))
  : null;
const knownSlug = (s) => insights.has(s) || (built ? built.has(s) : true);
const pages = {
  solutions: records('SOLUTIONS', 'SERVICE_PILLARS'),
  services: records('SERVICE_PILLARS', 'SERVICES: Service[]'),
  service: records('SERVICES: Service[]', 'CASE_STUDIES'),
};

/* ── Which insights are linked from somewhere ─────────────────────────────── */
const linked = new Set();
let pageCount = 0;
const bare = [];
for (const [kind, recs] of Object.entries(pages)) {
  for (const [slug, chunk] of recs) {
    pageCount++;
    const rel = listOf(chunk, 'relatedInsightSlugs');
    if (rel.length === 0) bare.push(`${kind}/${slug}`);
    for (const r of rel) {
      linked.add(r);
      if (!knownSlug(r)) warn(`${kind}/${slug} links "${r}", which resolves to no article`);
    }
  }
}

/* ── Per-guide checks ─────────────────────────────────────────────────────── */
const tagMap = src.slice(src.indexOf('export const LOCAL_TAG_MAP'));
const knownTags = [...tagMap.slice(0, tagMap.indexOf('};')).matchAll(/^\s*"?([A-Za-z &]+?)"?:\s*"/gm)].map((m) => m[1].trim());
const rules = buildRules();

const guides = [...insights].filter(([, chunk]) => /kind:\s*"guide"/.test(chunk));
console.log(
  built
    ? `${guides.length} guide(s), ${insights.size} local insights, ${built.size} in the built corpus, ${pageCount} pages\n`
    : `${guides.length} guide(s), ${insights.size} local insights, ${pageCount} pages — NO BUILD FOUND, WordPress links unchecked\n`,
);

for (const [slug, chunk] of guides) {
  const at = (msg) => warn(`${slug}: ${msg}`);
  if (/TODO/.test(chunk)) at('still contains TODO from the import draft');

  const blocks = [...chunk.matchAll(/type:\s*"(p|h2|h3|ul|ol|blockquote|figure)"/g)].map((m) => m[1]);
  if (blocks.length < 12) at(`only ${blocks.length} content blocks — too thin to be a guide`);
  if (!blocks.includes('h2')) at('has no h2 — an unstructured wall is not a guide');

  const desc = (chunk.match(/^ {4}desc:\s*\n?\s*"([\s\S]*?)",\n/m) || [])[1] || '';
  if (desc.replace(/\s+/g, ' ').length < 60) at('desc is missing or too short to work as a meta description');

  const tag = (chunk.match(/^ {4}tag:\s*"([^"]+)"/m) || [])[1];
  if (!tag) at('has no tag');
  else if (!knownTags.includes(tag)) at(`tag "${tag}" is not in LOCAL_TAG_MAP — it will fall back to the default category`);

  if (!/^ {4}read:\s*"[^"]+"/m.test(chunk)) at('has no read time');

  const sol = (chunk.match(/^ {4}relatedSolution:\s*"([^"]*)"/m) || [])[1] || '';
  const svc = (chunk.match(/^ {4}relatedService:\s*"([^"]*)"/m) || [])[1] || '';
  if (!sol && !svc) at('has no relatedSolution or relatedService — its "Apply this thinking" block will not render');
  if (sol && !pages.solutions.has(sol)) at(`relatedSolution "${sol}" is not a solution`);
  if (svc && !pages.service.has(svc) && !pages.services.has(svc)) at(`relatedService "${svc}" is not a service or pillar`);

  if (!linked.has(slug)) at('is not linked from any page — it is an orphan');

  const hits = scan(chunk, rules);
  for (const h of hits) at(`redaction — ${h.label}: ${h.text}`);
}

/* ── Count drift ──────────────────────────────────────────────────────────
   The number of case studies has been written into prose in four files and
   gone stale twice: `doc/case-studies-audit.md` §8 caught it at eleven, and
   the same drift was still there at twelve. Prose cannot be trusted to track
   an array, so assert it instead of re-reading it.

   Only CASE_STUDIES is checked. INSIGHTS is a hybrid count (local + WordPress)
   that no single file can state correctly, which is why its line says to run
   this script rather than naming a number. ─────────────────────────────────── */
const caseStudies = records('CASE_STUDIES', 'PRODUCTS');
const CASE_COUNT = caseStudies.size;

const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight',
  'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen',
  'seventeen', 'eighteen', 'nineteen', 'twenty'];

const numberOf = (raw) => (/^\d+$/.test(raw) ? Number(raw) : WORDS.indexOf(raw.toLowerCase()));

/* Only phrases that claim the TOTAL. "two studies carry an approved quote" is a
   subset and correct; "ten case studies marked draft" counts V4 artboards, of
   which there really are ten. Matching every "<n> studies" flagged both. */
const TOTAL_CLAIM = [
  /\ball (?:of the )?(\d{1,2}|[a-z]+)\s+(?:case\s+)?studies\b/i,
  // "The twelve studies:" — a total, because a list follows. Not "the four
  // studies with 0% overlap", which qualifies the noun and means a subset.
  /\bthe (\d{1,2}|[a-z]+)\s+(?:case\s+)?studies\**\s*[:.]/i,
  // The denominator of "2 of 12" is a total claim.
  /\b\d{1,2} of (?:the )?(\d{1,2})\b(?=[^\n]{0,40}?studies)/i,
  /\bthere are (\d{1,2}|[a-z]+)\s+(?:case\s+)?studies\b/i,
  /\bCASE_STUDIES\b[^\n]*?\(\*\*(\d{1,2})\*\*/,
  /\bCASE_STUDIES (?:holds|carries) (\d{1,2}|[a-z]+)\b/i,
  /\b(\d{1,2}|[a-z]+)\s+(?:case\s+)?studies (?:exist|are on file)\b/i,
];

for (const file of ['AGENTS.md', 'doc/site-reference.md', 'doc/v4-conformance.md',
  'doc/case-studies-audit.md', 'src/components/CaseStudyReference.tsx',
  'src/components/v3/CaseArtwork.tsx']) {
  if (!fs.existsSync(file)) continue;
  fs.readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
    for (const re of TOTAL_CLAIM) {
      const m = line.match(re);
      if (!m) continue;
      const n = numberOf(m[1]);
      if (n < 0) continue; // "the other studies", "the same studies"
      if (n !== CASE_COUNT) {
        warn(`${file}:${i + 1} says "${m[0].trim()}" but CASE_STUDIES holds ${CASE_COUNT}`);
      }
      break;
    }
  });
}

console.log(`CASE_STUDIES holds ${CASE_COUNT} studies\n`);

/* ── Report ──────────────────────────────────────────────────────────────── */
if (bare.length) console.log(`pages with no further reading (${bare.length}): ${bare.join(', ')}\n`);
else console.log(`every one of the ${pageCount} pages carries further reading\n`);

// Only local insights are reported: a WordPress article is retired by editing
// the feed, not by editing this repo, so it is not actionable from here.
const orphans = [...insights.keys()].filter((s) => !linked.has(s));
if (orphans.length) console.log(`local insights linked from no page (${orphans.length}): ${orphans.join(', ')}\n`);

if (fail.length) {
  console.log(`FAIL — ${fail.length} problem(s):`);
  for (const f of fail) console.log(`  ${f}`);
  process.exit(1);
}
console.log('PASS');

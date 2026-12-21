#!/usr/bin/env node
/**
 * Convert an exported internal doc into an insight draft, and report everything
 * about it that must not be published.
 *
 * Pair with `hrmreports/scripts/export-doc.mjs`, which owns the database side:
 *
 *   (in hrmreports)  node scripts/export-doc.mjs 229 > /tmp/doc-229.json
 *   (here)           node scripts/import-doc.mjs /tmp/doc-229.json
 *
 * ── What this is not ────────────────────────────────────────────────────────
 *
 * It is not a sync, and it deliberately cannot become one. It writes a draft to
 * a scratch path and never into src/data — a person redacts, rewrites for a
 * buyer rather than for a colleague, and commits. The pull request is the
 * review gate. If an internal doc could publish itself, a client name added
 * during delivery would go live unreviewed.
 *
 * ── The scan reports; it does not clean ─────────────────────────────────────
 *
 * Nothing is stripped automatically. A scrubber invites trust it cannot earn:
 * the miss you do not see is the one that publishes. Every hit is printed with
 * its line so a human decides, and the exit code is non-zero while any hit
 * remains, so this cannot be quietly piped into something that commits.
 */
import fs from 'node:fs';
import path from 'node:path';
import { buildRules, scan } from './redaction-rules.mjs';

const file = process.argv[2];
if (!file) {
  console.error('usage: node scripts/import-doc.mjs <exported-doc.json> [--out <dir>]');
  process.exit(2);
}
const outDir = process.argv.includes('--out')
  ? process.argv[process.argv.indexOf('--out') + 1]
  : (process.env.TMPDIR || '/tmp');

const doc = JSON.parse(fs.readFileSync(file, 'utf8'));
const body = String(doc.body_text || '');

/* ── Redaction ────────────────────────────────────────────────────────────────
 * Rules live in redaction-rules.mjs because check-guides.mjs re-runs the same
 * set against what actually shipped. A draft can pass here and then have a name
 * reintroduced during the rewrite.
 */
const hits = scan(body, buildRules());

/* ── Draft ────────────────────────────────────────────────────────────────────
 * Tiptap JSON → InsightSection[]. A structural mapping, not a guess: the editor
 * already recorded what is a heading and at what level, what is a list, and
 * where paragraphs break. (The earlier attempt read body_text, which arrives as
 * one unbroken line and collapsed a 10,000-character guide into a single
 * paragraph.)
 *
 * Unmapped node types are reported rather than dropped silently — a guide that
 * quietly loses its tables is worse than one that says it has them.
 */
const HEADING = { 1: 'h2', 2: 'h2', 3: 'h3', 4: 'h3', 5: 'h3', 6: 'h3' };
const unmapped = new Set();

const textOf = (node) =>
  (node.content || [])
    .map((c) => (c.type === 'text' ? c.text : c.type === 'hardBreak' ? ' ' : textOf(c)))
    .join('')
    .replace(/\s+/g, ' ')
    .trim();

function toBlocks(nodes) {
  const out = [];
  for (const n of nodes || []) {
    switch (n.type) {
      case 'heading': {
        const t = textOf(n);
        // h1 becomes h2: the page already renders the article title as the h1,
        // and a second one would compete with it.
        if (t) out.push({ type: HEADING[n.attrs?.level ?? 2] ?? 'h2', content: t });
        break;
      }
      case 'paragraph': {
        const t = textOf(n);
        if (t) out.push({ type: 'p', content: t });
        break;
      }
      case 'blockquote': {
        const t = textOf(n);
        if (t) out.push({ type: 'blockquote', content: t });
        break;
      }
      case 'bulletList':
      case 'orderedList': {
        const items = (n.content || []).map(textOf).filter(Boolean);
        if (items.length) out.push({ type: n.type === 'orderedList' ? 'ol' : 'ul', content: items });
        break;
      }
      case 'horizontalRule':
      case 'hardBreak':
        break;
      default:
        unmapped.add(n.type);
        // Keep whatever text it held rather than losing it.
        { const t = textOf(n); if (t) out.push({ type: 'p', content: t }); }
    }
  }
  return out;
}

const slug = String(doc.title).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
const blocks = doc.body_json ? toBlocks(doc.body_json.content) : [];
if (!doc.body_json) {
  console.error('warning: export has no body_json — re-export with the current export-doc.mjs.');
}

const draft = `// DRAFT from internal doc ${doc.id} — "${doc.title}" (${doc.updated_at})
// NOT PUBLISHABLE AS-IS. Resolve every finding in the redaction report, rewrite
// for a buyer rather than for a colleague, then paste into INSIGHTS in
// src/data/index.ts and add its relatedInsightSlugs + INSIGHT_TARGETS entries.
{
  slug: ${JSON.stringify(slug)},
  kind: "guide",
  tag: "TODO",            // must exist in LOCAL_TAG_MAP
  date: "TODO",
  datePublished: "TODO",
  read: "TODO",
  title: ${JSON.stringify(doc.title)},
  desc: "TODO",
  relatedSolution: "",    // or relatedService — see INSIGHT_TARGETS
  body: ${JSON.stringify(blocks, null, 2).split('\n').map((l, i) => (i ? '  ' + l : l)).join('\n')},
},
`;

const outFile = path.join(outDir, `insight-draft-${doc.id}.ts`);
fs.writeFileSync(outFile, draft);

console.log(`doc ${doc.id}: ${doc.title}`);
console.log(`  ${body.length} chars → ${blocks.length} blocks`);
if (unmapped.size) console.log(`  unmapped node types kept as paragraphs: ${[...unmapped].join(', ')}`);
console.log(`  draft: ${outFile}`);
console.log('');
if (hits.length === 0) {
  console.log('  redaction scan: no findings.');
  console.log('  A clean scan is not clearance — it checks patterns, not judgement. Read it.');
} else {
  const byLabel = hits.reduce((a, h) => ((a[h.label] = (a[h.label] || 0) + 1), a), {});
  console.log(`  redaction scan: ${hits.length} finding(s) — ${Object.entries(byLabel).map(([k, v]) => `${k}: ${v}`).join(', ')}`);
  console.log('');
  for (const h of hits.slice(0, 60)) {
    console.log(`    line ${String(h.line).padStart(4)}  ${h.label.padEnd(22)} ${h.text}`);
  }
  if (hits.length > 60) console.log(`    … ${hits.length - 60} more`);
  console.log('');
  console.log('  Nothing was removed. Resolve each above before this becomes an article.');
}
process.exit(hits.length ? 1 : 0);

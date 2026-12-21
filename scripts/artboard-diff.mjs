#!/usr/bin/env node
/**
 * artboard-diff — read the V4 artboards as data.
 *
 * The artboards in the canvas export (see ART below) are inline-styled HTML with
 * no class names, so every spec they carry is written out longhand on the
 * element. That makes them awkward to read and trivial to parse: a regex over
 * the inline `style` attribute recovers the exact numbers the drawing sets.
 *
 * This exists because `doc/brand-system.md` §6 settles three type questions by
 * counting artboards ("fifteen set the section eyebrow identically; none of
 * them uppercase it"), and nothing in the repo could reproduce that count. A
 * claim about 55 files that can only be checked by hand is a claim that stops
 * being checked.
 *
 * Read-only. Writes nothing, touches no page.
 *
 *   node scripts/artboard-diff.mjs eyebrows   — every section eyebrow, by spec
 *   node scripts/artboard-diff.mjs h2         — every h2, by spec
 *   node scripts/artboard-diff.mjs sections   — section order + background tone
 *   node scripts/artboard-diff.mjs hooks      — data-r fold hooks vs grid columns
 *   node scripts/artboard-diff.mjs cards      — radius, shadow and gutter usage
 */

import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * The export directory, resolved rather than hardcoded.
 *
 * It used to be a literal `../../Homepage recreation setup/`. The canvas was
 * re-exported on 2026-08-29 into `Homepage recreation setup (2)/` and the old
 * folder was deleted, so the literal resolved to nothing and this harness
 * simply stopped working — silently, because `readdirSync` on a missing path
 * throws somewhere the caller reads as "no artboards".
 *
 * `ARTBOARDS=<path>` overrides. Otherwise the newest matching directory wins,
 * so a third export called "(3)" costs nobody an afternoon.
 */
const ROOT = fileURLToPath(new URL('../../', import.meta.url));

function resolveArtboards() {
  if (process.env.ARTBOARDS) return process.env.ARTBOARDS.replace(/\/?$/, '/');
  const candidates = readdirSync(ROOT, { withFileTypes: true })
    .filter((e) => e.isDirectory() && e.name.startsWith('Homepage recreation setup'))
    .map((e) => join(ROOT, e.name) + '/')
    .filter((dir) => existsSync(join(dir, 'BrandGuidelines.dc.html')))
    .sort();
  if (!candidates.length) {
    throw new Error(
      `No canvas export found under ${ROOT}. Expected a directory named ` +
        '"Homepage recreation setup*" containing BrandGuidelines.dc.html, ' +
        'or set ARTBOARDS=<path>.'
    );
  }
  // Sorted, so "(2)" beats the unsuffixed original and "(10)" would need a
  // natural sort — say so rather than pretend otherwise.
  return candidates[candidates.length - 1];
}

const ART = resolveArtboards();

/** The chrome and the book are not pages; they answer different questions. */
const NOT_A_PAGE = new Set(['BrandGuidelines.dc.html', 'SiteNav.dc.html', 'SiteFooter.dc.html', 'SiteCrumbs.dc.html']);

export function artboards({ pagesOnly = true } = {}) {
  return readdirSync(ART)
    .filter((f) => f.endsWith('.dc.html'))
    .filter((f) => !pagesOnly || !NOT_A_PAGE.has(f))
    .sort();
}

const read = (f) => readFileSync(join(ART, f), 'utf8');

/** Inline styles only — `style="a:1;b:2"` into {a:'1',b:'2'}. */
function parseStyle(s) {
  const out = {};
  for (const decl of (s || '').split(';')) {
    const i = decl.indexOf(':');
    if (i < 0) continue;
    out[decl.slice(0, i).trim()] = decl.slice(i + 1).trim();
  }
  return out;
}

const textOf = (html) => html.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();

/** Line number of a character offset, so findings can cite `file:line`. */
const lineAt = (src, idx) => src.slice(0, idx).split('\n').length;

/**
 * Every element carrying an inline style, with its tag, style map, own text and
 * source line. One pass; each view below filters it.
 */
function elements(file) {
  const src = read(file);
  const out = [];
  // Opening tags only, with the immediate text run that follows. Matching the
  // closing tag instead makes every `<section>` swallow its own children — the
  // lazy body consumes them and `lastIndex` steps past, so a whole page reduces
  // to four matches. Leaf elements carry the specs, and they have no children.
  const re = /<(\w+)([^>]*\sstyle="([^"]*)"[^>]*)>([^<]*)/g;
  let m;
  while ((m = re.exec(src))) {
    out.push({
      file,
      tag: m[1],
      attrs: m[2],
      style: parseStyle(m[3]),
      text: textOf(m[4]),
      line: lineAt(src, m.index),
    });
  }
  return out;
}

/**
 * A section eyebrow: the mono label immediately above a section heading.
 *
 * Identified by shape rather than by position — mono family, small, letter-spaced,
 * short text. `display:block` separates it from the inline mono used in running
 * copy and from chips, which are flex.
 */
function eyebrows(file) {
  return elements(file).filter((e) => {
    const s = e.style;
    const mono = /mono/i.test(s['font-family'] || '');
    const size = parseFloat(s['font-size']);
    return (
      mono &&
      s['letter-spacing'] &&
      size >= 10 && size <= 14 &&
      (s.display === 'block' || s.display === 'inline-flex') &&
      e.text.length > 0 && e.text.length < 46 &&
      !/^\d+$/.test(e.text)
    );
  });
}

const SPEC = (s) =>
  [
    s['font-weight'] || '400',
    s['font-size'] || '?',
    s['letter-spacing'] || 'none',
    s['text-transform'] || 'none',
    (s.color || '?').replace(/var\(|\)/g, ''),
  ].join(' · ');

const tally = (rows, key) => {
  const m = new Map();
  for (const r of rows) {
    const k = key(r);
    if (!m.has(k)) m.set(k, []);
    m.get(k).push(r);
  }
  return [...m.entries()].sort((a, b) => b[1].length - a[1].length);
};

const cmd = process.argv[2] || 'eyebrows';
const files = artboards();

if (cmd === 'eyebrows') {
  const all = files.flatMap(eyebrows);
  console.log(`# section eyebrows — ${all.length} across ${files.length} page artboards\n`);
  for (const [spec, rows] of tally(all, (r) => SPEC(r.style))) {
    const upper = rows.filter((r) => r.text === r.text.toUpperCase() && /[A-Z]/.test(r.text)).length;
    console.log(`${String(rows.length).padStart(4)}×  ${spec}`);
    console.log(`       written-uppercase: ${upper}/${rows.length}   files: ${new Set(rows.map((r) => r.file)).size}`);
    console.log(`       e.g. ${rows.slice(0, 3).map((r) => `${r.file}:${r.line} "${r.text}"`).join('  |  ')}\n`);
  }
}

if (cmd === 'h2') {
  const all = files.flatMap((f) => elements(f).filter((e) => e.tag === 'h2'));
  console.log(`# h2 — ${all.length} across ${files.length} page artboards\n`);
  for (const [spec, rows] of tally(all, (r) => {
    const s = r.style;
    return `${s['font-weight']} · ${s['font-size']} · lh ${s['line-height']} · ls ${s['letter-spacing']}`;
  })) {
    const hang = rows.filter((r) => /-\.0?4\d*em/.test(r.style.margin || '')).length;
    console.log(`${String(rows.length).padStart(4)}×  ${spec}`);
    console.log(`       optical hang in margin: ${hang}/${rows.length}   files: ${new Set(rows.map((r) => r.file)).size}`);
    console.log(`       e.g. ${rows.slice(0, 3).map((r) => `${r.file}:${r.line}`).join('  ')}\n`);
  }
}

if (cmd === 'sections') {
  const TONE = (bg) =>
    /--ink3/.test(bg) ? 'ink3' : /--ink2/.test(bg) ? 'ink2' : /--ink\b|--ink\)/.test(bg) ? 'ink'
    : /--tint/.test(bg) ? 'tint' : /--acc\b|--acc\)|#10d9a3/i.test(bg) ? 'accent'
    : /#fff|white/i.test(bg) ? 'white' : bg || 'none';
  for (const f of files) {
    const src = read(f);
    const rows = [];
    const re = /<section([^>]*)>/g;
    let m;
    while ((m = re.exec(src))) {
      const st = parseStyle((m[1].match(/style="([^"]*)"/) || [])[1]);
      rows.push({ line: lineAt(src, m.index), tone: TONE(st.background || st['background-color'] || '') });
    }
    console.log(`${f.padEnd(56)} ${rows.length} sections  ${rows.map((r) => r.tone).join(' → ')}`);
  }
}

if (cmd === 'hooks') {
  console.log('# multi-column grids without a data-r fold hook (§08: "a multi-column grid without one is a bug")\n');
  let bad = 0, total = 0;
  for (const f of files) {
    const src = read(f);
    const re = /<(\w+)([^>]*grid-template-columns:\s*(?:repeat\(\s*([2-9])|[^;"]*fr[^;"]*fr)[^"]*)"/g;
    let m;
    while ((m = re.exec(src))) {
      total++;
      if (!/data-r=|data-g6/.test(m[2])) {
        bad++;
        console.log(`  ${f}:${lineAt(src, m.index)}  ${(m[2].match(/grid-template-columns:[^;"]*/) || [''])[0]}`);
      }
    }
  }
  console.log(`\n${bad} unhooked of ${total} multi-column grids`);
}

if (cmd === 'cards') {
  console.log('# §05: no rounded card corners, no drop shadows. §07: gap 2px on --line.\n');
  for (const f of files) {
    const src = read(f);
    const rad = [...src.matchAll(/border-radius:\s*(var\(--rad\)|\d+px)/g)];
    const shadow = [...src.matchAll(/box-shadow:\s*(?!none)/g)];
    const lift = [...src.matchAll(/translateY\(-([0-9.]+)px\)/g)];
    const gutter = [...src.matchAll(/gap:\s*(1[0-9])px/g)];
    if (rad.length || shadow.length || lift.length || gutter.length) {
      console.log(
        `${f.padEnd(56)} radius=${rad.length} shadow=${shadow.length} ` +
        `lift=${[...new Set(lift.map((l) => l[1]))].join('/') || '0'} gutter16=${gutter.length}`
      );
    }
  }
}

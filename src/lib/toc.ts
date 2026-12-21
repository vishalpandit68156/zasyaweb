import type { InsightSection } from '@/data';

/**
 * Heading anchors and the contents list for /insights/[slug].
 *
 * ── WHY THIS IS NOT IN sanitizeHtml.ts ──────────────────────────────────────
 * Three reasons, and they compound:
 *
 *   1. `sanitizeHtml.ts` is a security boundary with a one-line contract and a
 *      documented swap path ("replace this with a vetted library"). Bolting
 *      content transformation onto it means that swap silently drops the ids.
 *   2. `sanitizeWordPressHtml()` is called at FETCH time (lib/wp.ts) and its
 *      output enters the 3.5-day data cache. Anchoring is a RENDER concern of
 *      one route.
 *   3. Returning TOC items from the sanitizer would force `Insight` to carry
 *      them, widening a type shared by 29 records and both card components.
 *
 * Everything here runs server-side at ISR/build time. There is no client-side
 * DOM parsing anywhere, and `revalidate = 302400` means the one extra regex
 * pass over a body happens once per slug per 3.5-day window.
 *
 * ── ANCHOR STABILITY ────────────────────────────────────────────────────────
 * Ids derive from heading text, so editing a heading changes its anchor. That
 * is the standard contract (GitHub, MDN) and is worth knowing rather than
 * working around with a mapping table.
 */

export interface TocItem {
  id: string;
  text: string;
}

/** Long slugs make ugly shareable anchors; 60 is generous for an h2. */
const MAX_ID = 60;

export function slugifyHeading(text: string): string {
  const slug = text
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '') // é → e, not e-
    .toLowerCase()
    .replace(/['’´`]/g, '') // don't → dont, never don-t
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, MAX_ID)
    .replace(/-+$/, '');
  return slug || 'section';
}

/** `-2`, `-3` … on the second and later heading that slugifies the same. */
function uniquifier(taken: Set<string>) {
  return (base: string): string => {
    if (!taken.has(base)) {
      taken.add(base);
      return base;
    }
    let n = 2;
    while (taken.has(`${base}-${n}`)) n += 1;
    const id = `${base}-${n}`;
    taken.add(id);
    return id;
  };
}

/**
 * Local `InsightSection[]`.
 *
 * Ids land on BOTH h2 and h3 so any heading is deep-linkable; only h2 enters
 * the contents list, which is the outline the article was written to.
 *
 * `idByIndex` is keyed by the block's index in `body` rather than handed back
 * as a counter the renderer has to keep in step — a counter in a `.map()`
 * callback survives one refactor and not two.
 */
export function tocFromSections(body: InsightSection[]): {
  items: TocItem[];
  idByIndex: Record<number, string>;
} {
  const uniq = uniquifier(new Set<string>());
  const items: TocItem[] = [];
  const idByIndex: Record<number, string> = {};

  body.forEach((block, i) => {
    if (block.type !== 'h2' && block.type !== 'h3') return;
    const text = String(block.content ?? '').trim();
    if (!text) return;
    const id = uniq(slugifyHeading(text));
    idByIndex[i] = id;
    if (block.type === 'h2') items.push({ id, text });
  });

  return { items, idByIndex };
}

const HEADING = /<(h2|h3)\b([^>]*)>([\s\S]*?)<\/\1\s*>/gi;
const ANY_ID = /\bid\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/gi;
const ID_ATTR = /\bid\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/i;
const TAG = /<[^>]*>/g;
const ENTITY: Record<string, string> = {
  '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&apos;': "'",
  '&#039;': "'", '&#39;': "'", '&nbsp;': ' ', '&hellip;': '…',
  '&mdash;': '—', '&ndash;': '–', '&rsquo;': '’', '&lsquo;': '‘',
};

function headingText(inner: string): string {
  return inner
    .replace(TAG, '') // <span>, <strong>, <a> around the words
    .replace(/&[a-z]+;|&#\d+;/gi, (e) => ENTITY[e.toLowerCase()] ?? ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Raw WordPress HTML. Returns the SAME html with ids injected on the headings
 * that lack them, plus the contents list.
 *
 * ⚠️ RUN THIS AFTER sanitizeWordPressHtml(), NEVER INSTEAD OF IT. It adds
 * markup the sanitizer will not see, and that is only safe because the one
 * thing it adds is an `id` whose value slugifyHeading() guarantees is
 * [a-z0-9-] and therefore cannot break out of the attribute. A heading that
 * already carries an id is returned BYTE-IDENTICAL, so an editor-authored
 * value is never re-emitted through a template.
 *
 * Regex, in the spirit of sanitizeHtml.ts and with the same caveat: it assumes
 * first-party WordPress, not arbitrary HTML. A `<h2` inside an attribute value
 * would fool it. The sanitizer has already removed script/style/iframe, which
 * is where that would actually matter.
 */
export function tocFromHtml(html: string): { html: string; items: TocItem[] } {
  if (!html) return { html: '', items: [] };

  // Pass 1 — reserve every id the document already carries, so a generated
  // slug can never collide with one an editor wrote by hand somewhere else.
  const taken = new Set<string>();
  for (const m of html.matchAll(ANY_ID)) {
    const existing = (m[1] ?? m[2] ?? m[3] ?? '').trim();
    if (existing) taken.add(existing);
  }
  const uniq = uniquifier(taken);

  const items: TocItem[] = [];
  const out = html.replace(HEADING, (whole, tag: string, attrs: string, inner: string) => {
    const text = headingText(inner);
    // An empty or image-only heading is not a section. Leave the markup alone
    // and keep it out of the contents rather than listing a blank row.
    if (!text) return whole;

    const found = ID_ATTR.exec(attrs);
    const id = found ? (found[1] ?? found[2] ?? found[3]) : uniq(slugifyHeading(text));
    if (tag.toLowerCase() === 'h2') items.push({ id, text });
    return found ? whole : `<${tag}${attrs} id="${id}">${inner}</${tag}>`;
  });

  return { html: out, items };
}

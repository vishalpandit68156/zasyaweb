/**
 * Fixes applied to WordPress posts at render time (T-29175).
 *
 * The posts live in the CMS, which is not in this repo, so copy corrections that
 * cannot wait for an editor are made here, once, where both the page and the
 * list read them.
 *
 *  - `applyWpFixes` turns UK spellings into US ones in text only (never inside a
 *    tag, attribute or URL) and drops two unsourced figures from one post.
 *  - `WP_DESC_OVERRIDES` gives three posts an authored meta description, because
 *    the template otherwise cuts the post's first ~157 characters mid-sentence.
 *
 * "cancellation" and "cancelled" are valid US spellings and are left alone.
 */

// A plain word table is clearer than regex tricks; each entry keeps its case.
const WORDS: Record<string, string> = {
  behaviour: 'behavior', behaviours: 'behaviors', behavioural: 'behavioral',
  catalogue: 'catalog', catalogues: 'catalogs',
  colour: 'color', colours: 'colors', coloured: 'colored',
  fulfilment: 'fulfillment',
  generalise: 'generalize', generalised: 'generalized', generalises: 'generalizes',
  honoured: 'honored', honour: 'honor',
  judgement: 'judgment', judgements: 'judgments',
  labelled: 'labeled',
  licence: 'license', licences: 'licenses',
  materialise: 'materialize', materialised: 'materialized',
  neighbour: 'neighbor', neighbours: 'neighbors',
  programme: 'program', programmes: 'programs',
  specialised: 'specialized',
  stabilised: 'stabilized',
  summarises: 'summarizes', summarise: 'summarize', summarised: 'summarized',
  organise: 'organize', organised: 'organized', organises: 'organizes', organising: 'organizing',
  organisation: 'organization', organisations: 'organizations',
};
const WORD_RE = new RegExp(`\\b(${Object.keys(WORDS).join('|')})\\b`, 'gi');

function toUs(text: string): string {
  return text
    .replace(/\bper cent\b/gi, (m) => (m[0] === 'P' ? 'Percent' : 'percent'))
    .replace(WORD_RE, (m) => {
      const out = WORDS[m.toLowerCase()];
      if (m === m.toUpperCase() && m.length > 1) return out.toUpperCase();
      return m[0] === m[0].toUpperCase() ? out[0].toUpperCase() + out.slice(1) : out;
    });
}

/** Exact sentence removals, per slug. The sentence must be present or nothing changes. */
const REMOVALS: Record<string, string[]> = {
  'how-to-create-an-app-video-creating-app': [
    ' In recent years, this booming new market in India has created almost 20,000 jobs.',
    ' Apple has announced that it has provided developers around $ 20 billion worldwide.',
  ],
};

export function applyWpFixes(slug: string, html: string): string {
  let out = html;
  for (const s of REMOVALS[slug] ?? []) out = out.split(s).join('');
  // Split into tags and text; only text is rewritten.
  return out
    .split(/(<[^>]*>)/)
    .map((part) => (part.startsWith('<') ? part : toUs(part)))
    .join('');
}

/** Authored meta descriptions for the three posts the template used to cut mid-sentence. */
export const WP_DESC_OVERRIDES: Record<string, string> = {
  '9-practical-tools-to-speed-up-and-simplify-web-development':
    'Practical tools help developers automate repetitive tasks and streamline web development. Here are nine worth adding to your workflow.',
  'a-step-by-step-guide-to-implementing-schema-markup':
    'Schema markup tells search engines what a page is about. This step-by-step guide shows how to add it to your site.',
  'how-to-create-an-app-video-creating-app':
    'Millions of apps compete in the stores, and building one has become a real business. A practical guide to creating and promoting an app.',
};

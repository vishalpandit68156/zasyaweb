import type { ReactNode } from 'react';

/**
 * Wrap one phrase inside a heading in an `<em>`, so the global `.v3-h1 em` rule
 * in `v3.css` paints it mint italic.
 *
 * ⚠️ THIS IS THE PHRASE-LEVEL DEVICE, NOT THE ROW-LEVEL ONE. `PageHero`'s
 * `accentFromLine` tints a whole ROW and is what fourteen index heroes use;
 * this tints a phrase inside one. `v3.css` states the rule next to
 * `.v3-h1-accent`: a heading uses one or the other, because a tinted row has
 * nothing left to emphasise. Never hand a heading both.
 *
 * ⚠️ A PHRASE THAT STOPS MATCHING COSTS THE ACCENT, NEVER THE HEADING. There is
 * no name to check `accent` against — it is matched into `text` by `indexOf` —
 * so an edit to either string can silently un-accent the heading. That is the
 * deliberate trade: a degraded heading rather than a thrown render or a
 * `undefined` on the page. It is the same contract as `HeroTitle()` on
 * `/email-marketing-agency`, which this generalizes for records that carry the phrase
 * in a data file.
 *
 * The match is on the FIRST occurrence. A phrase that appears twice in one
 * heading accents the first, which is the only sensible default and also a
 * reason to pick a phrase that occurs once.
 */
export function accentPhrase(text: string, accent?: string): ReactNode {
  if (!accent) return text;

  const at = text.indexOf(accent);
  if (at === -1) return text;

  return (
    <>
      {text.slice(0, at)}
      <em>{accent}</em>
      {text.slice(at + accent.length)}
    </>
  );
}

import { TESTIMONIALS } from '@/data';
import QuoteSnippet from '@/components/QuoteSnippet';
import { Section, SectionHeader } from './Layout';

/**
 * The client-feedback band. Drawn on all three `industry-*` boards and on the
 * lifecycle-email board, and built on none of them until 2026-09-07.
 *
 * ⚠️ WHY IT WAS MISSED. Every industry board carries it as
 * `<dc-import name="ProofQuotes">`, not as a `<section data-screen-label>` — so
 * a conformance check that counts labeled sections does not see it. That is
 * the same blind spot that hid the proof strip under the hero. Diff the
 * `dc-import` names too.
 *
 * ⚠️ QUOTES COME FROM `TESTIMONIALS` BY ID, NEVER FROM THE ARTBOARD.
 * `ProofQuotes.dc.html` paraphrases two of the five it draws:
 *
 *   · platform   — board: "clean, well-documented. Would recommend A/B."
 *                  T009:  "clean, logical code. Would recommend 5/5."
 *   · automation — board drops "a proactive" from T002.
 *
 * A paraphrased testimonial is a fabricated one, which is the specific thing
 * `wedges.ts` and `00-claims-register.md` forbid. The board's own header claims
 * "nothing paraphrased", which is not true of the board. Render what is stored.
 *
 * An id that does not resolve is dropped; an empty list renders nothing.
 */
export function ProofQuotes({
  ids,
  tone = 'dark',
  eyebrow = 'Client feedback',
  title = 'What clients said afterwards.',
}: {
  ids: string[];
  tone?: 'dark' | 'tint';
  eyebrow?: string;
  title?: string;
}) {
  const quotes = ids
    .map((id) => TESTIMONIALS.find((t) => t.id === id))
    .filter((t): t is (typeof TESTIMONIALS)[number] => Boolean(t?.quote));

  if (quotes.length === 0) return null;

  const dark = tone === 'dark';

  return (
    <Section tone={tone}>
      <SectionHeader
        eyebrow={eyebrow}
        dot={dark}
        title={title}
        /* The board's first sentence — "every quote here is from a completed
           engagement" — is dropped. `02-proof-inventory.md` records that 26 of
           the 30 are attributed only to the string "Upwork client feedback", so
           nobody can source it per quote. The second sentence is true and is
           the honest framing, so it stays. */
        lede="Reviews left on the platforms the work was contracted through. Where a client asked to stay unnamed, we say so rather than inventing a name."
        tone={dark ? 'dark' : 'light'}
        titleMaxCh={24}
        ledeMaxCh={64}
      />
      <div className="v3-proofquotes">
        {quotes.map((t) => (
          <QuoteSnippet key={t.id} quote={t.quote} source={t.source} label={t.label} />
        ))}
      </div>
    </Section>
  );
}

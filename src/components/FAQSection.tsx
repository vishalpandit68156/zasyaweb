import type { FAQ } from '@/data';
import { Section, SectionHeader } from '@/components/v3';

/**
 * FAQs on the detail routes.
 *
 * Rewritten from a client-side accordion to native <details>, which is what
 * V3 uses and what /about already used.
 *
 * The old version kept every answer in the DOM and toggled the `hidden`
 * attribute — the comment claimed this was for crawlability, but `hidden`
 * resolves to display:none, which is precisely the pattern search engines
 * treat as hidden text. Native <details> is genuinely expandable content, it
 * opens on the browser's own find-in-page, it carries the right semantics for
 * assistive tech for free, and it needs no JavaScript at all — so this is now
 * a server component.
 *
 * V4 draws these as flush rows on a hairline rather than as cards — one 1px
 * rule per item, no side padding. The `+` is an <i> because that is the hook
 * the chassis rotates to a `×` on open.
 *
 * Callers pass `faqs` straight from a Solution / Service / Product record.
 * Several of those records are also emitted as FAQPage structured data by the
 * route, so the text here and the schema come from one source.
 */
interface FAQSectionProps {
  faqs: FAQ[];
  eyebrow?: string;
  dark?: boolean;
  /**
   * Which light ground the band sits on.
   *
   * The section metre is a property of the page, not of the block — §07 is
   * "sections alternate between the light pair", so a block that fixes its own
   * ground breaks the alternation wherever the page needs the other one. This
   * defaulted to `tint` and had no way to say otherwise, which is why the
   * industry template ran `tint → tint` into its FAQ. Default is unchanged, so
   * every existing caller renders exactly as before; `dark` still wins.
   */
  tone?: 'light' | 'tint';
  /**
   * The heading. Defaults to the string every detail route draws, so existing
   * callers are unchanged.
   *
   * A wedge overrides it: those pages answer objections rather than questions,
   * and their artboards draw "The objections we hear first." Same block, a
   * different job — and the heading is the part that says which.
   */
  title?: string;
  /**
   * `svg` draws the open/close mark as a stroked icon instead of a `+` glyph
   * (T-29461). The glyph sits on the mono baseline and reads as a stray "_+_"
   * beside a two-line question; the SVG is centred on the row's first line.
   */
  marker?: 'glyph' | 'svg';
}

export default function FAQSection({
  faqs,
  eyebrow = 'Common questions',
  dark = false,
  tone = 'tint',
  title = 'Questions we hear every time.',
  marker = 'glyph',
}: FAQSectionProps) {
  if (!faqs || faqs.length === 0) return null;

  return (
    <Section tone={dark ? 'dark' : tone}>
      <SectionHeader
        eyebrow={eyebrow}
        title={title}
        tone={dark ? 'dark' : 'light'}
        titleMaxCh={22}
      />
      <div className="v3-faq">
        {faqs.map((faq) => (
          <details key={faq.q} data-faq>
            <summary>
              {faq.q}
              <i aria-hidden="true">
                {marker === 'svg' ? (
                  <svg width="18" height="18" viewBox="0 0 18 18" focusable="false">
                    <path d="M9 2v14M2 9h14" stroke="currentColor" strokeWidth="2" fill="none" />
                  </svg>
                ) : (
                  '+'
                )}
              </i>
            </summary>
            <div>{faq.a}</div>
          </details>
        ))}
      </div>
    </Section>
  );
}

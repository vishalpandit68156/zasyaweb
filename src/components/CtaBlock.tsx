import Link from 'next/link';
import { BOOKING_LABEL, BOOKING_URL } from '@/lib/booking';

/**
 * The closing CTA on every detail route. V3's footer band, as a component.
 *
 * Its defaults used to say "Book a triage call" and "Free triage call · No
 * commitment · Practical next step", while the rest of the site — nav, footer,
 * every hero, ValueCallButton — says "Book a value call". Two names for the
 * same 30 minutes. Aligned to the one the rest of the site uses.
 *
 * ── The heading is the footer's, and that is deliberate (2026-08-20) ────────
 *
 * This component's default heading used to read "where value is hiding in your
 * **stack**" while `Footer.tsx`'s band read "where value is leaking in your
 * **ecosystem**". Two sentences for one offer, and a visitor moving from an
 * index page to a detail page read both — the footer band on `/solutions`, then
 * this one on `/solutions/workflow-automation`.
 *
 * Resolved to the ecosystem wording, which is the positioning. `Footer.tsx`
 * records the same resolution being made once before, between two conflicting
 * defaults inside its own props. Keep the two in step: they are the same offer
 * and there is only ever one name for a thing.
 *
 * ── The primary now books, rather than pointing at a form (2026-09-09) ──────
 *
 * The default `primaryUrl` was `/contact` — "Book a value call" landing on a
 * page whose own "prefer a call?" button scrolled you to a text form. It is
 * `BOOKING_URL` now, and `BookingProvider` turns the click into an overlay.
 * `CtaLink` needed no change: it already renders a non-`/` href as a plain
 * `<a>`, which is exactly what the delegated handler looks for.
 *
 * A caller that passes its own `primaryUrl` still wins — the nine solutions
 * records and the case studies deliberately keep asking for a written brief.
 */
interface CtaBlockProps {
  heading?: React.ReactNode;
  body?: React.ReactNode;
  primaryLabel?: string;
  primaryUrl?: string;
  secondaryLabel?: string;
  secondaryUrl?: string;
  trustText?: string;
  /** 'value' draws the homepage close: mint panel with the Value-call card. */
  variant?: 'band' | 'value';
}

/** mailto: and external URLs cannot go through next/link. */
function CtaLink({ href, variant, children }: { href: string; variant: string; children: React.ReactNode }) {
  const props = { 'data-btn': variant } as const;
  if (href.startsWith('/')) {
    return <Link href={href} {...props}>{children}</Link>;
  }
  return <a href={href} {...props}>{children}</a>;
}

export default function CtaBlock({
  heading,
  body,
  primaryLabel,
  primaryUrl,
  secondaryLabel,
  secondaryUrl,
  trustText,
  variant = 'band',
}: CtaBlockProps = {}) {
  if (variant === 'value') {
    return (
      <section className="v3-valuecta">
        <div className="v3-shell">
          <div className="v3-valuecta-panel">
            <div className="v3-valuecta-copy">
              <p className="v3-valuecta-eyebrow">Start a conversation</p>
              <h2 className="v3-valuecta-title">
                {heading ?? <>Let&apos;s find where value is leaking in your systems.</>}
              </h2>
              <p className="v3-valuecta-body">
                {body ??
                  "Bring us the workflow, the channel, or the half-built thing that's stuck. In 30 minutes we'll tell you plainly which parts should connect, where intelligence pays back — and what it takes to ship."}
              </p>
            </div>
            <div className="v3-valuecta-card">
              <p className="v3-valuecta-head">
                <span>VALUE CALL</span>
                <span className="v3-valuecta-open">● open</span>
              </p>
              <p className="v3-valuecta-row"><span>Length</span>30 min</p>
              <p className="v3-valuecta-row"><span>Cost</span>Free</p>
              <p className="v3-valuecta-row"><span>Commitment</span>None</p>
              <CtaLink href={primaryUrl ?? BOOKING_URL} variant="pri">
                {primaryLabel ?? BOOKING_LABEL} <em>→</em>
              </CtaLink>
              <CtaLink href={secondaryUrl ?? '/ecosystem'} variant="out">
                {secondaryLabel ?? 'Explore the ecosystem'}
              </CtaLink>
            </div>
          </div>
        </div>
      </section>
    );
  }
  return (
    <section className="v3-ctaband">
      <div className="v3-shell v3-ctaband-inner">
        <div>
          <p className="v3-ctaband-eyebrow">Start a conversation</p>
          <h2 className="v3-ctaband-title">
            {heading ?? <>Let&apos;s find where value is leaking in your systems.</>}
          </h2>
          <p className="v3-ctaband-body">
            {body ??
              "Bring us the workflow, the channel, or the half-built thing that's stuck. In 30 minutes we'll tell you plainly which parts should connect, where intelligence pays back — and what it takes to ship."}
          </p>
        </div>
        <div className="v3-ctaband-actions">
          <CtaLink href={primaryUrl ?? BOOKING_URL} variant="pri">
            {primaryLabel ?? BOOKING_LABEL} <em>→</em>
          </CtaLink>
          <CtaLink href={secondaryUrl ?? '/case-studies'} variant="out">
            {secondaryLabel ?? 'See customer stories'}
          </CtaLink>
          <span className="v3-ctaband-trust">
            {trustText ?? '30 min · free · no commitment'}
          </span>
        </div>
      </div>
    </section>
  );
}

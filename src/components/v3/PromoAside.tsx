'use client';

import { useEffect, useState } from 'react';
import { Button } from './Primitives';

/**
 * The scroll-triggered promo card. Drawn on thirteen boards — all three
 * `industry-*`, all nine `solution-*`, and `lp-lifecycle-email`; built
 * 2026-09-07, the nine solutions wired 2026-09-09.
 *
 * ⚠️ IT IS NOT A MODAL, and must never become one. No overlay, no focus trap,
 * no `role="dialog"`, no scroll lock. It is a card that slides into a corner
 * and can be ignored — a page a stranger was sent from a cold email is the
 * worst possible place to block reading until someone dismisses something.
 * `role="complementary"` says exactly what it is to assistive tech.
 *
 * Behavior, from the artboards' own script:
 *   · appears once `scrollY > innerHeight * 1.6`, then unbinds the listener —
 *     a reader who has gone that far is reading, not bouncing
 *   · `×` dismisses and writes the timestamp, suppressing it for 7 days
 *
 * ⚠️ EVERY `localStorage` ACCESS IS WRAPPED. A private window throws on read,
 * and the artboard's script bails silently rather than taking the page down
 * with it. Same here: a storage failure means the card simply never shows.
 *
 * WHAT THE ARTBOARD DOES NOT HANDLE AND WE DO: an accessible name on the close
 * button, a 44px tap target on it, and `prefers-reduced-motion` on the slide.
 */
const WEEK_MS = 7 * 864e5;

export default function PromoAside({
  eyebrow,
  title,
  body,
  ctaLabel,
  ctaHref,
  storageKey,
}: {
  eyebrow: string;
  title: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
  /** Per-page, so dismissing one card does not silence the others. */
  storageKey: string;
}) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    try {
      const seenAt = Number(localStorage.getItem(storageKey));
      if (seenAt && Date.now() - seenAt < WEEK_MS) return;
    } catch {
      // Storage unavailable (private window, blocked cookies). Stay hidden
      // rather than showing a card we could never suppress again.
      return;
    }

    // On a phone the card is a full-width strip at the bottom of the screen, so
    // it follows the scroll position both ways: scrolling back up to the hero
    // takes it away instead of leaving it over the hero artwork (T-29156).
    // Elsewhere it appears once and stays, as before.
    const small = window.matchMedia('(max-width: 720px)').matches;
    const onScroll = () => {
      const past = window.scrollY > window.innerHeight * 1.6;
      if (small) {
        setShown(past);
      } else if (past) {
        setShown(true);
        window.removeEventListener('scroll', onScroll);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [storageKey]);

  if (!shown) return null;

  const dismiss = () => {
    setShown(false);
    try {
      localStorage.setItem(storageKey, String(Date.now()));
    } catch {
      // Nothing to do — it will reappear next visit, which is the harmless
      // failure. Never let this throw into the render path.
    }
  };

  return (
    <aside className="v3-promo" role="complementary" aria-label={eyebrow}>
      <div className="v3-promo-head">
        <span className="v3-promo-eyebrow">
          <span className="zd" aria-hidden="true" />
          {eyebrow}
        </span>
        <button type="button" className="v3-promo-close" onClick={dismiss} aria-label="Dismiss this message">
          <span aria-hidden="true">×</span>
        </button>
      </div>
      <p className="v3-promo-title">{title}</p>
      <p className="v3-promo-body">{body}</p>
      {/* The system button, not a bespoke link. The boards draw this as
          [data-btn="pri"] and the arrow has to be the `<em>` Button renders —
          `[data-btn]:hover em` is what slides it. */}
      <Button href={ctaHref} variant="pri" onClick={dismiss}>
        {ctaLabel}
      </Button>
    </aside>
  );
}

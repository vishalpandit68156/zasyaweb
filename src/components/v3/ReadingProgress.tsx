'use client';

import { useEffect, useRef } from 'react';

/**
 * The sticky nav's height. Same constant as `.v3-est-sticky`'s `top` and
 * `.v3-artprogress`'s. If `.v3-nav-inner` changes, all three change.
 */
const NAV_H = 72;

/**
 * The article reading indicator.
 *
 * ── IT MEASURES THE PROSE COLUMN, NOT THE PAGE ──────────────────────────────
 * The cover, "Apply this thinking", "More from Insights" and the CTA band are
 * not the article. A window-scroll ratio would report ~60% read at the last
 * paragraph, which is the one number this element exists to get right. The
 * target is the prose rather than `.v3-artbody` so that 100% lands on the last
 * paragraph and not on the byline block beneath it.
 *
 * ── NO REACT STATE, ON PURPOSE ──────────────────────────────────────────────
 * The value is written straight onto the node as a custom property from inside
 * the rAF callback. `useState` here would re-render a component tree once per
 * animation frame for the whole length of an article.
 *
 * ── aria-hidden, ON PURPOSE ─────────────────────────────────────────────────
 * `role="progressbar"` would need `aria-valuenow` every frame — i.e. the
 * re-render above — to announce something assistive technology already reports
 * as scroll position. It is decorative.
 *
 * ── prefers-reduced-motion ──────────────────────────────────────────────────
 * Nothing is needed here. The bar's only motion is a 0.08s transform
 * transition, and globals.css's reduced-motion block already pins
 * `transition-duration` to 0.01ms on `*`, `*::before` and `*::after`. The bar
 * still tracks the scroll; it just stops easing. Do not add a keyframe
 * animation, a pulse or a glow — those would need their own opt-out.
 */
export default function ReadingProgress({ targetId }: { targetId: string }) {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    const target = document.getElementById(targetId);
    if (!bar || !target) return;

    let frame = 0;

    const measure = () => {
      frame = 0;
      const rect = target.getBoundingClientRect();
      const top = rect.top + window.scrollY;

      // Opens when the column's first line clears the nav; closes when its
      // last line reaches the bottom of the viewport.
      const start = top - NAV_H;
      const end = top + rect.height - window.innerHeight;
      const span = end - start;
      const raw =
        span > 0 ? (window.scrollY - start) / span : window.scrollY >= start ? 1 : 0;

      bar.style.setProperty('--v3-read', String(raw < 0 ? 0 : raw > 1 ? 1 : raw));
      // Off while the column is entirely below the fold or entirely above it,
      // so the bar is not sitting at 100% over the CTA band.
      bar.dataset.on = rect.top < window.innerHeight && rect.bottom > NAV_H ? '1' : '0';
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    // Late-decoding inline figures and the font swap both change the column's
    // height after first paint; without this the bar reaches 100% early and
    // then stops moving.
    const ro = new ResizeObserver(schedule);
    ro.observe(target);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      ro.disconnect();
    };
  }, [targetId]);

  return <div ref={barRef} className="v3-artprogress" data-on="0" aria-hidden="true" />;
}

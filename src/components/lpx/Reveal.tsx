'use client';

import { useEffect } from 'react';

/**
 * Scroll-reveal for the /email-marketing-agency redesign (T-lpx).
 *
 * Content is visible by default. Only once this runs do the targets pick up
 * `lpx-rv` (hidden, shifted); the observer then adds `lpx-in` as each scrolls
 * into view. No JS, or `prefers-reduced-motion`, leaves everything showing.
 * Siblings stagger through `--d`, so a grid of cells fans in left to right.
 */
const TARGETS = [
  '.lpx .v3-sechead',
  '.lpx .v3-hcell:not([aria-hidden])',
  '.lpx .lp-proof-cell',
  '.lpx .lp-phase',
  '.lpx .lp-vs > *',
  '.lpx .lp-engine-facts li',
  '.lpx .lp-send-rows li',
  '.lpx .lp-retention-say',
  '.lpx .lp-herovideo',
  '.lpx .v3-cq-card',
  '.lpx .lpx-fig',
].join(',');

export default function Reveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>(TARGETS));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('lpx-in');
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    els.forEach((el) => {
      const sibs = el.parentElement ? Array.from(el.parentElement.children) : [];
      el.style.setProperty('--d', `${Math.min(sibs.indexOf(el), 6) * 70}ms`);
      el.classList.add('lpx-rv');
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return null;
}

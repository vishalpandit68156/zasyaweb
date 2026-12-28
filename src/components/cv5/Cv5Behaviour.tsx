'use client';

import { useEffect } from 'react';

/**
 * The canvas drives its "Build / Connect / Automate / Grow" accordion with the
 * design tool's own runtime; the export is static, so this re-creates the one
 * interaction. State is `data-open` on each row and the panel's grid rows
 * (0fr/1fr, as the runtime wrote them); the rest is cv5.css.
 */
export default function Cv5Behaviour() {
  useEffect(() => {
    const root = document.querySelector('.cv5');
    if (!root) return;
    const btn = Array.from(root.querySelectorAll<HTMLButtonElement>('.cv5-acc-btn'));
    if (!btn.length) return;
    const stage = root.querySelector<HTMLElement>('.cv5-stage');
    const set = (open: number) => {
      stage?.setAttribute('data-step', open < 0 ? 'none' : String(open));
      btn.forEach((b, i) => {
        const on = i === open;
        const item = b.parentElement as HTMLElement;
        const panel = b.nextElementSibling as HTMLElement;
        b.setAttribute('aria-expanded', String(on));
        item.toggleAttribute('data-open', on);
        panel.style.gridTemplateRows = on ? '1fr' : '0fr';
        panel.style.opacity = on ? '1' : '0';
      });
    };
    const handlers = btn.map((b, i) => {
      const h = () => set(b.getAttribute('aria-expanded') === 'true' ? -1 : i);
      b.addEventListener('click', h);
      return h;
    });
    return () => btn.forEach((b, i) => b.removeEventListener('click', handlers[i]));
  }, []);
  return null;
}

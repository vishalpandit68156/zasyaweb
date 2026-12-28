'use client';

import { useEffect } from 'react';

/**
 * The canvas drives its "Build / Connect / Automate / Grow" accordion with the
 * design tool's own runtime. The exported markup is static, so this re-creates
 * the one interaction with the same inline values the runtime wrote:
 * grid rows 0fr/1fr, opacity, edge colour, label colour, and the highlighted
 * layer row in the "One connected system" card.
 */
export default function Cv5Behaviour() {
  useEffect(() => {
    const root = document.querySelector('.cv5');
    if (!root) return;
    const btn = Array.from(root.querySelectorAll<HTMLButtonElement>('button[aria-expanded]'));
    if (!btn.length) return;
    const items = btn.map((b) => b.parentElement as HTMLElement);
    const panels = btn.map((b) => b.nextElementSibling as HTMLElement);
    // The layer rows live in the card that sits beside the accordion.
    const section = btn[0].closest('section');
    const rows = Array.from(
      section?.querySelectorAll<HTMLElement>('div[style*="border-top"][style*="justify-content: space-between"]') ?? [],
    );
    const set = (open: number) => {
      btn.forEach((b, i) => {
        const on = i === open;
        b.setAttribute('aria-expanded', String(on));
        b.style.color = on ? '#06201a' : 'rgba(11,42,34,.66)';
        items[i].style.borderLeftColor = on ? '#10d9a3' : 'rgba(6,32,26,.1)';
        panels[i].style.gridTemplateRows = on ? '1fr' : '0fr';
        panels[i].style.opacity = on ? '1' : '0';
      });
      rows.forEach((r, i) => {
        r.style.background = i === open ? 'rgba(16,217,163,.12)' : 'transparent';
      });
    };
    const handlers = btn.map((b, i) => {
      const h = () => set(btn[i].getAttribute('aria-expanded') === 'true' ? -1 : i);
      b.addEventListener('click', h);
      return h;
    });
    return () => btn.forEach((b, i) => b.removeEventListener('click', handlers[i]));
  }, []);
  return null;
}

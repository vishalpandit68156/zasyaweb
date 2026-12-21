'use client';
import { useEffect, useLayoutEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

export default function RevealWrapper({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // Fires synchronously before the browser paints — ensures elements already
  // in the viewport on navigation are never invisible for even one frame.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.querySelectorAll<HTMLElement>('.reveal').forEach((r) => {
      if (r.getBoundingClientRect().top < window.innerHeight + 50) {
        r.classList.add('in');
      }
    });
  }, [pathname]);

  // IO handles elements that scroll into view after the initial render.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('in');
        });
      },
      { threshold: 0.08 }
    );
    el.querySelectorAll<HTMLElement>('.reveal:not(.in)').forEach((r) => io.observe(r));
    return () => io.disconnect();
  }, [pathname]);

  return <div ref={ref}>{children}</div>;
}

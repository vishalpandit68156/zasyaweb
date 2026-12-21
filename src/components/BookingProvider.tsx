'use client';

import Script from 'next/script';
import { useEffect } from 'react';
import { BOOKING_ORIGIN, BOOKING_SCRIPT_SRC } from '@/lib/booking';
import { browserLeadSource } from '@/lib/leadSource';
import { track, withSource } from '@/lib/analytics';

/**
 * Turns every booking link on the site into an overlay, from one place.
 *
 * Mounted once in `layout.tsx`. Loads the DeskChime script and installs a single
 * delegated click listener; no CTA anywhere needs to know it exists.
 *
 * ── Why delegation rather than a handler per CTA ─────────────────────────────
 *
 * The ~40 "Book a value call" CTAs are rendered by `Button` and by `CtaBlock`'s
 * local `CtaLink`, from about twenty files that are almost all server
 * components. Neither primitive spreads arbitrary props, so there is no
 * `data-*` hook to hang behavior on, and an `onClick` would need a
 * `'use client'` boundary on every page that renders one.
 *
 * One listener on `document` needs none of that. Both primitives already render
 * an external `https://` href as a plain `<a>`, so the CTAs became booking links
 * by changing a URL — not by changing a component.
 *
 * ── Why not the vendor's own `data-deskchime-url` ────────────────────────────
 *
 * The script binds that attribute from `scan()`, which runs on DOMContentLoaded
 * and then from a `MutationObserver` that disconnects itself after 30s of idle.
 * On a static page that is fine. Here it means a reader who browses for a minute
 * before clicking a CTA gets nothing. Delegation has no such timing dependency.
 *
 * ── The one rule ────────────────────────────────────────────────────────────
 *
 * A dead button is the only outcome this must never produce. `initPopupWidget`
 * returns null if the script has not loaded yet, if a popup is already open, or
 * if the URL fails the vendor's origin check — and on null we do NOT call
 * `preventDefault`, so the click falls through to the anchor and the reader
 * still reaches a real booking page. Script blocked, JS off, CSP in the way:
 * every failure lands on plain navigation.
 */
export default function BookingProvider() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      /* Leave every click a reader meant as navigation alone: modified clicks
         and middle-clicks open a new tab, and that is what they should keep
         doing. `button !== 0` also filters the auxiliary-button case. */
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const target = event.target as Element | null;
      const link = target?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!link) return;

      /* `href` (the IDL attribute) is always absolute, so this compares like
         with like regardless of how the link was authored. */
      const url = link.href;
      if (!url.startsWith(BOOKING_ORIGIN)) return;

      if (window.DeskChime?.initPopupWidget({ url })) event.preventDefault();
    }

    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  /* The only conversions on the site that are observable client-side, and the
     only place they are pushed — `DeskChimeInline` deliberately does not, or
     `/email-marketing-agency` would report every booking twice.

     They go to GA4 as custom events. The optional chain is the whole guard: the
     `ga4-init` snippet in `layout.tsx` is what defines `gtag`, and it renders
     only when `NEXT_PUBLIC_GA_ID` is set — so on staging and locally these are
     silent no-ops rather than a queue nothing drains.

     `page_height` and `stage_changed` are deliberately not forwarded — the
     first fires on every scroll inside the iframe, the second on every click. */
  useEffect(() => {
    function push(name: string, keys: string[]) {
      return (event: Event) => {
        const detail = ((event as CustomEvent).detail ?? {}) as Record<string, unknown>;
        const params: Record<string, unknown> = {};
        for (const key of keys) params[key] = detail[key];
        track(name, withSource(params, browserLeadSource()));
      };
    }
    const onSelected = push('deskchime_date_selected', ['start_at_utc', 'timezone']);
    const onScheduled = push('deskchime_event_scheduled', ['booking_id', 'start_at_utc', 'link_slug']);
    window.addEventListener('deskchime:date_and_time_selected', onSelected);
    window.addEventListener('deskchime:event_scheduled', onScheduled);
    return () => {
      window.removeEventListener('deskchime:date_and_time_selected', onSelected);
      window.removeEventListener('deskchime:event_scheduled', onScheduled);
    };
  }, []);

  return <Script src={BOOKING_SCRIPT_SRC} strategy="afterInteractive" />;
}

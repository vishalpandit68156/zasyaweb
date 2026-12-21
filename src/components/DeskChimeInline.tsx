'use client';

import Script from 'next/script';
import { useEffect, useRef, useState } from 'react';
import { BOOKING_SCRIPT_SRC } from '@/lib/booking';

/**
 * The DeskChime booking calendar, embedded inline.
 *
 * ── Why this does not just paste the vendor snippet ─────────────────────────
 *
 * DeskChime ships a declarative embed: a `.deskchime-inline-widget[data-url]`
 * div plus `<script src=".../widget.js" async>`. The script boots on
 * `DOMContentLoaded`, calls its own `scan()`, and then watches `document.body`
 * with a `MutationObserver` so late-arriving markup still gets picked up.
 *
 * That observer **disconnects itself after 30 seconds of no hits**. On a static
 * page that is fine. Here it is not: this is an App Router route, and a reader
 * who lands on `/` and clicks through to `/email-marketing-agency` a minute later
 * mounts this element into a document whose observer is long gone. The calendar
 * would simply never appear, and only for the visitors who browsed first — the
 * warm ones. So we call `initInlineWidget` ourselves and depend on no timing at
 * all.
 *
 * For the same reason the wrapper is `.lp-book`, not `.deskchime-inline-widget`:
 * the vendor class is what `scan()` matches, and we do not want two code paths
 * racing to claim the same element. `data-url` stays for debuggability.
 *
 * ── The inline styles are deliberately dropped ──────────────────────────────
 *
 * The vendor snippet carries `style="min-width:360px;min-height:700px"`. At a
 * 320px viewport our gutter leaves 280px of content, and `body` sets
 * `overflow-x: clip` (`globals.css`) — so a 360px floor is not scrolled to, it
 * is silently cut off, and the right-hand column of the calendar becomes
 * unreachable on a small phone. Width is fluid in `v3.css` instead; the
 * min-height there only reserves space for the loading phase, after which the
 * widget clears it and drives its own height from the iframe.
 *
 * ── Analytics is deliberately NOT here ──────────────────────────────────────
 *
 * `BookingProvider` is mounted globally and listens for `deskchime:*` on
 * `window`. Those events fire for the inline widget too, so a listener here as
 * well would report every booking on this page twice. One owner.
 */
export default function DeskChimeInline({ url }: { url: string }) {
  const wrapper = useRef<HTMLDivElement>(null);
  const [scriptReady, setScriptReady] = useState(false);

  useEffect(() => {
    const el = wrapper.current;
    if (!scriptReady || !el) return;
    /* `data-processed` is the widget's own claim marker — set both by its
       auto-scan and by `initInlineWidget`. Reading it rather than tracking our
       own boolean is what makes this safe in both directions: if the vendor
       scan won the race we skip, and StrictMode's second effect in dev is a
       no-op rather than a second iframe. */
    if (el.dataset.processed === 'true') return;
    window.DeskChime?.initInlineWidget({ url, parentElement: el });
  }, [scriptReady, url]);

  return (
    <>
      {/* `initInlineWidget` removes this anchor when it takes the element over,
          so it is what a reader sees only when the script never runs — blocked,
          offline, or JS off. It is not the outage path: the widget draws its own
          fallback after a 10s timeout, and the /contact line below the section
          is the backstop that survives both. */}
      <div ref={wrapper} className="lp-book" data-url={url}>
        <a href={url} target="_blank" rel="noopener noreferrer" className="lp-book-fallback">
          Book a time
        </a>
      </div>
      <Script
        src={BOOKING_SCRIPT_SRC}
        strategy="afterInteractive"
        /* `onReady`, not `onLoad`: it fires on the first load AND on every later
           mount where the script is already in the document, which is exactly
           the soft-navigation case this component exists to handle. */
        onReady={() => setScriptReady(true)}
      />
    </>
  );
}

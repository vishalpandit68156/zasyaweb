/**
 * Everything the site knows about booking a call.
 *
 * ⚠️ THIS IS THE ONE PLACE. The URL, the script and the label live here and
 * nowhere else. Changing the provider, the link or the wording is an edit to
 * this file and nothing else — every CTA on the site imports from here.
 *
 * Do not inline a `deskchime.com` URL anywhere else in `src/`. The delegated
 * click handler in `BookingProvider` matches on `BOOKING_ORIGIN`, so a hardcoded
 * link would still open the overlay today and then quietly keep pointing at the
 * old provider the day this constant changes — the worst kind of bug, because
 * nothing breaks visibly.
 *
 * ── Why one URL and not two ─────────────────────────────────────────────────
 *
 * `src/lib/links.ts` used to hold a second booking link
 * (`.../zasyasolutions/anil-sharma/discovery-call`) and said so out loud: "it is
 * not where the nav, the footer or any CtaBlock sends you — those all go to
 * /contact under the same 'Book a value call' label. Two destinations for one
 * label is a real inconsistency." Three destinations, in fact, counting the
 * contact page's own anchor back to its form.
 *
 * Resolved 2026-09-09 to the company link. One label, one destination, and the
 * routing behind it is a DeskChime dashboard concern rather than a code one.
 */

/** Where every "book a call" CTA on the site points. */
export const BOOKING_URL = 'https://deskchime.com/book/zasyasolutions/discovery-call';

/** The vendor embed script. Loaded once, by `BookingProvider`. */
export const BOOKING_SCRIPT_SRC = 'https://deskchime.com/embed/widget.js';

/**
 * What the delegated click handler matches on — every booking link starts with
 * this. Must stay a prefix of `BOOKING_URL`, and must stay in step with the
 * vendor's own validation, which refuses to frame anything that is not on the
 * script's origin under `/book/`.
 */
export const BOOKING_ORIGIN = 'https://deskchime.com/book/';

/** The site-wide name for this offer. One name for one thing. */
export const BOOKING_LABEL = 'Book a value call';

/**
 * The vendor's runtime surface, declared once.
 *
 * It lived in `DeskChimeInline` while that was the only integration. Two
 * components declaring `Window.DeskChime` is not a duplicate that TypeScript
 * tolerates — `declare global` merges across files and conflicting shapes for
 * the same property are an error — so it belongs with the constants instead.
 *
 * `gtag` is here for the same reason: nothing in the repo declares it, because
 * the `ga4-init` snippet in `layout.tsx` defines it inside a template string.
 * Narrowed to the one command this codebase sends — `config` and `consent` are
 * layout's business, and widening it here would invite a second caller.
 */
declare global {
  interface Window {
    DeskChime?: {
      /** Present once the script has run. The IIFE early-returns if it is set. */
      __v?: string;
      initInlineWidget: (options: {
        url: string;
        parentElement: Element;
        resize?: boolean;
      }) => unknown;
      initPopupWidget: (options: { url: string }) => unknown;
    };
    gtag?: (command: 'event', name: string, params?: Record<string, unknown>) => void;
  }
}

import { widgetCspSources } from './csp';

/**
 * The DialOnCloud website chat widget: the one place on this site with a small
 * built-in AI (positioning-2026-11 §4). It is a lead magnet and it ships dark.
 *
 * ── Switch ───────────────────────────────────────────────────────────────────
 * `NEXT_PUBLIC_DIALONCLOUD_WIDGET_SRC` = the https URL of the widget script.
 * Unset (the default, and what is committed) → `<DialoncloudWidget>` renders
 * nothing and no request is made. It is inlined at BUILD time, so changing it
 * needs a rebuild. Never set it in committed config.
 *
 * ── Event contract (for the DialOnCloud team, who build the widget) ──────────
 * The widget script reports to the page with `window.postMessage`, sent from the
 * page it is loaded into:
 *
 *   window.postMessage({ source: 'dialoncloud-widget', type: 'open' }, '*')
 *   window.postMessage({ source: 'dialoncloud-widget', type: 'lead', form_id: 'chat' }, '*')
 *
 *   type 'open' → GA4 event `dialoncloud_widget_open`  (visitor opened the widget)
 *   type 'lead' → GA4 event `dialoncloud_widget_lead`  (visitor left contact details;
 *                                                       send only after the server accepted)
 *
 * Optional params on either: `form_id`, `variant`, `placement`, `page_type` (flat
 * strings, numbers or booleans). Anything else, nested values, and any other
 * `type` are dropped, and email / phone / name must never be sent. Messages are
 * accepted only when `event.origin` is this page's own origin or the widget's
 * origin, so a script injected as an iframe cannot forge a conversion.
 */

export const WIDGET_SRC_ENV = 'NEXT_PUBLIC_DIALONCLOUD_WIDGET_SRC';

export const WIDGET_EVENTS = {
  open: 'dialoncloud_widget_open',
  lead: 'dialoncloud_widget_lead',
} as const;

const MESSAGE_SOURCE = 'dialoncloud-widget';
const ALLOWED_PARAMS = ['form_id', 'variant', 'placement', 'page_type'] as const;

/** Mirrors `WEDGE_PREFIX` in components/v3/ChromeGate (not imported: this file is loaded by node tests). */
const WEDGE_PREFIX = '/for/';

/** The widget script URL when the flag is set to a valid https URL, else null. */
export function widgetSrc(raw: string | undefined | null): string | null {
  const v = (raw ?? '').trim();
  if (!v) return null;
  return Object.keys(widgetCspSources(v)).length > 0 ? v : null;
}

/** Origin of the widget URL (the string the CSP gets), or null when off. */
export function widgetOrigin(raw: string | undefined | null): string | null {
  const src = widgetSrc(raw);
  return src ? new URL(src).origin : null;
}

/** On only when the flag is set AND the route is not a /for/* wedge page. */
export function widgetEnabled(raw: string | undefined | null, pathname: string | null): boolean {
  if (!widgetSrc(raw)) return false;
  return !(pathname && pathname.startsWith(WEDGE_PREFIX));
}

type Track = (event: string, params?: Record<string, unknown>) => void;

/**
 * Turns one `message` event into a `track()` call. Returns true when it was a
 * widget event that was reported, false when it was ignored.
 */
export function handleWidgetMessage(
  event: { origin: string; data: unknown },
  widgetOriginValue: string,
  track: Track,
  ownOrigin?: string,
): boolean {
  if (event.origin !== widgetOriginValue && (ownOrigin === undefined || event.origin !== ownOrigin)) return false;
  const d = event.data;
  if (!d || typeof d !== 'object') return false;
  const m = d as Record<string, unknown>;
  if (m.source !== MESSAGE_SOURCE) return false;
  const name = m.type === 'open' ? WIDGET_EVENTS.open : m.type === 'lead' ? WIDGET_EVENTS.lead : null;
  if (!name) return false;

  const params: Record<string, unknown> = {};
  for (const k of ALLOWED_PARAMS) {
    const v = m[k];
    if (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') params[k] = v;
  }
  track(name, params);
  return true;
}

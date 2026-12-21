/**
 * First-touch lead source (T-28773).
 *
 * Why this exists: GA4 showed 0 key events and "Direct" hid the outreach
 * traffic, so a booked call could not be traced to where it came from. We now
 * remember where a visitor FIRST arrived and send that with every form and
 * booking.
 *
 * Pure on purpose: storage and the visit are passed in, so the rules (first
 * touch wins, 90-day expiry, blocked storage, length caps) are unit-tested
 * under `node --test` without a browser. `browserLeadSource()` is the thin
 * wrapper the client components call.
 *
 * Values are visitor-controlled strings. They are capped at 300 characters,
 * stripped of control characters, and must be HTML-escaped wherever they are
 * rendered (the contact route does so via `sourceRowsHtml`).
 */

export const SOURCE_KEYS = [
  'landing_page',
  'referrer',
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'gclid',
  'fbclid',
  'dc_cid',
] as const;

export type SourceKey = (typeof SOURCE_KEYS)[number];
export type LeadSource = Partial<Record<SourceKey, string>>;

export const MAX_FIELD_LEN = 300;
export const TTL_MS = 90 * 24 * 60 * 60 * 1000;
export const STORAGE_KEY = 'zasya_first_touch';

export interface KeyValueStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export interface Visit {
  /** Absolute URL of the page the visitor is on. */
  url: string;
  /** `document.referrer`. */
  referrer: string;
}

const URL_PARAMS: SourceKey[] = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid', 'dc_cid'];

function clean(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;
  const v = value.replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, MAX_FIELD_LEN);
  return v || undefined;
}

/** Keep only known keys with string values, capped. Used on both ends. */
export function sanitizeSource(input: unknown): LeadSource {
  const out: LeadSource = {};
  if (!input || typeof input !== 'object') return out;
  const rec = input as Record<string, unknown>;
  for (const key of SOURCE_KEYS) {
    const v = clean(rec[key]);
    if (v) out[key] = v;
  }
  return out;
}

/** What this visit alone tells us (no storage). */
export function sourceFromVisit(visit: Visit): LeadSource {
  const raw: Record<string, unknown> = {};
  try {
    const u = new URL(visit.url);
    raw.landing_page = u.pathname;
    for (const key of URL_PARAMS) raw[key] = u.searchParams.get(key);
  } catch {
    /* unparseable URL: leave empty */
  }
  // Origin + path only: a referrer's query/fragment can carry tokens or emails,
  // and this string goes to GA4 and the notification email.
  try {
    const r = new URL(visit.referrer);
    raw.referrer = r.origin + r.pathname;
  } catch {
    /* empty or not a URL: no referrer */
  }
  return sanitizeSource(raw);
}

function readStored(storage: KeyValueStorage | null, now: number): LeadSource | null {
  if (!storage) return null;
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { at?: unknown; source?: unknown };
    if (typeof parsed.at !== 'number' || now - parsed.at > TTL_MS) return null;
    const source = sanitizeSource(parsed.source);
    return Object.keys(source).length ? source : null;
  } catch {
    return null;
  }
}

function hasAttribution(source: LeadSource): boolean {
  return URL_PARAMS.some((k) => source[k]);
}

/** Store this visit as the first touch unless a live one exists. Never throws. */
export function captureFirstTouch(storage: KeyValueStorage | null, visit: Visit, now: number = Date.now()): LeadSource {
  const existing = readStored(storage, now);
  const source = sourceFromVisit(visit);
  // A direct first touch (no UTMs, no click ids) yields to a visit that has
  // them; a touch that already carries attribution is never overwritten (T-28862).
  if (existing && (hasAttribution(existing) || !hasAttribution(source))) return existing;
  try {
    storage?.setItem(STORAGE_KEY, JSON.stringify({ at: now, source }));
  } catch {
    /* storage blocked or full: fine, the visit itself is still returned */
  }
  return source;
}

/** The stored first touch, or this visit's own source when storage is empty or blocked. */
export function readLeadSource(storage: KeyValueStorage | null, visit?: Visit, now: number = Date.now()): LeadSource {
  return readStored(storage, now) ?? (visit ? sourceFromVisit(visit) : {});
}

const ROW_LABELS: Record<SourceKey, string> = {
  landing_page: 'Landing page',
  referrer: 'Referrer',
  utm_source: 'utm_source',
  utm_medium: 'utm_medium',
  utm_campaign: 'utm_campaign',
  utm_term: 'utm_term',
  utm_content: 'utm_content',
  gclid: 'gclid',
  fbclid: 'fbclid',
  dc_cid: 'dc_cid',
};

/** Table rows for the notification email. `esc` is the route's HTML escaper. */
export function sourceRowsHtml(source: LeadSource, esc: (s: string) => string): string {
  return SOURCE_KEYS.filter((k) => source[k])
    .map(
      (k) =>
        `<tr><td style="padding:6px 0;color:#666">Source: ${esc(ROW_LABELS[k])}</td><td style="padding:6px 0;word-break:break-all">${esc(source[k] as string)}</td></tr>`,
    )
    .join('');
}

function safeStorage(): KeyValueStorage | null {
  try {
    return typeof window !== 'undefined' ? window.localStorage : null;
  } catch {
    return null;
  }
}

function currentVisit(): Visit | undefined {
  if (typeof window === 'undefined') return undefined;
  return { url: window.location.href, referrer: typeof document !== 'undefined' ? document.referrer : '' };
}

/** Client: record the first touch (called once from `LeadSourceCapture`). */
export function captureBrowserFirstTouch(): LeadSource {
  const visit = currentVisit();
  return visit ? captureFirstTouch(safeStorage(), visit) : {};
}

/** Client: the source to attach to a form or booking. */
export function browserLeadSource(): LeadSource {
  return readLeadSource(safeStorage(), currentVisit());
}

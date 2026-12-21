import type { LeadSource } from './leadSource';

/**
 * Typed GA4 event helper (T-28773). `window.gtag` only exists when
 * `NEXT_PUBLIC_GA_ID` is set (the `ga4-init` snippet in `layout.tsx` defines
 * it), so on staging and locally every call here is a silent no-op.
 */
export function track(event: string, params?: Record<string, unknown>): void {
  try {
    if (typeof window !== 'undefined') window.gtag?.('event', event, params);
  } catch {
    /* analytics must never break a form */
  }
}

/** Merge source params into an event's own params; the event's keys win. */
export function withSource(params: Record<string, unknown>, source: LeadSource): Record<string, unknown> {
  return { ...source, ...params };
}

/**
 * Count a lead from the contact route's JSON. Fires only for a real accept:
 * `ok:true` and not `ignored:true` (the honeypot case, T-28862).
 */
export function trackLeadIfAccepted(formId: string, source: LeadSource, response: unknown): void {
  const r = response as { ok?: unknown; ignored?: unknown } | null | undefined;
  if (r?.ok === true && r.ignored !== true) trackLead(formId, source);
}

/** `generate_lead`: call only after the server accepted the submission. */
export function trackLead(formId: string, source: LeadSource): void {
  track('generate_lead', { form_id: formId, ...source });
}

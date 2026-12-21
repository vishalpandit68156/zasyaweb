import type { LeadSource } from '@/lib/leadSource';

/**
 * The JSON body each lead form posts to /api/contact (T-29175).
 *
 * Pure on purpose, so a test can prove the revenue band travels with the lead
 * without a browser. The forms call these; `trackLeadIfAccepted` and its
 * `generate_lead` event are not part of this file and did not change.
 */

/** "Monthly revenue" select, same five options on every lead form. */
export const REVENUE_BANDS = ['Under $25k', '$25k–$100k', '$100k–$500k', '$500k+', 'Not sure'] as const;

/** "Retained ecommerce clients" select on the agency door (T-29461). Optional. */
export const RETAINED_CLIENT_BANDS = ['1\u20134', '5\u201310', '11\u201325', '26+'] as const;

/**
 * T-30338: the audit wedges ask for the visitor's website. The form is
 * `noValidate`, so this is the check. A host with at least one dot and a
 * letters-only ending, no spaces; a protocol, path, query or hash is allowed
 * and ignored. `yourstore.com`, `www.x.com` and `https://x.com/path` pass.
 */
export function isPlausibleWebsite(value: string): boolean {
  const v = value.trim();
  if (!v || /\s/.test(v)) return false;
  const host = v.replace(/^https?:\/\//i, '').split(/[/?#]/)[0];
  return /^([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i.test(host);
}

const revenueField = (revenue: string) => (revenue ? { revenue } : {});

export function wedgePayload(input: {
  name: string;
  email: string;
  honeypot: string;
  requestLabel: string;
  revenue: string;
  source: LeadSource;
  /** Audit doors only (T-30338): the visitor's website. */
  website?: string;
  /** Agency door only: optional agency name and retained-client band. */
  company?: string;
  clients?: string;
}) {
  const message = [
    `Requested: ${input.requestLabel}`,
    input.website && `Website: ${input.website}`,
    input.revenue && `Monthly revenue: ${input.revenue}`,
    input.company && `Agency: ${input.company}`,
    input.clients && `Retained ecommerce clients: ${input.clients}`,
  ]
    .filter(Boolean)
    .join('\n');
  return {
    name: input.name,
    email: input.email,
    honeypot: input.honeypot,
    message,
    ...(input.company ? { company: input.company } : {}),
    ...(input.website ? { website: input.website } : {}),
    ...revenueField(input.revenue),
    ...input.source,
  };
}

export function lifecyclePayload(input: {
  name: string;
  email: string;
  store: string;
  platform: string;
  esp: string;
  size: string;
  problem: string;
  honeypot: string;
  revenue: string;
  source: LeadSource;
}) {
  const message = [
    'Lifecycle email enquiry (/email-marketing-agency)',
    input.platform && `Platform: ${input.platform}`,
    input.esp && `Email platform: ${input.esp}`,
    input.size && `Mailable list: ${input.size}`,
    input.revenue && `Monthly revenue: ${input.revenue}`,
    input.problem && `\nWhat is going wrong:\n${input.problem}`,
  ]
    .filter(Boolean)
    .join('\n');
  return {
    name: input.name,
    email: input.email,
    company: input.store,
    honeypot: input.honeypot,
    message,
    ...revenueField(input.revenue),
    ...input.source,
  };
}

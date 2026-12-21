'use client';

import { useState } from 'react';
import { browserLeadSource } from '@/lib/leadSource';
import { trackLeadIfAccepted } from '@/lib/analytics';
import { REVENUE_BANDS, RETAINED_CLIENT_BANDS, isPlausibleWebsite, wedgePayload } from '@/lib/leadPayload';

/**
 * The short form on a wedge landing page: name, email, website and one optional select.
 *
 * T-30338: the three audit pages (`variant="revenue"`) also require a website,
 * so the audit can start from the public store. It is checked in `onSubmit`
 * (the form is `noValidate`) and posts as `website`. It is a different field
 * from the hidden "Company" honeypot below, which keeps its own name and id.
 *
 * T-29175: the "Monthly revenue" select was added on Anil's instruction so a
 * lead arrives with a size band. It is optional and posts as `revenue` (and as
 * a line in `message`); see `wedgePayload`.
 *
 * TWO FIELDS, DELIBERATELY (before that one select). `../../zasya-strategy/04-funnel.md` §2: name and
 * email, nothing else. **The audit is the qualification step; the form is not.**
 * Every extra field is a reason to close the tab, and we already qualified this
 * person at list-build time — that is what the segment criteria are for.
 *
 * /api/contact REQUIRES A MESSAGE. It validates name, email and message, so the
 * message is synthesised from the offer rather than asked for. That is better
 * than an optional textarea: the inbox always knows exactly which door the lead
 * came through, and the prospect types two things.
 *
 * HONEYPOT. The API treats a filled `honeypot` as success and drops it, so a
 * bot gets no signal that it failed. The field is hidden from sight AND from
 * assistive technology, and carries `tabIndex={-1}` so keyboard users never
 * land in it.
 *
 * UTM PASSTHROUGH. Read from the live URL at submit time rather than held in
 * state, so a param added by the mail client still arrives.
 */
export default function WedgeForm({
  requestLabel,
  cta,
  /**
   * Distinguishes two instances on one page — the hero form and the closing
   * form. Without it both honeypots share an id, which is invalid HTML and
   * makes the second label point at the first input.
   */
  idPrefix = 'wedge',
  variant = 'revenue',
  websitePlaceholder = 'yourstore.com',
}: {
  requestLabel: string;
  cta: string;
  idPrefix?: string;
  /** `agency` (T-29461) swaps the revenue select for optional agency + retained clients. */
  variant?: 'revenue' | 'agency';
  /** Example shown in the audit pages' website field. */
  websitePlaceholder?: string;
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [revenue, setRevenue] = useState('');
  const [agency, setAgency] = useState('');
  const [clients, setClients] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [error, setError] = useState('');

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (state === 'sending') return;
    if (variant === 'revenue' && !isPlausibleWebsite(website)) {
      setError('Add your website, for example yourstore.com.');
      setState('error');
      return;
    }
    setState('sending');
    setError('');

    const source = browserLeadSource();

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(wedgePayload({ name, email, honeypot, requestLabel, revenue, source, company: agency, clients, website: variant === 'revenue' ? website.trim() : undefined })),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data?.ok === false) {
        // Say what went wrong and what to do about it. No apologies, no vagueness.
        setError(
          res.status === 429
            ? 'Too many requests from this connection. Wait a few minutes and try again.'
            : (data?.error ?? 'That did not send. Try again, or email hello@zasyasolutions.com.')
        );
        setState('error');
        return;
      }
      trackLeadIfAccepted('wedge', source, data);
      setState('done');
    } catch {
      setError('That did not send — check your connection, or email hello@zasyasolutions.com.');
      setState('error');
    }
  }

  if (state === 'done') {
    return (
      <div className="wedge-form wedge-form--done" role="status">
        <p className="wedge-form-done-title">Request received.</p>
        <p className="wedge-form-done-body">
          You will hear back within one working day, from a person, at the address you gave.
        </p>
      </div>
    );
  }

  return (
    <form className="wedge-form" onSubmit={onSubmit} noValidate>
      <div className="wedge-form-fields">
        <label className="wedge-field" htmlFor={`${idPrefix}-name`}>
          <span>Name</span>
          <input
            id={`${idPrefix}-name`}
            type="text"
            name="name"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>
        <label className="wedge-field" htmlFor={`${idPrefix}-email`}>
          <span>Work email</span>
          <input
            id={`${idPrefix}-email`}
            type="email"
            name="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        {variant === 'revenue' && (
          <label className="wedge-field" htmlFor={`${idPrefix}-website`}>
            <span>Website</span>
            <input
              id={`${idPrefix}-website`}
              type="text"
              inputMode="url"
              name="website"
              autoComplete="url"
              placeholder={websitePlaceholder}
              required
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </label>
        )}
        {variant === 'agency' ? (
          <>
            <label className="wedge-field" htmlFor={`${idPrefix}-agency`}>
              <span>Agency <em>(optional)</em></span>
              <input
                id={`${idPrefix}-agency`}
                type="text"
                name="agency"
                autoComplete="organization"
                value={agency}
                onChange={(e) => setAgency(e.target.value)}
              />
            </label>
            <label className="wedge-field" htmlFor={`${idPrefix}-clients`}>
              <span>Retained ecommerce clients <em>(optional)</em></span>
              <select id={`${idPrefix}-clients`} name="clients" value={clients} onChange={(e) => setClients(e.target.value)}>
                <option value="">Select…</option>
                {RETAINED_CLIENT_BANDS.map((o) => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
            </label>
          </>
        ) : (
          <label className="wedge-field" htmlFor={`${idPrefix}-revenue`}>
            <span>Monthly revenue</span>
            <select id={`${idPrefix}-revenue`} name="revenue" value={revenue} onChange={(e) => setRevenue(e.target.value)}>
              <option value="">Select…</option>
              {REVENUE_BANDS.map((o) => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
          </label>
        )}
      </div>

      {/* Hidden from sight and from assistive tech; never focusable. */}
      <div aria-hidden="true" className="wedge-hp">
        <label htmlFor={`${idPrefix}-company-hp`}>Company</label>
        <input
          id={`${idPrefix}-company-hp`}
          type="text"
          name="honeypot"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <button type="submit" className="wedge-submit" disabled={state === 'sending'}>
        {state === 'sending' ? 'Sending…' : cta}
      </button>

      {error && (
        <p className="wedge-form-error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}

'use client';

import { useState } from 'react';
import { browserLeadSource } from '@/lib/leadSource';
import { trackLeadIfAccepted } from '@/lib/analytics';
import { REVENUE_BANDS, lifecyclePayload } from '@/lib/leadPayload';

/**
 * The written brief on `/email-marketing-agency`, as `lp-lifecycle-email.dc.html`
 * draws it.
 *
 * ── This is no longer the page's ask ────────────────────────────────────────
 *
 * It was, until DeskChime went live: the section closed on this form and every
 * CTA on the page funnelled into it. The calendar took the ask (see the note in
 * `page.tsx`), and this now sits under it inside a `<details>` — the route for a
 * reader who would rather write it up than pick a slot, or who wants the full
 * audit rather than the 30-minute call. Both are real cases, which is why it was
 * demoted rather than deleted.
 *
 * ── Why this is not `WedgeForm` ─────────────────────────────────────────────
 *
 * `WedgeForm` is two fields on purpose: a wedge is a cold-traffic door, the
 * audit itself is the qualification step, and every extra field is a reason to
 * close the tab (`04-funnel.md` §2). This is the opposite case — a warm reader,
 * already this far down the page, who has chosen to write rather than book. The
 * questions are here because an engineer cannot prepare without them, and the
 * copy says so out loud.
 *
 * Do not "simplify" this to two fields, and do not widen `WedgeForm` to match.
 * They are different asks to different audiences and the field count is the
 * difference.
 *
 * ⚠️ It asks seven questions, not the board's eight. "Which start?" — free
 * teardown / fixed-fee audit / not sure — went with the calendar: there is one
 * discovery call now and it is the entry point for every path, so the question
 * had no answer that changed anything. (The board's own copy said "the five
 * questions below" over eight fields, `lp-lifecycle-email.dc.html:406` vs
 * `:415-475`; the lede has never reproduced that miscount.)
 *
 * ── The API contract ────────────────────────────────────────────────────────
 *
 * `/api/contact` validates name, email and message and accepts `company`. The
 * store URL maps to `company`; the four selects and the free text are composed
 * into `message`, so the inbox gets one readable block and the route needs no
 * change. Honeypot and UTM passthrough are the same pattern as `WedgeForm` —
 * if you change one, look at the other.
 */
const PLATFORMS = ['Shopify', 'Shopify Plus', 'WooCommerce', 'BigCommerce', 'Custom build', 'Something else'];
const ESPS = ['Klaviyo', 'Mailchimp', 'Omnisend', 'Braze', 'None yet', 'Something else'];
const SIZES = ['Under 10k', '10k – 50k', '50k – 250k', '250k – 1M', 'Over 1M'];

export default function LifecycleForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [store, setStore] = useState('');
  const [platform, setPlatform] = useState('');
  const [esp, setEsp] = useState('');
  const [size, setSize] = useState('');
  const [revenue, setRevenue] = useState('');
  const [problem, setProblem] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [error, setError] = useState('');

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (state === 'sending') return;
    setState('sending');
    setError('');

    const source = browserLeadSource();
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(
          lifecyclePayload({ name, email, store, platform, esp, size, problem, honeypot, revenue, source }),
        ),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data?.ok === false) {
        setError(
          res.status === 429
            ? 'Too many requests from this connection. Wait a few minutes and try again.'
            : (data?.error ?? 'That did not send. Try again, or email hello@zasyasolutions.com.'),
        );
        setState('error');
        return;
      }
      trackLeadIfAccepted('lifecycle', source, data);
      setState('done');
    } catch {
      setError('That did not send — check your connection, or email hello@zasyasolutions.com.');
      setState('error');
    }
  }

  if (state === 'done') {
    return (
      <div className="lp-form lp-form--done" role="status">
        <p className="lp-form-done-title">Sent to an engineer.</p>
        <p className="lp-form-done-body">
          You will hear back within one working day, from a person, at the address you gave.
        </p>
      </div>
    );
  }

  return (
    <form className="lp-form" onSubmit={onSubmit} noValidate>
      <div className="lp-form-grid">
        <label className="lp-field">
          <span>Name</span>
          <input type="text" name="name" autoComplete="name" required value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <label className="lp-field">
          <span>Work email</span>
          <input type="email" name="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label className="lp-field">
          <span>Store URL</span>
          <input type="text" name="store" autoComplete="url" value={store} onChange={(e) => setStore(e.target.value)} />
        </label>
        <label className="lp-field">
          <span>Platform</span>
          <select value={platform} onChange={(e) => setPlatform(e.target.value)}>
            <option value="">Select…</option>
            {PLATFORMS.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </label>
        <label className="lp-field">
          <span>Email platform</span>
          <select value={esp} onChange={(e) => setEsp(e.target.value)}>
            <option value="">Select…</option>
            {ESPS.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </label>
        <label className="lp-field">
          <span>Mailable list size</span>
          <select value={size} onChange={(e) => setSize(e.target.value)}>
            <option value="">Select…</option>
            {SIZES.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </label>
        <label className="lp-field">
          <span>Monthly revenue</span>
          <select name="revenue" value={revenue} onChange={(e) => setRevenue(e.target.value)}>
            <option value="">Select…</option>
            {REVENUE_BANDS.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </label>
      </div>

      <label className="lp-field lp-field--wide">
        <span>What&rsquo;s actually going wrong?</span>
        <textarea rows={4} value={problem} onChange={(e) => setProblem(e.target.value)} />
      </label>

      {/* Hidden from sight and from assistive tech; never focusable. */}
      <div aria-hidden="true" className="wedge-hp">
        <label htmlFor="lp-company-hp">Company</label>
        <input id="lp-company-hp" type="text" name="honeypot" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
      </div>

      <button type="submit" className="wedge-submit" disabled={state === 'sending'}>
        {state === 'sending' ? 'Sending…' : 'Send it to an engineer'}
      </button>

      {error && (
        <p className="wedge-form-error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}

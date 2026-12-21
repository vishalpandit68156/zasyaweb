'use client';
import { useState } from 'react';
import { Button } from '@/components/v3';
import { browserLeadSource } from '@/lib/leadSource';
import { trackLeadIfAccepted } from '@/lib/analytics';

/**
 * The contact form, on V3's `[data-in]` / `[data-lbl]` field treatment.
 *
 * Was the last legacy surface inside a fully-ported page: `.field-*` classes,
 * eleven inline styles, `borderRadius: 20` and `border: 1px` where V3 is 6px
 * and 2px everywhere, and the pre-V3 turquoise written as a literal in five
 * places, so the token-alias layer could not reach it. Behavior is unchanged
 * — same payload, same honeypot, same UTM capture, same endpoint.
 */
type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');
    setErrorMsg('');

    const form = e.currentTarget;
    const data = new FormData(form);

    const source = browserLeadSource();
    const payload = {
      name: data.get('name') as string,
      email: data.get('email') as string,
      company: data.get('company') as string,
      role: data.get('role') as string,
      message: data.get('message') as string,
      budget: data.get('budget') as string,
      honeypot: data.get('honeypot') as string,
      ...source,
    };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (json.ok) {
        trackLeadIfAccepted('contact', source, json);
        setStatus('sent');
      } else {
        setStatus('error');
        setErrorMsg(json.error ?? 'Something went wrong. Please try again.');
      }
    } catch {
      setStatus('error');
      setErrorMsg('Network error. Please check your connection and try again.');
    }
  }

  if (status === 'sent') {
    return (
      <div className="v3-form-sent">
        <p className="v3-form-sent-title">Message sent.</p>
        <p className="v3-form-sent-body">
          We will get back to you within one business day — from a real engineer, not a sales inbox.
        </p>
      </div>
    );
  }

  const sending = status === 'sending';

  return (
    <form id="contact-form" className="v3-form" onSubmit={handleSubmit}>
      <input
        name="honeypot"
        type="text"
        tabIndex={-1}
        aria-hidden="true"
        className="v3-form-hp"
        autoComplete="off"
      />

      <div className="v3-form-row">
        <div>
          <label data-lbl htmlFor="contact-name">Name</label>
          <input data-in id="contact-name" name="name" placeholder="Your full name" autoComplete="name" required disabled={sending} />
        </div>
        <div>
          <label data-lbl htmlFor="contact-email">Email</label>
          <input data-in id="contact-email" name="email" type="email" placeholder="you@company.com" autoComplete="email" required disabled={sending} />
        </div>
      </div>

      <div className="v3-form-row">
        <div>
          <label data-lbl htmlFor="contact-company">Company</label>
          <input data-in id="contact-company" name="company" placeholder="Company name" autoComplete="organization" disabled={sending} />
        </div>
        <div>
          <label data-lbl htmlFor="contact-role">Role</label>
          <input data-in id="contact-role" name="role" placeholder="Your role" autoComplete="organization-title" disabled={sending} />
        </div>
      </div>

      <div>
        <label data-lbl htmlFor="contact-message">What are you building?</label>
        <textarea data-in id="contact-message" name="message" placeholder="Tell us about the problem, the timeline, and what you have tried so far." rows={5} required disabled={sending} />
      </div>

      <div>
        <label data-lbl htmlFor="contact-budget">Budget range</label>
        <select data-in id="contact-budget" name="budget" disabled={sending}>
          <option>Still scoping</option>
          <option>Under $50k</option>
          <option>$50k – $150k</option>
          <option>$150k – $500k</option>
          <option>$500k+</option>
        </select>
      </div>

      {status === 'error' && (
        <div role="alert" className="v3-form-error">
          {errorMsg}
        </div>
      )}

      <Button type="submit" variant="pri" disabled={sending}>
        {sending ? 'Sending…' : 'Send message'}
      </Button>
    </form>
  );
}

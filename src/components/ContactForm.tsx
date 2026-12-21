'use client';
import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const searchParams = useSearchParams();

  const [utmSource, setUtmSource] = useState('');
  const [utmMedium, setUtmMedium] = useState('');
  const [utmCampaign, setUtmCampaign] = useState('');

  useEffect(() => {
    setUtmSource(searchParams.get('utm_source') ?? '');
    setUtmMedium(searchParams.get('utm_medium') ?? '');
    setUtmCampaign(searchParams.get('utm_campaign') ?? '');
  }, [searchParams]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');
    setErrorMsg('');

    const form = e.currentTarget;
    const data = new FormData(form);

    const payload = {
      name: data.get('name') as string,
      email: data.get('email') as string,
      company: data.get('company') as string,
      role: data.get('role') as string,
      message: data.get('message') as string,
      budget: data.get('budget') as string,
      honeypot: data.get('honeypot') as string,
      utm_source: utmSource,
      utm_medium: utmMedium,
      utm_campaign: utmCampaign,
    };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (json.ok) {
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
      <div style={{ background: 'rgba(12,202,217,0.06)', border: '1px solid rgba(12,202,217,0.3)', borderRadius: 20, padding: '48px 40px', textAlign: 'center' }}>
        <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'rgba(12,202,217,0.15)', border: '1px solid rgba(12,202,217,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
          <svg width="20" height="16" viewBox="0 0 20 16" fill="none"><path d="M1.5 8l5.5 5.5 11-11" stroke="#0ccad9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
        <div style={{ fontFamily: 'var(--serif)', fontSize: 26, color: 'var(--ink)', letterSpacing: '-0.02em', marginBottom: 12 }}>Message sent.</div>
        <p style={{ fontSize: 15, color: 'var(--muted)', lineHeight: 1.6 }}>We will get back to you within one business day — from a real engineer, not a sales inbox.</p>
      </div>
    );
  }

  const sending = status === 'sending';

  return (
    <form onSubmit={handleSubmit} style={{ background: 'var(--bg-2)', border: '1px solid var(--line)', borderRadius: 20, padding: 40, display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Honeypot — hidden from real users, filled by bots */}
      <input name="honeypot" type="text" tabIndex={-1} aria-hidden="true" style={{ position: 'absolute', opacity: 0, pointerEvents: 'none', height: 0 }} autoComplete="off" />

      <div className="g-2" style={{ gap: 20 }}>
        <div className="field">
          <label className="field-label">Name</label>
          <input className="field-input" name="name" placeholder="Your full name" required disabled={sending} />
        </div>
        <div className="field">
          <label className="field-label">Email</label>
          <input className="field-input" name="email" type="email" placeholder="you@company.com" required disabled={sending} />
        </div>
      </div>
      <div className="g-2" style={{ gap: 20 }}>
        <div className="field">
          <label className="field-label">Company</label>
          <input className="field-input" name="company" placeholder="Company name" disabled={sending} />
        </div>
        <div className="field">
          <label className="field-label">Role</label>
          <input className="field-input" name="role" placeholder="Your role" disabled={sending} />
        </div>
      </div>
      <div className="field">
        <label className="field-label">What are you building?</label>
        <textarea className="field-area" name="message" placeholder="Tell us about the problem, the timeline, and what you have tried so far." rows={5} required disabled={sending} />
      </div>
      <div className="field">
        <label className="field-label">Budget range</label>
        <select className="field-input" name="budget" style={{ appearance: 'none' }} disabled={sending}>
          <option>Still scoping</option>
          <option>Under $50k</option>
          <option>$50k – $150k</option>
          <option>$150k – $500k</option>
          <option>$500k+</option>
        </select>
      </div>

      {status === 'error' && (
        <div style={{ background: 'rgba(220,53,69,0.06)', border: '1px solid rgba(220,53,69,0.3)', borderRadius: 10, padding: '12px 16px', fontSize: 14, color: '#c0392b' }}>
          {errorMsg}
        </div>
      )}

      <button type="submit" className="btn btn-primary" disabled={sending} style={{ opacity: sending ? 0.7 : 1 }}>
        {sending ? 'Sending…' : (<>Send message <span className="arr">→</span></>)}
      </button>
    </form>
  );
}

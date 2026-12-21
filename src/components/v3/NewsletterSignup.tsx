'use client';

import { useState } from 'react';

/**
 * The dark newsletter band that closes /insights (`Insights.dc.html:277-297`).
 *
 * Posts to `/api/subscribe`, which emails the address to the team inbox. That
 * is a notification, not a subscriber list — see the route's own docblock. The
 * confirmation copy is written to be true of that: "we'll add you to the list"
 * rather than "you're subscribed", because nothing here is automated yet.
 *
 * Failure is shown, never swallowed. A form that clears itself and says
 * nothing reads as success, and the visitor never finds out they aren't on the
 * list.
 */

type Status = 'idle' | 'sending' | 'done' | 'error';

export default function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');
    setError('');
    try {
      // Trailing slash on purpose: next.config sets trailingSlash, so the bare
      // path answers 308 and the browser has to replay the POST.
      const res = await fetch('/api/subscribe/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, honeypot }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error || 'That did not go through. Please try again.');
        setStatus('error');
        return;
      }
      setStatus('done');
    } catch {
      setError('That did not go through. Please try again.');
      setStatus('error');
    }
  }

  return (
    <section className="v3-news">
      <div className="v3-shell v3-news-inner" data-r="split">
        <div>
          <span className="v3-eyebrow">Newsletter</span>
          <h2 className="v3-news-title">Get our latest thinking in your inbox</h2>
          <p className="v3-news-body">
            New guides, engineering notes, and industry updates — no noise, just the work.
            Unsubscribe anytime.
          </p>
        </div>

        {status === 'done' ? (
          <div className="v3-news-done" role="status">
            <p className="v3-news-done-title">You&apos;re on the list.</p>
            <p className="v3-news-done-body">
              We&apos;ll send the next set of notes as they publish.
            </p>
          </div>
        ) : (
          <form className="v3-news-form" onSubmit={onSubmit} noValidate={false}>
            <label htmlFor="newsletter-email" className="v3-sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              name="email"
              required
              autoComplete="email"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={status === 'sending'}
            />
            {/* Spam trap. Off-screen rather than display:none so a bot filling
                every field still trips it. */}
            <input
              type="text"
              name="company_website"
              className="v3-sr-only"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
            <button type="submit" data-btn="pri" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Subscribe'} <em>→</em>
            </button>
            {status === 'error' && (
              <p className="v3-news-error" role="alert">
                {error}
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}

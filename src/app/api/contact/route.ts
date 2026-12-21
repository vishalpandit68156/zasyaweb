import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { sanitizeSource, sourceRowsHtml } from '@/lib/leadSource';

// Destination inbox for inbound lead notifications
const NOTIFY_TO = process.env.CONTACT_NOTIFY_EMAIL ?? 'hello@zasyasolutions.com';
// "From" address — must be a verified Resend domain
const FROM_ADDRESS = process.env.CONTACT_FROM_EMAIL ?? 'noreply@zasyasolutions.com';

// Shown to the visitor when the notification did not go out. Forms display `error` as is.
const NOTIFY_FAILED = 'That did not send. Try again, or email hello@zasyasolutions.com.';

// Lazily instantiated so the build does not fail when RESEND_API_KEY is absent
function getResend() {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error('RESEND_API_KEY is not set');
  return new Resend(key);
}

/**
 * Escape a submitted value before it goes into the notification email's HTML.
 *
 * Every field below was interpolated raw, including two attribute positions
 * (`mailto:${email}` and `tel:${phone}`). The blast radius is our own inbox
 * rather than a visitor's browser, so this is not a site XSS — but the
 * notification is HTML that a person on this team reads and acts on, and an
 * unescaped `message` can forge a link, restyle the table, or append a
 * plausible-looking extra row. A lead notification you cannot trust the shape
 * of is worse than one that is ugly.
 *
 * `phone` is not validated anywhere, and the `email` regex
 * (`[^\s@]+@[^\s@]+\.[^\s@]+`) happily accepts a double quote — so the two
 * href positions were reachable, not theoretical.
 *
 * Quotes are escaped too, which text-only escaping often skips; that is
 * precisely what makes the attribute positions safe.
 */
function esc(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Simple in-memory rate limit: max 5 submissions per IP per 10 minutes
const submissionLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const window = 10 * 60 * 1000;
  const timestamps = (submissionLog.get(ip) ?? []).filter((t) => now - t < window);
  if (timestamps.length >= 5) return true;
  submissionLog.set(ip, [...timestamps, now]);
  return false;
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';

  if (isRateLimited(ip)) {
    return NextResponse.json({ ok: false, error: 'Too many requests' }, { status: 429 });
  }

  let body: Record<string, string>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request' }, { status: 400 });
  }

  const { name, email, phone, company, role, message, budget, honeypot } = body;
  // T-29175: optional revenue band from the lead forms. Free text from the client,
  // so it is capped and escaped like every other field.
  const revenue = typeof body.revenue === 'string' ? body.revenue.slice(0, 40) : '';
  // T-30338: the audit wedges ask for the visitor's website. Optional here (other
  // forms do not send it), capped, and shown as escaped text, never as a link.
  const website = typeof body.website === 'string' ? body.website.trim().slice(0, 200) : '';

  // Spam check — honeypot field must be empty
  // Same HTTP status and `ok:true` so a bot learns nothing, plus `ignored:true`
  // so our own forms do not fire `generate_lead` for a submit nobody sent (T-28862).
  if (honeypot) {
    return NextResponse.json({ ok: true, ignored: true });
  }

  // Basic validation
  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return NextResponse.json({ ok: false, error: 'Required fields missing' }, { status: 400 });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return NextResponse.json({ ok: false, error: 'Invalid email address' }, { status: 400 });
  }

  // First-touch source (T-28773): known keys only, control chars stripped, 300-char cap.
  const source = sanitizeSource(body);

  try {
    const resend = getResend();

    // Notification email to Zasya. Resend v6 returns `{ data, error }` for an API
    // error instead of throwing, so the result must be checked: a refused
    // notification is a lead nobody receives, and must not look like success.
    const notification = await resend.emails.send({
      from: FROM_ADDRESS,
      to: NOTIFY_TO,
      replyTo: email,
      subject: `New enquiry from ${name}${company ? ` (${company})` : ''}`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto;color:#111">
          <h2 style="margin-bottom:4px">New contact form submission</h2>
          <hr style="border:none;border-top:1px solid #eee;margin:16px 0"/>
          <table style="width:100%;border-collapse:collapse">
            <tr><td style="padding:6px 0;color:#666;width:120px">Name</td><td style="padding:6px 0"><strong>${esc(name)}</strong></td></tr>
            <tr><td style="padding:6px 0;color:#666">Email</td><td style="padding:6px 0"><a href="mailto:${esc(email)}">${esc(email)}</a></td></tr>
            ${phone ? `<tr><td style="padding:6px 0;color:#666">Phone</td><td style="padding:6px 0"><a href="tel:${esc(phone)}">${esc(phone)}</a></td></tr>` : ''}
            ${company ? `<tr><td style="padding:6px 0;color:#666">Company</td><td style="padding:6px 0">${esc(company)}</td></tr>` : ''}
            ${role ? `<tr><td style="padding:6px 0;color:#666">Role</td><td style="padding:6px 0">${esc(role)}</td></tr>` : ''}
            ${website ? `<tr><td style="padding:6px 0;color:#666">Website</td><td style="padding:6px 0">${esc(website)}</td></tr>` : ''}
            ${revenue ? `<tr><td style="padding:6px 0;color:#666">Monthly revenue</td><td style="padding:6px 0">${esc(revenue)}</td></tr>` : ''}
            <tr><td style="padding:6px 0;color:#666">Budget</td><td style="padding:6px 0">${esc(budget ?? '—')}</td></tr>
            ${sourceRowsHtml(source, esc)}
          </table>
          <hr style="border:none;border-top:1px solid #eee;margin:16px 0"/>
          <p style="white-space:pre-wrap;line-height:1.6">${esc(message)}</p>
          <hr style="border:none;border-top:1px solid #eee;margin:16px 0"/>
          <p style="font-size:12px;color:#999">Submitted at ${new Date().toUTCString()} · IP ${esc(ip)}</p>
        </div>
      `,
    });

    if (notification.error) {
      // Log the error object only: it names the problem, not the lead.
      console.error('[contact/route] notification refused:', notification.error);
      return NextResponse.json({ ok: false, error: NOTIFY_FAILED }, { status: 500 });
    }

    // Auto-reply to the submitter. Best effort: the notification was accepted, so
    // the lead is ours either way, and a refused auto-reply is only logged.
    try {
      const autoReply = await resend.emails.send({
        from: FROM_ADDRESS,
        to: email,
        subject: `We got your message, ${name.split(' ')[0]}`,
        html: `
          <div style="font-family:sans-serif;max-width:560px;margin:0 auto;color:#111">
            <h2 style="font-size:22px;margin-bottom:8px">Thanks for reaching out.</h2>
            <p style="line-height:1.7;color:#444">
              We have received your message and one of our engineers will get back to you within one business day.
              In the meantime, you can explore our <a href="https://zasyasolutions.com/solutions" style="color:#0aa092">solutions</a>
              or read our <a href="https://zasyasolutions.com/case-studies" style="color:#0aa092">case studies</a>.
            </p>
            <p style="line-height:1.7;color:#444">— The Zasya engineering team</p>
            <hr style="border:none;border-top:1px solid #eee;margin:24px 0"/>
            <p style="font-size:12px;color:#999">Zasya Solutions · <a href="https://zasyasolutions.com" style="color:#999">zasyasolutions.com</a></p>
          </div>
        `,
      });
      if (autoReply.error) console.error('[contact/route] auto-reply refused:', autoReply.error);
    } catch (err) {
      console.error('[contact/route] auto-reply failed:', err);
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[contact/route] email send failed:', err);
    return NextResponse.json({ ok: false, error: NOTIFY_FAILED }, { status: 500 });
  }
}

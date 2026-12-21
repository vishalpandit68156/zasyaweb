import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

// Destination inbox for inbound lead notifications
const NOTIFY_TO = process.env.CONTACT_NOTIFY_EMAIL ?? 'hello@zasyasolutions.com';
// "From" address — must be a verified Resend domain
const FROM_ADDRESS = process.env.CONTACT_FROM_EMAIL ?? 'noreply@zasyasolutions.com';

// Lazily instantiated so the build does not fail when RESEND_API_KEY is absent
function getResend() {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error('RESEND_API_KEY is not set');
  return new Resend(key);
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

  const { name, email, company, role, message, budget, honeypot, utm_source, utm_medium, utm_campaign } = body;

  // Spam check — honeypot field must be empty
  if (honeypot) {
    return NextResponse.json({ ok: true });
  }

  // Basic validation
  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return NextResponse.json({ ok: false, error: 'Required fields missing' }, { status: 400 });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return NextResponse.json({ ok: false, error: 'Invalid email address' }, { status: 400 });
  }

  const utmLine = [utm_source, utm_medium, utm_campaign].filter(Boolean).join(' / ');

  try {
    const resend = getResend();

    // Notification email to Zasya
    await resend.emails.send({
      from: FROM_ADDRESS,
      to: NOTIFY_TO,
      replyTo: email,
      subject: `New enquiry from ${name}${company ? ` (${company})` : ''}`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto;color:#111">
          <h2 style="margin-bottom:4px">New contact form submission</h2>
          <hr style="border:none;border-top:1px solid #eee;margin:16px 0"/>
          <table style="width:100%;border-collapse:collapse">
            <tr><td style="padding:6px 0;color:#666;width:120px">Name</td><td style="padding:6px 0"><strong>${name}</strong></td></tr>
            <tr><td style="padding:6px 0;color:#666">Email</td><td style="padding:6px 0"><a href="mailto:${email}">${email}</a></td></tr>
            ${company ? `<tr><td style="padding:6px 0;color:#666">Company</td><td style="padding:6px 0">${company}</td></tr>` : ''}
            ${role ? `<tr><td style="padding:6px 0;color:#666">Role</td><td style="padding:6px 0">${role}</td></tr>` : ''}
            <tr><td style="padding:6px 0;color:#666">Budget</td><td style="padding:6px 0">${budget ?? '—'}</td></tr>
            ${utmLine ? `<tr><td style="padding:6px 0;color:#666">Source</td><td style="padding:6px 0">${utmLine}</td></tr>` : ''}
          </table>
          <hr style="border:none;border-top:1px solid #eee;margin:16px 0"/>
          <p style="white-space:pre-wrap;line-height:1.6">${message}</p>
          <hr style="border:none;border-top:1px solid #eee;margin:16px 0"/>
          <p style="font-size:12px;color:#999">Submitted at ${new Date().toUTCString()} · IP ${ip}</p>
        </div>
      `,
    });

    // Auto-reply to the submitter
    await resend.emails.send({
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

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[contact/route] email send failed:', err);
    return NextResponse.json({ ok: false, error: 'Failed to send message' }, { status: 500 });
  }
}

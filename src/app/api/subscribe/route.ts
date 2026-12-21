import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

/**
 * Newsletter sign-ups from the /insights band.
 *
 * ⚠️ THIS IS A NOTIFICATION, NOT A SUBSCRIBER LIST. It emails the address to
 * the team inbox and stops there — nothing stores it, nothing sends a
 * campaign, and there is no unsubscribe link because there is no list to
 * leave. It exists so the V4 band can ship working rather than decorative.
 *
 * When a real ESP is picked (Klaviyo and Mailchimp are both already in the
 * services copy), replace the send below with that provider's subscribe call
 * and keep everything around it: the honeypot, the rate limit, the shape of
 * the JSON response. The component talks to this contract, not to Resend.
 *
 * Deliberately mirrors `api/contact/route.ts` — same lazy Resend client so a
 * missing key cannot fail the build, same in-memory window, same honeypot
 * convention. Two inbound forms should not have two different defences.
 */

const NOTIFY_TO = process.env.CONTACT_NOTIFY_EMAIL ?? 'hello@zasyasolutions.com';
const FROM_ADDRESS = process.env.CONTACT_FROM_EMAIL ?? 'noreply@zasyasolutions.com';

function getResend() {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error('RESEND_API_KEY is not set');
  return new Resend(key);
}

// Max 5 sign-ups per IP per 10 minutes. Per-process, like the contact form's —
// it resets on deploy, which is the right trade for a single PM2 instance.
const submissionLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const window = 10 * 60 * 1000;
  const timestamps = (submissionLog.get(ip) ?? []).filter((t) => now - t < window);
  if (timestamps.length >= 5) return true;
  submissionLog.set(ip, [...timestamps, now]);
  return false;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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

  const { email, honeypot } = body;

  // A filled trap gets the success response a bot expects, and no email.
  if (honeypot) {
    return NextResponse.json({ ok: true });
  }

  if (!email?.trim() || !EMAIL_RE.test(email.trim())) {
    return NextResponse.json({ ok: false, error: 'Enter a valid email address' }, { status: 400 });
  }

  const address = email.trim();

  try {
    const resend = getResend();
    await resend.emails.send({
      from: FROM_ADDRESS,
      to: NOTIFY_TO,
      replyTo: address,
      subject: `Newsletter sign-up: ${address}`,
      html: `
        <div style="font-family:sans-serif;max-width:560px;margin:0 auto;color:#111">
          <h2 style="margin-bottom:4px">New newsletter sign-up</h2>
          <p style="line-height:1.7"><a href="mailto:${address}">${address}</a></p>
          <hr style="border:none;border-top:1px solid #eee;margin:16px 0"/>
          <p style="font-size:12px;color:#999">
            From the /insights band at ${new Date().toUTCString()} · IP ${ip}.<br/>
            Add them to the list manually — this site has no ESP wired up yet.
          </p>
        </div>
      `,
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[subscribe/route] email send failed:', err);
    return NextResponse.json({ ok: false, error: 'Failed to sign you up' }, { status: 500 });
  }
}

import Link from 'next/link';

interface CtaBlockProps {
  heading?: string;
  body?: string;
  primaryLabel?: string;
  primaryUrl?: string;
  secondaryLabel?: string;
  secondaryUrl?: string;
  trustText?: string;
}

export default function CtaBlock({
  heading,
  body,
  primaryLabel,
  primaryUrl,
  secondaryLabel,
  secondaryUrl,
  trustText,
}: CtaBlockProps = {}) {
  return (
    <section className="cta-block-section">
      <div className="cta-block">
        <div className="cta-block-inner">
          <div className="chip cta-block-chip">
            <span className="chip-dot" />Start a conversation
          </div>
          <h2 className="h2 cta-block-title">
            {heading ?? <>Have an automation <br />idea? <em>Let&apos;s scope it.</em></>}
          </h2>
          <p className="lead cta-block-copy">
            {body ?? "Bring us the workflow, system, or half-built product that is stuck. We’ll map what it takes to ship clearly in one focused 30-minute call."}
          </p>
          <div className="cta-block-actions">
            <Link href={primaryUrl ?? '/contact'} className="btn btn-tq cta-block-primary">
              {primaryLabel ?? 'Book a triage call'} <span className="arr" style={{ background: 'var(--ink)', color: 'var(--tq)' }}>→</span>
            </Link>
            <Link href={secondaryUrl ?? '/case-studies'} className="btn btn-outline cta-block-secondary">
              {secondaryLabel ?? 'See case studies'} <span className="arr">→</span>
            </Link>
          </div>
          <div className="cta-block-meta">
            {trustText ?? 'Free triage call · No commitment · Practical next step'}
          </div>
        </div>
      </div>
    </section>
  );
}

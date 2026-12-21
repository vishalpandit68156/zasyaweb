import Link from 'next/link';
import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';

export const metadata: Metadata = {
  title: '404 — Page Not Found — Zasya Solutions',
  description: 'The page you are looking for does not exist.',
};

export default function NotFound() {
  return (
    <>
      <PageHero
        eyebrow="404"
        title="Page not"
        accent="found."
        sub="The page you're looking for doesn't exist or has moved."
        breadcrumbs={[{ label: '404' }]}
      />

      <section className="section">
        <div className="wrap" style={{ textAlign: 'center', maxWidth: 560, margin: '0 auto' }}>
          <p style={{ fontSize: 16, color: 'var(--muted)', lineHeight: 1.7, marginBottom: 40 }}>
            It may have been moved, renamed, or never existed. If you followed a link that should work, let us know.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'var(--teal)', color: '#fff', fontFamily: 'var(--mono)', fontSize: 12.5, letterSpacing: '.03em', padding: '13px 26px', borderRadius: 8, textDecoration: 'none' }}>
              Back to homepage <span className="icon-arrow" aria-hidden="true" />
            </Link>
            <Link href="/services/" style={{ display: 'inline-block', background: 'transparent', color: 'var(--ink)', fontFamily: 'var(--mono)', fontSize: 12.5, letterSpacing: '.03em', padding: '13px 26px', borderRadius: 8, textDecoration: 'none', border: '1px solid var(--line)' }}>
              Browse services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

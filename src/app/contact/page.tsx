import { Suspense } from 'react';
import type { Metadata } from 'next';
import { COMPANY_FAQ } from '@/data';
import PageHero from '@/components/PageHero';
import FAQSection from '@/components/FAQSection';
import ContactForm from '@/components/ContactForm';
import JsonLd from '@/components/JsonLd';

export const metadata: Metadata = {
  title: "Contact — Let's Build Together",
  description: 'Tell us about what you are building. We will respond within one business day — from a real person with a real point of view.',
  alternates: { canonical: 'https://zasyasolutions.com/contact/' },
};

const contactSchema = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: 'Contact Zasya Solutions',
  url: 'https://zasyasolutions.com/contact/',
  description: 'Get in touch with Zasya Solutions to discuss your engineering project.',
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={contactSchema} />

      <PageHero
        eyebrow="Contact"
        title="Let&apos;s"
        accent="build together."
        sub="Tell us about what you are building. We will respond within one business day — with a real person and a real point of view."
        breadcrumbs={[{ label: 'Contact' }]}
      />

      <section className="section">
        <div className="wrap">
          <div className="g-asym-r" style={{ gap: 64 }}>
            <div className="reveal">
              <Suspense fallback={<div style={{ height: 420, background: 'var(--bg-2)', borderRadius: 20 }} />}>
                <ContactForm />
              </Suspense>
            </div>
            <div className="reveal" style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
              <div>
                <div className="eyebrow" style={{ marginBottom: 14 }}>Email</div>
                <a href="mailto:hello@zasyasolutions.com" style={{ fontFamily: 'var(--serif)', fontSize: 22, color: 'var(--tq)', letterSpacing: '-0.015em', textDecoration: 'none' }}>
                  hello@zasyasolutions.com
                </a>
                <p className="body-sm" style={{ marginTop: 8 }}>We respond within one business day — from a real engineer.</p>
              </div>
              <div style={{ borderTop: '1px solid var(--line)', paddingTop: 36 }}>
                <div className="eyebrow" style={{ marginBottom: 14 }}>Office</div>
                <div style={{ fontFamily: 'var(--serif)', fontSize: 19, color: 'var(--ink)', letterSpacing: '-0.015em', lineHeight: 1.3 }}>Zasya Solutions</div>
                <p className="body-sm" style={{ marginTop: 10, lineHeight: 1.75 }}>
                  1st Floor, Hall No. 102, STPI Building,<br />
                  SDA Complex, Kasumpti,<br />
                  Shimla, Himachal Pradesh 171009<br />
                  India
                </p>
              </div>
              <div style={{ borderTop: '1px solid var(--line)', paddingTop: 36 }}>
                <div className="eyebrow" style={{ marginBottom: 14 }}>Response time</div>
                <p className="body-sm">One business day. From a real engineer, not a sales inbox.</p>
              </div>
              <div style={{ borderTop: '1px solid var(--line)', paddingTop: 36 }}>
                <div className="eyebrow" style={{ marginBottom: 14 }}>LinkedIn</div>
                <a href="https://www.linkedin.com/company/zasya-solutions" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--tq)', textDecoration: 'none', letterSpacing: '0.03em' }}>
                  linkedin.com/company/zasya-solutions <span className="icon-arrow" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FAQSection faqs={COMPANY_FAQ} eyebrow="Common questions" />
    </>
  );
}

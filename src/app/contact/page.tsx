import { Suspense } from 'react';
import type { Metadata } from 'next';
import { pageMeta, breadcrumbLd } from '@/lib/seo';
import ContactForm from '@/components/ContactForm';
import JsonLd from '@/components/JsonLd';
import { Button, ClientQuoteCarousel, PageHero, Section } from '@/components/v3';
import { HENRY } from '@/data';
import { BOOKING_URL } from '@/lib/booking';
import { COMPANY_ADDRESS_LINES, POSTAL_ADDRESS } from '@/lib/company';

/**
 * /contact — ported from V3 `Contact.dc.html`.
 *
 * The form is the existing ContactForm, unchanged: it already posts to
 * /api/contact with a honeypot, UTM capture, rate limiting and an auto-reply,
 * and it is the component the /estimate fix was modelled on. V3's own form is
 * a design mock with a `sent` boolean and no submit path.
 *
 * ⚠️ V3's "Where we are" block reads "Distributed team · headquartered in
 * India / Working across Asia & Europe" — the exact claim the register strips
 * (§0, team location). Replaced with Shimla, which is what the Organization
 * schema, the registered office and the open roles all already say.
 *
 * It now carries the full registered-office address rather than the locality
 * alone, and the ContactPage schema below carries the complete PostalAddress
 * rather than a locality-only one. This is the page a search engine reads
 * against the Google Business Profile listing: a partial address here and a
 * complete one in the sitewide Organization schema were two answers to one
 * question, on the same rendered page. Both now come from `lib/company.ts`.
 */

export const metadata: Metadata = pageMeta({
  title: "Contact — Tell Us What You're Building",
  description: 'Bring us the workflow, the channel, or the half-built thing that is stuck. We reply within one business day.',
  url: 'https://zasyasolutions.com/contact/',
});

const schema = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: 'Contact Zasya Solutions',
  url: 'https://zasyasolutions.com/contact/',
  mainEntity: {
    '@type': 'Organization',
    name: 'Zasya Solutions',
    email: 'hello@zasyasolutions.com',
    address: POSTAL_ADDRESS,
  },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={schema} />
      <JsonLd data={breadcrumbLd([{ name: 'Contact', url: 'https://zasyasolutions.com/contact/' }])} />

      <PageHero
        eyebrow="Contact"
        titleLines={['Tell us what', "you're building."]}
        accentFromLine={1}
        lede="Bring us the workflow, the channel, or the half-built thing that's stuck. We reply within one business day."
      />

      <Section>
        <div className="v3-contact">
          <div className="v3-contact-form" id="contact-form">
            <Suspense fallback={<div className="v3-form-loading" />}>
              <ContactForm />
            </Suspense>
            <p className="v3-contact-note">No lists, no sequences. A person reads it.</p>
          </div>

          <aside className="v3-contact-aside">
            <div className="v3-contact-item">
              <p className="v3-contact-label">Email</p>
              <p className="v3-contact-value">
                <a href="mailto:hello@zasyasolutions.com">hello@zasyasolutions.com</a>
              </p>
            </div>

            <div className="v3-contact-item">
              <p className="v3-contact-label">Where we are</p>
              <p className="v3-contact-value v3-contact-value--address">
                {COMPANY_ADDRESS_LINES.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </p>
              <p className="v3-contact-sub">Working with clients remotely across regions</p>
            </div>

            <div className="v3-contact-item">
              <p className="v3-contact-label">Response time</p>
              <p className="v3-contact-value">Within one business day</p>
            </div>

            <div className="v3-contact-item">
              <p className="v3-contact-label">Prefer a call?</p>
              <p className="v3-contact-sub">
                Pick a time and it is booked — 30 minutes, free, no commitment.
              </p>
              {/* The two doors on this page are the form beside it and this
                  button, and they must not be the same door. It linked to
                  `/contact` once (the page it is already on), then to
                  `#contact-form` (the form it is already beside) — both of which
                  answered "prefer a call?" with "fill in the form".

                  It opens the booking overlay now. The label says "instead"
                  because that is what it is: the alternative to the form, not a
                  second route into it. */}
              <Button href={BOOKING_URL} variant="out">
                Book a call instead
              </Button>
            </div>

            {/* One named client beside the booking button: the last thing read
                before choosing a door is someone who stayed ten years. */}
            <div className="v3-contact-item">
              <ClientQuoteCarousel clients={[HENRY]} variant="card" />
            </div>

            <div className="v3-contact-item">
              <p className="v3-contact-label">Creative production</p>
              <p className="v3-contact-sub">
                Video, motion, podcast and product-video work is handled by Zasya Media, our own
                division.
              </p>
              <a href="https://zasyamedia.com" target="_blank" rel="noopener" className="v3-credit">
                Zasya Media ↗
              </a>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}

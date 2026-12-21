import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import { Button, Section } from '@/components/v3';

/**
 * No canonical, and `robots: noindex`.
 *
 * A 404 must not claim a canonical URL — it would be claiming to be the page
 * that was asked for. What it was missing is the noindex: the HTTP 404 status is
 * enough for a crawler that reads it, but this file also inherited the ROOT
 * `openGraph` object wholesale (it sets none of its own), so a dead link pasted
 * into Slack or LinkedIn unfurled as the homepage card. `NOT_FOUND_META` is not
 * reused here because that constant carries the absolute title the dynamic
 * routes need, and this page has its own copy.
 */
export const metadata: Metadata = {
  title: '404 — Page Not Found',
  description: 'The page you are looking for does not exist.',
  robots: { index: false, follow: false },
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

      <Section>
        <div className="v3-prose">
          <p>
            It may have been moved, renamed, or never existed. If you followed a link that should
            work, let us know.
          </p>
        </div>
        <div className="v3-section-action">
          <Button href="/" variant="pri">
            Back to homepage
          </Button>
          <Button href="/services" variant="out" arrow={false}>
            Browse services
          </Button>
        </div>
      </Section>
    </>
  );
}

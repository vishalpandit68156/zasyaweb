import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import PageHero from '@/components/PageHero';
import CtaBlock from '@/components/CtaBlock';
import JsonLd from '@/components/JsonLd';
import {
  Button,
  HairlineCell,
  HairlineGrid,
  PhotoBand,
  ProcessCard,
  Section,
  SectionHeader,
} from '@/components/v3';
import { FOUNDATION_CHANSHAL } from '@/data/ownPhotos';

export const metadata: Metadata = pageMeta({
  title: 'Zasya Foundation — Social Impact',
  description: 'Zasya Foundation is the social-impact arm of Zasya Solutions: orphanages, old age homes, hospitals and community technology across Himachal Pradesh.',
  url: 'https://zasyasolutions.com/foundation/',
});

const SUPPORT_AREAS = [
  {
    n: '01',
    t: 'Orphanage Support',
    d: 'Regular visits, essential supplies, learning support, and activities for children who need care, encouragement, and consistent attention.',
  },
  {
    n: '02',
    t: 'Old Age Home Visits',
    d: 'Visits, companionship, care packages, and support for elderly residents who often need time, dignity, and human connection more than anything else.',
  },
  {
    n: '03',
    t: 'Hospital Aid',
    d: 'Helping patients and families with basic medical needs, treatment support, supplies, and practical assistance during difficult moments.',
  },
  {
    n: '04',
    t: 'Community Technology',
    d: 'Exploring and building community-focused tools like Sarathi and Smriti — systems that can help with volunteer coordination, local support, cultural reminders, family connection, and panchayat-level community participation.',
  },
  {
    n: '05',
    t: 'Volunteer Events',
    d: 'Encouraging Zasya team members to participate in local service activities, awareness drives, donation campaigns, and community-led initiatives across Himachal Pradesh.',
  },
];

const HOW_WE_WORK = [
  {
    n: '01',
    t: 'Practical help first',
    d: 'We focus on what is genuinely useful in the moment: supplies, support, coordination, or local participation.',
  },
  {
    n: '02',
    t: 'Local participation',
    d: 'We work with people, groups, and institutions in Himachal Pradesh to ensure support is grounded in real local context.',
  },
  {
    n: '03',
    t: 'Consistency over one-time activity',
    d: 'We want the Foundation to become a long-term habit of responsibility inside Zasya, not a one-off campaign.',
  },
];

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://zasyasolutions.com/' },
    { '@type': 'ListItem', position: 2, name: 'Foundation', item: 'https://zasyasolutions.com/foundation/' },
  ],
};

const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Zasya Foundation | Social Impact Initiative by Zasya Solutions',
  description: 'Zasya Foundation is the social-impact initiative of Zasya Solutions, supporting communities across Himachal Pradesh through practical, volunteer-led work.',
  url: 'https://zasyasolutions.com/foundation/',
  publisher: { '@type': 'Organization', name: 'Zasya Solutions', url: 'https://zasyasolutions.com' },
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Zasya Solutions',
  url: 'https://zasyasolutions.com',
  subOrganization: {
    '@type': 'Organization',
    name: 'Zasya Foundation',
    url: 'https://zasyafoundation.org/',
  },
};

export default function FoundationPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={webPageSchema} />
      <JsonLd data={organizationSchema} />

      {/* Centred, with the picture directly under the line — the same shape
          /team takes, and the same one /email-marketing-agency uses for its
          walkthrough. `belowBody` closes the centred 1000px measure and runs
          the photograph at the hero's full width on the hero's own `.v3-field`,
          so there is no second ground for it to meet at a seam.

          The lede is short here on purpose. The long paragraph this page opened
          with reads fine left-aligned in a `single` hero and badly centred over
          eight lines above a picture; the detail it carried is not lost — it is
          the "Why we started" and "What we support" sections immediately below,
          which is where it belonged. */}
      <PageHero
        eyebrow="Zasya Foundation"
        title="Aligning work with intent."
        sub="Zasya Solutions builds technology for businesses. Zasya Foundation is how we show up for the people and communities around us in Himachal Pradesh."
        variant="centred"
        h1MaxCh={22}
        belowBody={<PhotoBand photo={FOUNDATION_CHANSHAL} variant="foundation" bare sizes="(max-width: 1080px) 100vw, 1330px" />}
      />

      <Section>
        <div className="v3-twoup" data-r="two">
          <SectionHeader eyebrow="Why we started" title="Making responsibility more intentional." titleMaxCh={26} />
          <div className="v3-prose">
            <p>
              Zasya was built from Shimla with the belief that meaningful work can begin from anywhere. Over the years, as our team and business grew, we also felt a stronger responsibility toward the people and communities around us.
            </p>
            <p>
              Zasya Foundation was created to make that responsibility more intentional, not as a one-time activity, but as a long-term commitment to show up where help is needed.
            </p>
            <p>
              For us, giving back is not separate from our work. It is part of the reason we want to keep growing with the right intent.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="tint">
        <SectionHeader
          eyebrow="What we support"
          title="Focus areas we want to serve consistently."
          lede="Our work will keep evolving, but these are the areas where we want to begin with consistency and practical contribution."
          titleMaxCh={26}
          ledeMaxCh={62}
        />
        <HairlineGrid cols={3}>
          {SUPPORT_AREAS.map((area) => (
            <HairlineCell key={area.t}>
              <ProcessCard index={area.n} title={area.t} body={area.d} />
            </HairlineCell>
          ))}
        </HairlineGrid>
      </Section>

      <Section>
        <div className="v3-twoup" data-r="two">
          <SectionHeader eyebrow="Technology for community" title="Using our strongest skill for local impact." titleMaxCh={26} />
          <div className="v3-prose">
            <p>
              Our strongest skill is building systems. Through Zasya Foundation, we want to use that skill for local communities too.
            </p>
            <p>
              That may include tools for volunteer coordination, panchayat-level support, local artisan visibility, family reminders, cultural events, donation tracking, or connecting people who need help with people who can offer it.
            </p>
            <blockquote className="v3-video-quote">
              Technology cannot replace compassion, but it can help organize it better.
            </blockquote>
            <p className="v3-legal-n">Core belief</p>
          </div>
        </div>
      </Section>

      <Section tone="tint">
        <SectionHeader
          eyebrow="How we work"
          title="Practical help, local participation, and long-term consistency."
          lede="Sometimes support means supplies. Sometimes it means time. Sometimes it means helping organize people, information, or technology around a community need."
          titleMaxCh={26}
          ledeMaxCh={62}
        />
        <HairlineGrid cols={3}>
          {HOW_WE_WORK.map((item) => (
            <HairlineCell key={item.n}>
              <ProcessCard index={item.n} title={item.t} body={item.d} />
            </HairlineCell>
          ))}
        </HairlineGrid>
        <div className="v3-prose v3-foundation-close">
          <p>
            We do not want the Foundation to become only a donation page. We want it to become a habit of responsibility inside Zasya.
          </p>
        </div>
      </Section>

      <Section>
        <SectionHeader
          eyebrow="Recent initiatives"
          title="Recent activities are published on our main website."
          lede="Visit our main website to view our recent activities and updates from Foundation initiatives."
          titleMaxCh={26}
          ledeMaxCh={62}
        />
        <div className="v3-section-action">
          <Button href="https://zasyafoundation.org/" variant="out" arrow="↗">
            Visit our main website to view recent activities
          </Button>
        </div>
      </Section>

      <Section tone="dark">
        <figure className="v3-quote">
          <p className="v3-quote-text">
            &ldquo;Technology is our craft. Impact is our intent. If all we leave behind is code and revenue, we&rsquo;ve missed the point.&rdquo;
          </p>
          <figcaption className="v3-quote-by">
            <span>&mdash; Zasya, on why we build</span>
          </figcaption>
        </figure>
      </Section>

      <CtaBlock
        heading="Want to collaborate with Zasya Foundation?"
        body="If you know an orphanage, old age home, hospital, school, local group, or community initiative in Himachal Pradesh that needs support, we would be glad to hear from you."
        primaryLabel="Visit Zasya Foundation"
        primaryUrl="https://zasyafoundation.org/"
        secondaryLabel="Suggest an initiative"
        secondaryUrl="https://zasyafoundation.org/community-support"
        trustText="Local initiatives · Volunteer participation · Practical support"
      />

    </>
  );
}

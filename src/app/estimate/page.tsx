import type { Metadata } from 'next';
import { breadcrumbLd, pageMeta } from '@/lib/seo';
import { Suspense } from 'react';
import JsonLd from '@/components/JsonLd';
import RoadmapEstimator from '@/components/RoadmapEstimator';
import {
  Button,
  DetailHero,
  HairlineCell,
  HairlineGrid,
  ProcessCard,
  Section,
  SectionHeader,
} from '@/components/v3';

export const metadata: Metadata = pageMeta({
  title: 'Project Roadmap Estimator',
  description: 'Select the modules you need and get a practical starting plan for your MVP, SaaS, AI workflow, automation, ecommerce, or website project. No signup needed.',
  url: 'https://zasyasolutions.com/estimate/',
});

/**
 * /estimate — the artboard and this route are DIFFERENT PAGES, and that is the
 * scoping fact to read first.
 *
 * `Estimate.dc.html` draws a "tell us what is stuck, one engineer will come
 * back with a number" page: a hero, a three-step explainer, and a proof band.
 * There is no interactive estimator anywhere in it. This route is a five-step
 * self-serve calculator. So the drawing cannot be ported over the top of it.
 *
 * What is ported: the hero note, the second hero button, the "How the estimate
 * works" band and the proof band — the frame. What is kept: the tool, and this
 * page's own h1 and lede, because the drawn ones describe a contact page
 * ("Tell us what is stuck. We will tell you plainly what it takes.") and
 * AGENTS.md's rule is to port the layout and take the words from the data.
 *
 * TWO DRAWN STRINGS ARE NOT PORTED, both unsourced claims:
 *   - `Three steps, about a week.` (:40) — a delivery-time claim with no row in
 *     00-claims-register.md. doc/services-audit.md §6 struck `Weeks 2–3` and
 *     `Weeks 4–6` on exactly this reasoning. Ships as "Three steps."
 *   - `That has happened more than once.` (:68) — a frequency claim about our
 *     own sales record, the same class as "We refuse this work more often than
 *     we sell it", which §6 also refused. The sentence before it is posture,
 *     not a claim, and ships.
 *
 * The drawn proof band's left cell is an `<image-slot>`. Every asset slot on
 * this site is empty and AGENTS.md is explicit that a grey placeholder box is
 * disqualifying, so the band ships text-only rather than gated on a file that
 * does not exist. The drawn "In production" eyebrow goes with the image — with
 * no screenshot it has no referent — so the band's eyebrow names what it is.
 */

const STEPS = [
  {
    n: '01',
    t: 'You tell us what is stuck',
    d: 'A call, a doc, or a screen recording. Whatever is quickest for you.',
  },
  {
    n: '02',
    t: 'We map the gap',
    d: 'Where value leaks, what is worth connecting, and what we would refuse to build.',
  },
  {
    n: '03',
    t: 'You get the estimate',
    d: 'Scope, sequence and cost — plus what we would ship first to prove it.',
  },
];

export default function EstimatePage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Project Roadmap Estimator',
    description:
      'A self-serve estimator that turns a project type, stage and module selection into a starting scope, sequence and range.',
    url: 'https://zasyasolutions.com/estimate/',
    isPartOf: { '@type': 'WebSite', url: 'https://zasyasolutions.com/' },
  };

  return (
    <>
      <JsonLd data={schema} />
      <JsonLd data={breadcrumbLd([{ name: 'Estimate', url: 'https://zasyasolutions.com/estimate/' }])} />

      <DetailHero
        eyebrow="Scope, price and timeline"
        title={<>Estimate your first <em>build milestone</em></>}
        sub="Get a practical starting range for budget and timeline based on your project type, stage, and required modules. Built for planning, not vanity pricing."
        secondaryHref="/case-studies"
        secondaryLabel="See related work"
        /* Estimate.dc.html:34. The first three terms are already the shipped
           CtaBlock defaults — doc/services-audit.md §6 cleared them as safe to
           carry — and the fourth is a staffing posture, not a metric. It agrees
           with the /how-we-work lede, which already says "not an account
           manager relaying messages". */
        note="30 min · free · no commitment · one engineer, not an account manager"
      />

      {/* Estimate.dc.html:37-59. Tint, so it alternates off the white tool band
          below it: ink → tint → white → tint. */}
      <Section tone="tint">
        <SectionHeader
          eyebrow="How the estimate works"
          title="Three steps."
          titleMaxCh={22}
        />
        <HairlineGrid cols={3}>
          {STEPS.map((s) => (
            <HairlineCell key={s.n}>
              <ProcessCard index={s.n} title={s.t} body={s.d} />
            </HairlineCell>
          ))}
        </HairlineGrid>
      </Section>

      {/* The estimator carries its own shell and padding (`v3-est-shell`), so
          this is a bare section rather than a `<Section>`, which would nest a
          second `v3-shell` inside it. It paints no background, so it is the
          white band between the two tint ones. `.section-sm` was the last
          reference to the legacy globals.css layer.

          `v3-section--light` is carried as a MARKER: white is the absence of a
          ground, so it paints nothing here, and the estimator contains none of
          the three descendants that class does style (.v3-eyebrow,
          .v3-pill--dim, .v3-pill--accent) — verified, not assumed. Without it
          this band is invisible to any metre check that reads section classes
          and /estimate reads as tint → tint with a hole in the middle. */}
      <section className="v3-est-section v3-section--light">
        <Suspense fallback={<div className="v3-form-loading" />}>
          <RoadmapEstimator embedded />
        </Suspense>
      </section>

      {/* Estimate.dc.html:60-71, text-only — see the header comment. */}
      <Section tone="tint">
        <SectionHeader
          eyebrow="Before you book"
          title="If we do not think the work is worth doing, we will say so on the call."
          titleMaxCh={30}
        />
        <div className="v3-section-action">
          <Button href="/case-studies" variant="out">
            Read the case studies
          </Button>
        </div>
      </Section>
    </>
  );
}

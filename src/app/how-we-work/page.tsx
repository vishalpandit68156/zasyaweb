import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMeta, breadcrumbLd } from '@/lib/seo';
import { HOW_WE_WORK } from '@/data';
import JsonLd from '@/components/JsonLd';
import { Button, HairlineCell, HairlineGrid, PageHero, ProcessArtwork, ProcessCard, Section, SectionHeader } from '@/components/v3';
import { BOOKING_LABEL, BOOKING_URL } from '@/lib/booking';

/**
 * /how-we-work — ported from V3 `HowWeWork.dc.html`.
 *
 * Steps come from HOW_WE_WORK rather than V3's markup, which carries its own
 * slightly different wording for the same six. One data source means the
 * homepage's process section and this page cannot drift apart.
 *
 * V3's lede says the process is "shaped by a decade of shipping". Year counts
 * are stripped site-wide (register §0) — they need editing every January to
 * stay true, and "a decade" was one of the four ways the company's age was
 * being stated.
 *
 * V4 (`HowWeWork.dc.html`, 2026-08-31) adds two things: the ascending-ladder
 * artwork in the hero, and the "Who you actually work with" band. The ladder's
 * rung labels are `HOW_WE_WORK` — the artwork draws the same six steps the
 * cards below it do, from the same array, so they cannot drift.
 */

export const metadata: Metadata = pageMeta({
  title: 'How We Work — Audit, Build, Measure',
  description: 'A practical six-step process built to create value early and compound it — each step with a clear end state.',
  url: 'https://zasyasolutions.com/how-we-work/',
});

const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How Zasya Solutions delivers an engagement',
  step: HOW_WE_WORK.map((s, i) => ({
    '@type': 'HowToStep',
    position: i + 1,
    name: s.t,
    text: s.d,
  })),
};

/**
 * The three principles behind the engagement model. Local to this page rather
 * than in `src/data/index.ts`: nothing else renders them, and the content spine
 * is for records other surfaces resolve by name.
 */
const WORKING_WITH_US = [
  {
    n: '01',
    t: 'One owner, not a queue',
    d: 'Your success manager owns scope, the weekly rhythm and escalation. You always know who to call, and they always know the state of the build without asking someone else.',
  },
  {
    n: '02',
    t: 'We build what was asked, and flag a shorter route',
    d: 'The brief gets delivered. But if a cheaper route reaches the same outcome, you hear it before we start, in writing, with the trade-off named. Deciding stays yours.',
  },
  {
    n: '03',
    t: 'Ideas you did not ask for',
    d: 'Working inside your systems, we see things you cannot from the outside. Those go on a list with an estimate and a reason — separately priced, easy to refuse, never quietly added.',
  },
];

const WEEKLY_RHYTHM = [
  'One demo of working software, not a status update',
  'One written note: what moved, what is blocked, what we decided',
  'A running decision log, so a choice made in week two is still explainable in week ten',
  'A named owner on our side who answers the same day',
];

export default function HowWeWorkPage() {
  return (
    <>
      <JsonLd data={howToSchema} />
      <JsonLd data={breadcrumbLd([{ name: 'How We Work', url: 'https://zasyasolutions.com/how-we-work/' }])} />

      <PageHero
        eyebrow="How we work"
        titleLines={['Audit, architect, build,', 'automate, measure, improve.']}
        accentFromLine={1}
        lede="A practical six-step process built to create value early and compound it — shaped by shipping real systems into real businesses."
        variant="split"
        grid="art"
        h1MaxCh={22}
        actions={
          <>
            <Button href={BOOKING_URL} variant="pri">
              {BOOKING_LABEL}
            </Button>
            <Button href="/solutions" variant="ghost" arrow={false}>
              See solutions
            </Button>
          </>
        }
        aside={<ProcessArtwork steps={HOW_WE_WORK.map((step) => step.t)} />}
      />

      {/* ONE band, not two. This used to be a 3-col card grid of `step.d`
          followed by a tinted "What each step actually produces." rail of
          `step.long` — the same six steps, twice, back to back. The two copies
          were not complementary either: step 04's short and long both open "We
          add AI and automation... we say plainly where simple automation beats
          AI", so the second band read as the first one restated at length.

          The rail is what survived rather than the grid: `long` runs 60-70 words
          a step, which sets badly in a three-up card and reads well against a
          numbered rail — and the rail is the same ladder the hero artwork draws
          from this same array.

          `step.d` is still live; the homepage process strip renders it. */}
      <Section>
        <SectionHeader
          eyebrow="The process"
          title="Six steps, each with a clear end state."
          lede="No step finishes on a status update. Each one ends with something you can hold — a written diagnosis, an agreed architecture, working software, a dashboard, a runbook."
          titleMaxCh={22}
          ledeMaxCh={64}
        />
        <div className="v3-steps">
          {HOW_WE_WORK.map((step) => (
            <article key={step.n} className="v3-step">
              <div className="v3-step-rail">
                <span className="v3-step-n">{step.n}</span>
              </div>
              <div>
                <h3 className="v3-step-title">{step.t}</h3>
                <p className="v3-step-long">{step.long}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="v3-graduation-note">
          Zasya Solutions is one of three brands in one group. <Link href="/about/">Read the group story →</Link>
        </p>
      </Section>

      {/* V4's "Who you actually work with". The three principles and the weekly
          rhythm are the delivery model, not a claim about outcomes — no figure
          appears here, and none may be added without a register row. */}
      <Section tone="deep">
        <SectionHeader
          eyebrow="Who you actually work with"
          dot
          title="A dedicated success manager, and engineers who think past the ticket."
          lede="Every engagement gets one named person who owns the relationship end to end — not an account manager relaying messages between you and a delivery team. They sit in the same reviews as the engineers, so nothing is lost in translation and nobody has to explain the project twice."
          tone="dark"
          titleMaxCh={26}
          ledeMaxCh={72}
        />
        <HairlineGrid cols={3} tone="dark">
          {WORKING_WITH_US.map((principle) => (
            <HairlineCell key={principle.n} bg="ink2">
              <ProcessCard index={principle.n} title={principle.t} body={principle.d} tone="dark" />
            </HairlineCell>
          ))}
        </HairlineGrid>

        <div className="v3-rhythm">
          <div>
            <span className="v3-eyebrow">What that looks like weekly</span>
            <p className="v3-rhythm-lede">A rhythm you can plan around, from the first week to handover.</p>
          </div>
          {/* `.v3-built-list` is the dark square-bullet list; reused rather
              than cloned, since a fourth near-identical list class is exactly
              the second token layer the styling notes forbid. */}
          <ul className="v3-built-list">
            {WEEKLY_RHYTHM.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      </Section>
    </>
  );
}

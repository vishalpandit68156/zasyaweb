import Image from 'next/image';
import type { Metadata } from 'next';
import { pageMeta, breadcrumbLd } from '@/lib/seo';
import { FOLIORIPPLE_PORTAL } from '@/data';
import { getTeam, type TeamMember } from '@/lib/folioripple';
import JsonLd from '@/components/JsonLd';
import Link from 'next/link';
import { Button, PageHero, PhotoBand, Section, SectionHeader } from '@/components/v3';
import { TEAM_GROUP } from '@/data/ownPhotos';
import { BOOKING_LABEL, BOOKING_URL } from '@/lib/booking';

/**
 * /team — ported from V3 `Team.dc.html`.
 *
 * ⚠️ V3's team page is six invented people. "Ritesh Kumar, Founder & CEO",
 * "Anita Sharma, Head of Engineering — previously led platform at a major
 * fintech", and four more, each with a title and a biography. None of them
 * work here. They are design placeholders, and shipping them would have
 * fabricated a leadership team.
 *
 * The roster is the FolioRipple team API (src/lib/folioripple.ts) — our own
 * product, and where the company's people and hiring already live. Kept on
 * this domain as well as there, deliberately: real faces are the strongest
 * honest asset the site has, and that is worth having on a page we control and
 * that ranks for our own name.
 *
 * The API is the only source, groups included: each section is a FolioRipple
 * group — its name is the eyebrow, its description the heading, and its order
 * set there. Regrouping someone, or adding a group, is a FolioRipple edit, not
 * a code change.
 *
 * src/data/team.json remains only as an outage fallback — an empty team page is
 * worse than a stale one. Delete it and the fallback in folioripple.ts once the
 * FolioRipple roster is complete. Its photos are repo-local under
 * /public/assets/team; they used to hotlink zasyasolutions.com/wp-content, the
 * domain this site takes over, so every face would have 404'd at cutover.
 */

export const metadata: Metadata = pageMeta({
  title: 'Team — Senior People Who Own the Outcome',
  description: 'No bench, no handoffs. The people who scope your work are the people who ship it — meet the team across engineering, design, growth, QA and delivery.',
  url: 'https://zasyasolutions.com/team/',
});

/**
 * Section heading for a group with no description on FolioRipple, and for the
 * trailing "Team" section of ungrouped people. Repeating the group name as its
 * own title reads like a placeholder.
 */
const DEFAULT_GROUP_DESC = 'The people who scope your work are the people who ship it.';

/** Initials, so a member without a photo is still a person and not a gap. */
function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

function Portrait({ member }: { member: TeamMember }) {
  if (!member.photo) {
    return (
      <div className="v3-person-photo v3-person-photo--initials" aria-hidden="true">
        <span>{initials(member.name)}</span>
      </div>
    );
  }
  return (
    <div className="v3-person-photo">
      <Image
        src={member.photo}
        alt={member.name}
        width={320}
        height={320}
        sizes="(max-width: 720px) 45vw, 220px"
      />
    </div>
  );
}

export default async function TeamPage() {
  const { groups } = await getTeam();
  const everyone = groups.flatMap((g) => g.members);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Zasya Solutions',
    url: 'https://zasyasolutions.com',
    // `url` and `image` are emitted only where FolioRipple actually has them.
    // The row already links the profile, so the entity graph should say so
    // rather than leaving each Person a bare name + title with no identity.
    employee: everyone.map((m) => ({
      '@type': 'Person',
      name: m.name,
      jobTitle: m.role,
      ...(m.profile ? { url: m.profile } : {}),
      ...(m.photo ? { image: m.photo } : {}),
    })),
  };

  return (
    <>
      <JsonLd data={schema} />
      <JsonLd data={breadcrumbLd([{ name: 'Team', url: 'https://zasyasolutions.com/team/' }])} />

      {/* SPLIT, SO THE PICTURE IS THE HERO RATHER THAN A BAND UNDER IT.
          It started as a separate `.v3-photoband` section below this hero and
          read as a photograph pasted onto the page — its own ink slab met the
          hero's ink at a seam, and the picture sat inside that slab as a
          rectangle. In the `aside` there is no second ground to meet: the
          hero's own `.v3-field` is what the edges dissolve into, which is what
          the treatment wanted all along.

          `data-r="split"` folds to one column at 1080 (v3.css:8235) and `aside`
          is the second child, so on a phone the picture lands as the second
          row, under the heading and the buttons.

          `bare` drops the band's slab, padding and bloom pair — the field is
          already painting all three. See `.v3-photoband--bare` in v3.css.

          ⚠️ `priority` STAYS OFF even though this is now in the first viewport.
          The h1 is the LCP element here and a preload on a ~570px-wide picture
          competes with the webfont that paints it. Revisit only with a
          measurement, not a guess. */}
      <PageHero
        variant="centred"
        h1MaxCh={22}
        titleLines={['Senior people who', 'own the outcome.']}
        accentFromLine={1}
        lede="No bench, no handoffs. The people who scope your work are the people who ship it."
        actions={
          <>
            <Button href={BOOKING_URL} variant="pri">
              {BOOKING_LABEL}
            </Button>
            <Button href="/careers" variant="ghost" arrow={false}>
              Join us
            </Button>
          </>
        }
        /* ⚠️ `belowBody`, NOT `aside` AND NOT A BAND UNDERNEATH — and the reason
           is the photograph itself. This is twenty-eight people in three rows.
           In a `split` aside it gets 0.84 of the shell, about 530px, and every
           face lands around twenty pixels; as a separate section below the hero
           it was capped at 1020px AND met the hero's ink at a seam. `belowBody`
           is the /email-marketing-agency walkthrough's slot: it closes the centred
           1000px measure and runs a sibling at the hero's full 1330px, so the
           picture gets the widest frame on the page and still sits inside the
           hero's own `.v3-field`. Nothing to seam against, and the faces are
           two and a half times the size they were in the aside.

           `bare` drops the band's slab, padding and bloom pair — the field is
           already painting all three. See `.v3-photoband--bare` in v3.css. */
        belowBody={
          <PhotoBand
            photo={TEAM_GROUP}
            variant="team"
            bare
            sizes="(max-width: 1080px) 100vw, 1330px"
          />
        }
      />

      {groups.map((group, gi) => (
        <Section key={group.group} tone={gi % 2 === 0 ? 'light' : 'tint'}>
          <SectionHeader eyebrow={group.group} title={group.desc ?? DEFAULT_GROUP_DESC} titleMaxCh={26} />
          <ul className="v3-people">
            {group.members.map((member) => (
              <li key={member.name} className="v3-person">
                {member.profile ? (
                  <a href={member.profile} target="_blank" rel="noopener noreferrer" className="v3-person-link">
                    <Portrait member={member} />
                    <p className="v3-person-name">{member.name}</p>
                    <p className="v3-person-role">{member.role}</p>
                  </a>
                ) : (
                  <>
                    <Portrait member={member} />
                    <p className="v3-person-name">{member.name}</p>
                    <p className="v3-person-role">{member.role}</p>
                  </>
                )}
              </li>
            ))}
          </ul>
        </Section>
      ))}

      <Section tone="deep">
        <div className="v3-portal v3-portal--dark">
          <div>
            <p className="v3-portal-label">The team, on our own software</p>
            <p className="v3-portal-body">
              Everyone here also keeps a profile on{' '}
              <Link href={FOLIORIPPLE_PORTAL.productHref}>{FOLIORIPPLE_PORTAL.product}</Link> — the
              portfolio and career-page product we built. Our own team and hiring run on it, which
              is the shortest honest answer to whether we would use what we sell.
              <br />
              <Link href="/about/">Why we exist, and the group behind it →</Link>
            </p>
          </div>
          <div className="v3-portal-actions">
            <a href={FOLIORIPPLE_PORTAL.team} target="_blank" rel="noopener noreferrer" data-btn="pri">
              View the team on FolioRipple <em>↗</em>
            </a>
            <a href={FOLIORIPPLE_PORTAL.careers} target="_blank" rel="noopener noreferrer" data-btn="ghost">
              Open roles &amp; apply <em>↗</em>
            </a>
          </div>
        </div>
      </Section>
    </>
  );
}

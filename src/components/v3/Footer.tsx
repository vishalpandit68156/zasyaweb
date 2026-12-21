import Link from 'next/link';
import { ABOUT_GROUP_LINE } from '@/data/about';
import { SOCIAL_LINKS } from '@/data';
import { FOOTER_LEGAL, FOOTER_MORE_COLUMNS, FOOTER_STEP_COLUMNS, type FooterColumnData } from '@/data/navigation';
import { Button, LogoLockup } from './index';
import FooterCtaGate from './FooterCtaGate';
import { BOOKING_LABEL, BOOKING_URL } from '@/lib/booking';

/**
 * V3 footer.
 *
 * Ported from `SiteFooter.dc.html` with four defects fixed:
 *
 * 1. **The legal links were placeholders.** Privacy, Terms *and* LinkedIn all
 *    pointed at `Contact.dc.html`. They now point at the real routes.
 * 2. **`© 2026` was hardcoded**, so the footer would have been wrong from
 *    1 January. Computed.
 * 3. **The CTA had two conflicting default strings** — the declared prop
 *    default said "where value is hiding in your stack", the `??` fallback
 *    said "where value is leaking in your ecosystem". Which one rendered
 *    depended on whether the editor had materialized the default. Resolved to
 *    the ecosystem wording, which is the positioning.
 * 4. **Its link columns disagreed with the nav's** — the footer dropped DevOps
 *    & Reliability and API Integrations, and listed solution slugs that do not
 *    exist on this site. Columns now render real routes.
 *
 * ── The lists are GENERATED, and that is the fifth fix (2026-08-20) ─────────
 *
 * The columns above used to be hand-written arrays of six. Six of nine
 * solutions and six of seventeen services, which meant `mvp-to-platform`,
 * `crm-lead-automation` and `internal-tools-dashboards` were reachable from
 * nowhere in the footer at all — and `mvp-to-platform` is the page that just
 * stopped being aspirational (three paid client builds behind it; see
 * `../../zasya-strategy/12-positioning-and-site-direction.md` §4).
 *
 * THIS COMPANY HAS PAID FOR THIS EXACT MISTAKE TWICE ALREADY. `Nav.tsx` had a
 * `SOLUTIONS.slice(0, 6)` that hid three solutions, and `services/page.tsx`
 * kept a local `DISCIPLINES` array of eleven that left ten real service pages
 * unreachable from their own index. Both were fixed. A hand-curated six in the
 * footer is the same bug wearing different clothes: it does not look broken,
 * it just quietly stops listing things.
 *
 * So: solutions render from `SOLUTIONS`, services from `SERVICES` grouped by
 * `SERVICE_PILLARS`. A new entry in the data spine becomes reachable with no
 * copy hunt. **Titles come from the data**, never re-labeled here — the site's
 * own name for a thing is the only name for it.
 *
 * Seventeen services do not fit in a 1fr column next to a six-item Company
 * list, so they get their own full-width band below the main grid, grouped four
 * ways. That keeps every service one click away and the grid balanced.
 */

/*
 * ── Columns follow the four steps (T-28776) ─────────────────────────────────
 *
 * Build · Connect · Automate · Grow, then a band of Company, Explore, Industries
 * and Solutions. The links live in `@/data/navigation`, shared with the nav and
 * the home page, and every title is resolved from the record it opens. All live
 * services sit under a step, so none was orphaned by dropping the old
 * pillar-grouped band; the six live solution pages keep their own column.
 *
 * The earlier columns were generated from SERVICES / SOLUTIONS for the reason
 * recorded in the 2026-08-20 history: a hand-curated list quietly stops listing
 * things. The step mapping is hand-curated, so `tests/homeNav.test.ts` fails if
 * any live service is missing from the footer.
 */

/**
 * Brand glyphs for the social row, keyed by `SocialLink.icon`.
 *
 * Inlined rather than pulled from an icon package: five paths is less weight
 * than any dependency that ships them, and the site has no icon library to
 * borrow from. Paths are Font Awesome 6 brands (CC BY 4.0), the same source
 * the WordPress footer renders — except `x`, which is FA's current X mark
 * rather than the retired bird that footer still shows.
 *
 * Each entry carries its own viewBox: the brand marks are not all square, and
 * forcing one box distorts them (YouTube is 576 wide, LinkedIn/Instagram 448).
 */
const ICONS: Record<string, { viewBox: string; path: string }> = {
  linkedin: {
    viewBox: '0 0 448 512',
    path: 'M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z',
  },
  x: {
    viewBox: '0 0 512 512',
    path: 'M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z',
  },
  instagram: {
    viewBox: '0 0 448 512',
    path: 'M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z',
  },
  facebook: {
    viewBox: '0 0 512 512',
    path: 'M504 256C504 119 393 8 256 8S8 119 8 256c0 123.78 90.69 226.38 209.25 245V327.69h-63V256h63v-54.64c0-62.15 37-96.48 93.67-96.48 27.14 0 55.52 4.84 55.52 4.84v61h-31.28c-30.8 0-40.41 19.12-40.41 38.73V256h68.78l-11 71.69h-57.78V501C413.31 482.38 504 379.78 504 256z',
  },
  youtube: {
    viewBox: '0 0 576 512',
    path: 'M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z',
  },
};

/**
 * The five company profiles, in the brand column under the CTA button.
 *
 * Not in `.v3-foot-bottom` beside Privacy/Terms: that row is legal fine print
 * at 11px mono, and the LinkedIn text link that used to sit there read as one
 * more policy page. Profiles belong with the brand.
 *
 * The links carry no visible text, so each gets a `.v3-sr-only` label — an icon
 * with `aria-hidden` and nothing else is an anchor a screen reader announces
 * as "link" and no more.
 */
function SocialRow() {
  return (
    <div className="v3-foot-social">
      {SOCIAL_LINKS.map((social) => {
        const icon = ICONS[social.icon];
        return (
          <a
            key={social.href}
            href={social.href}
            target="_blank"
            rel="noopener"
            className="v3-foot-soc"
            title={social.label}
          >
            <span className="v3-sr-only">{social.label}</span>
            <svg viewBox={icon.viewBox} aria-hidden="true" focusable="false">
              <path d={icon.path} fill="currentColor" />
            </svg>
          </a>
        );
      })}
    </div>
  );
}

function FooterColumn({ column }: { column: FooterColumnData }) {
  return (
    <div className="v3-foot-col">
      <p className="v3-foot-head">{column.heading}</p>
      <div className="v3-foot-links">
        {column.links.map((link) =>
          link.external ? (
            <a key={link.href} href={link.href} data-fl target="_blank" rel="noopener">
              {link.title} ↗
            </a>
          ) : (
            <Link key={link.href} href={link.href} data-fl>
              {link.title}
            </Link>
          ),
        )}
      </div>
    </div>
  );
}

/**
 * One card in the "Zasya family" band.
 *
 * Not `GridCellLink`. That component is the site's generic hairline card and
 * six other pages use it; the family cards are a size up (Archivo 900/21px
 * over a 13.5/23 description rather than 800/18px over 11.5px mono), so
 * borrowing it meant rendering the sister brands at caption scale.
 *
 * No `href` marks the brand you are already looking at: it renders a `<span>`
 * rather than an anchor, so the hover — which is scoped to `a.v3-famcell` —
 * cannot reach it, and it wears the accent ground and the green kicker. The
 * shipped version used a `<div data-celld>`, which lit up on hover while going
 * nowhere.
 */
function FamilyCell({
  href,
  accentWord,
  body,
  kicker,
  ownMark = false,
}: {
  /** Omit for the current brand — renders inert and accent-tinted. */
  href?: string;
  accentWord: { text: string; color: string };
  body: string;
  kicker: string;
  /** Foundation has its own mark file rather than a tint of the Zasya mask. */
  ownMark?: boolean;
}) {
  const here = !href;
  const inner = (
    <>
      {/* Title and kicker share a row, with the kicker pushed right — the
          artboard does not stack them. */}
      <div className="v3-famcell-head">
        <h3 className="v3-famcell-title">
          <span
            className={`v3-famcell-mark${ownMark ? ' v3-famcell-mark--img' : ''}`}
            style={ownMark ? undefined : { background: accentWord.color }}
            aria-hidden="true"
          />
          Zasya<span style={{ color: accentWord.color }}> {accentWord.text}</span>
        </h3>
        <span className={`v3-famcell-kicker${here ? ' v3-famcell-kicker--here' : ''}`}>{kicker}</span>
      </div>
      <p className="v3-famcell-body">{body}</p>
    </>
  );

  if (here) {
    return <span className="v3-famcell v3-famcell--here">{inner}</span>;
  }
  return (
    <a href={href} target="_blank" rel="noopener" className="v3-famcell">
      {inner}
    </a>
  );
}

export default function V3Footer({
  showCta = true,
  ctaTitle = "Let's find where value is leaking in your systems.",
  ctaBody = "Bring us the workflow, the channel, or the half-built thing that's stuck. In 30 minutes we'll tell you plainly which parts should connect, where intelligence pays back — and what it takes to ship.",
}: {
  showCta?: boolean;
  ctaTitle?: string;
  ctaBody?: string;
}) {
  const year = new Date().getFullYear();

  return (
    <div className="v3">
      {/* Suppressed on the seven routes that render their own <CtaBlock>, so a
          detail page does not end with two "Start a conversation" bands. See
          FooterCtaGate.tsx. */}
      {showCta && (
        <FooterCtaGate>
        <section className="v3-cta">
          <div data-r="split" className="v3-cta-inner">
            <div>
              <span className="v3-cta-eyebrow">Start a conversation</span>
              <h2 className="v3-cta-title">{ctaTitle}</h2>
              <p className="v3-cta-body">{ctaBody}</p>
            </div>
            <div data-r="ctabtns" className="v3-cta-actions">
              <Button href={BOOKING_URL} variant="plain" className="v3-cta-primary">
                {BOOKING_LABEL}
              </Button>
              <Button href="/ecosystem/" variant="plain" arrow={false} className="v3-cta-secondary">
                Explore the ecosystem
              </Button>
              <span className="v3-cta-note">30 min · free · no commitment</span>
            </div>
          </div>
        </section>
        </FooterCtaGate>
      )}

      <footer className="v3-foot">
        <div className="v3-foot-grid" data-r="c4">
          <div className="v3-foot-brand">
            {/* href, or LogoLockup renders a plain <span> — see Primitives.tsx.
                The nav's logo has always gone home; the footer's silently did
                not, which is the one place every visitor expects it to. */}
            <LogoLockup href="/" width={190} />
            <p className="v3-foot-copy">
              Build, Connect, Automate, Grow. We build and connect your systems, automate the manual work
              and help you grow.
            </p>
            <Button href={BOOKING_URL} variant="pri" size="sm">
              {BOOKING_LABEL}
            </Button>
            <SocialRow />
          </div>

          {FOOTER_STEP_COLUMNS.map((column) => (
            <FooterColumn key={column.id} column={column} />
          ))}
        </div>

        {/* Company, Explore and the two indexes, in the band the services used to
            have. Same hairline treatment, a size down from the step columns. */}
        <div className="v3-foot-services">
          <div className="v3-foot-services-grid">
            {FOOTER_MORE_COLUMNS.map((column) => (
              <div key={column.id} className="v3-foot-col">
                <p className="v3-foot-subhead">
                  {column.href ? (
                    <Link href={column.href} data-fl>
                      {column.heading}
                    </Link>
                  ) : (
                    column.heading
                  )}
                </p>
                <div className="v3-foot-links">
                  {column.links.map((link) => (
                    <Link key={link.href} href={link.href} data-fl>
                      {link.title}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* No heading: the artboard runs the three cards straight on from the
            services band. */}
        <div className="v3-foot-family">
          <p className="v3-foot-family-line">
            {ABOUT_GROUP_LINE} <Link href="/about/" data-fl>Our story →</Link>
          </p>
          <div className="v3-foot-brands" data-r="c3">
            <FamilyCell
              accentWord={{ text: 'Solutions', color: 'var(--acc)' }}
              body="Systems that connect: the site, the operations behind it, the data between them, and the growth on top."
              kicker="You are here"
            />
            <FamilyCell
              href="https://zasyamedia.com"
              accentWord={{ text: 'Media', color: 'var(--v3-media-alt)' }}
              body="Creative, video, design and ads. A division of Zasya Solutions — the creative side of Grow."
              kicker="zasyamedia.com ↗"
            />
            <FamilyCell
              href="https://zasyafoundation.org"
              accentWord={{ text: 'Foundation', color: 'var(--v3-foundation)' }}
              body="Skills, time and profit put toward education, opportunity and community."
              kicker="zasyafoundation.org ↗"
              ownMark
            />
          </div>
        </div>

        <div className="v3-foot-bottom">
          <span>© {year} Zasya Solutions · Build, Connect, Automate, Grow · Est. 2015</span>
          <span className="v3-foot-legal">
            {FOOTER_LEGAL.map((link) => (
              <Link key={link.href} href={link.href} data-fl>
                {link.title}
              </Link>
            ))}
          </span>
        </div>
      </footer>
    </div>
  );
}

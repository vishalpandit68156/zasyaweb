import { LIVE_SERVICES, LIVE_SOLUTIONS } from '@/data/livePages';
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { pageMeta, breadcrumbLd } from '@/lib/seo';
import { CASE_STUDIES, PRODUCTS, type Product } from '@/data';
import JsonLd from '@/components/JsonLd';
import { HairlineCell, HairlineGrid, PageHero, Section, SectionHeader, StatusPill, Button } from '@/components/v3';
import { BOOKING_LABEL, BOOKING_URL } from '@/lib/booking';

/**
 * /products — ported from V4 `Products.dc.html`.
 *
 * Five sections, in the drawn order and on the drawn grounds:
 *
 *   Hero (ink) → Why (tint) → The products (white) → Ecosystem fit (ink)
 *   → Three ways in (tint) → the footer's accent CTA
 *
 * The page has no CTA band of its own. That is the drawing's decision, and it
 * is also what keeps `/products` out of `OWN_CTA_EXACT` in FooterCtaGate:
 * before this port the page closed on its own dark band AND the footer's, two
 * calls to action back to back.
 *
 * ⚠️ V3's copy for this page was not usable, and the note is kept because the
 * artboards repeat two of the same errors. Every one of V3's four product
 * descriptions was wrong:
 *
 *   - IamVector as "AI-assisted identity and access management" with SCIM and
 *     policy-as-code. IamVector is an icon and SVG library. That is not a
 *     swapped description, it is an invented enterprise security product.
 *   - Deskchime as "Workspace Communication" — the team-chat error the claims
 *     register already flags on the homepage.
 *   - DialonCloud as contact-centre telephony with "programmable routing".
 *     Products Doc is explicit that telephony is entirely Twilio and that the
 *     Asterisk dependency is vestigial — do not claim depth there.
 *   - FolioRipple as "Portfolio Automation", which is not its name.
 *
 * So the layout is ported and every word comes from PRODUCTS, which is written
 * against the real products. `Products.dc.html` fixed the IamVector and
 * FolioRipple errors itself and says so in its own source comment; the four
 * bands of page furniture below are the only copy taken from the artboard, and
 * none of it carries a number.
 *
 * This page lists only products actually open to people outside Zasya. The
 * internal tools we run the company on (SEO Agent, HRM Reports, YouTube
 * Copilot, Smriti, Watch) are proof of capability, not things anyone else can
 * use — Products Doc warns specifically against framing HRM Reports as a
 * purchasable SaaS. They live on /ecosystem.
 *
 * ⚠️ "Open", never "sold". Nothing here has been sold: each runs on its own
 * access terms — subscriptions on DialonCloud and Deskchime, invite-only for
 * agencies and a free tier with limited AI credits on FolioRipple. Copy that
 * says "buy" asserts a transaction that has not happened.
 */

// `pageMeta`, not a bare object. Setting only `title`/`description` leaves the
// route inheriting the ROOT `openGraph` wholesale — its title, its description
// and `url: 'https://zasyasolutions.com/'` — so pasting this page into LinkedIn
// produced a card for the homepage. `doc/company-audit.md` §5a fixed exactly
// this on eleven company routes; the five catalog indexes were outside that
// pass and kept the defect.
export const metadata: Metadata = pageMeta({
  title: 'Products — Built and Run by Zasya',
  description:
    'Four products we run our own company on: Deskchime, DialonCloud, IamVector and FolioRipple. Built for our teams, hardened in production, then opened up.',
  url: 'https://zasyasolutions.com/products/',
});

/** Same device as the other catalog indexes. `PRODUCTS[].summary` is the one
 *  product one-liner the whole site reads — the homepage, this page and
 *  llms.txt — so the schema states it rather than a fourth variant of it. */
const itemListSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Products',
  url: 'https://zasyasolutions.com/products/',
  description: metadata.description,
  mainEntity: {
    '@type': 'ItemList',
    itemListOrder: 'https://schema.org/ItemListOrderAscending',
    numberOfItems: PRODUCTS.length,
    itemListElement: PRODUCTS.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `https://zasyasolutions.com/products/${p.slug}/`,
      name: p.name,
    })),
  },
};

/**
 * Resolve `Product.worksIn` to links.
 *
 * The label is the destination record's own title, never a restatement of it —
 * a link that renames the thing it points at is the defect AGENTS.md describes.
 * `shortTitle` where the record carries one, because these rows are narrow.
 *
 * An unresolvable reference is dropped rather than rendered dead, so retiring a
 * case study leaves a product with two rows instead of a 404.
 */
function worksInLinks(product: Product): Array<{ href: string; label: string }> {
  return product.worksIn
    .map((ref) => {
      const [kind, rest] = [ref.slice(0, ref.indexOf(':')), ref.slice(ref.indexOf(':') + 1)];
      if (kind === 'solution') {
        const s = LIVE_SOLUTIONS.find((x) => x.slug === rest);
        return s && { href: `/solutions/${s.slug}`, label: s.shortTitle || s.title };
      }
      if (kind === 'service') {
        const s = LIVE_SERVICES.find((x) => x.slug === rest);
        return s && { href: `/services/${s.slug}`, label: s.shortTitle || s.title };
      }
      if (kind === 'case') {
        const c = CASE_STUDIES.find((x) => x.slug === rest);
        return c && { href: `/case-studies/${c.slug}`, label: c.shortTitle || c.title };
      }
      /* `path:/team|Our team, on it` — the two destinations that are pages
         rather than records, where there is no title to resolve and the label
         has to be authored. */
      if (kind === 'path') {
        const [href, label] = rest.split('|');
        return href && label ? { href, label } : undefined;
      }
      return undefined;
    })
    .filter((l): l is { href: string; label: string } => !!l);
}

/** Why an agency ships products at all. Artboard copy; no numbers. */
const WHY = [
  {
    n: '01',
    t: 'We are the first user to complain.',
    d: 'Every product here was built for a problem inside Zasya, so the first bug reports came from the people sitting next to the engineer.',
  },
  {
    n: '02',
    t: 'It runs in production before it is offered.',
    d: 'Deskchime runs our performance workflows, FolioRipple runs our hiring, DialonCloud runs our follow-up. Nothing here is a demo.',
  },
  {
    n: '03',
    t: 'The pattern outlives the product.',
    d: 'What we learn building a product goes straight into client work — and sometimes the right answer is the pattern, not the product.',
  },
];

/** The three ways a product enters an engagement. Artboard copy. */
const WAYS_IN = [
  {
    n: '01',
    t: 'Adopt the product as it is.',
    d: 'The fastest path when the tool already fits the way your team works. You use what we use.',
    cta: 'Talk to us',
    href: '/contact',
  },
  {
    n: '02',
    t: 'Connect it to your systems.',
    d: 'We integrate the product into the stack around it — CRM, ERP, storefront, warehouse — so it stops being another island.',
    cta: 'See solutions',
    href: '/solutions',
  },
  {
    n: '03',
    t: 'Borrow the pattern, build yours.',
    d: 'When the fit is wrong, we build the equivalent for your business using what the product already taught us.',
    cta: 'See services',
    href: '/services',
  },
];

export default function ProductsPage() {
  return (
    <>
      <JsonLd data={itemListSchema} />
      <JsonLd data={breadcrumbLd([{ name: 'Products', url: 'https://zasyasolutions.com/products/' }])} />

      <PageHero
        eyebrow="Built for ourselves first"
        titleLines={['Four products we built', 'because we needed them.']}
        accentFromLine={1}
        lede="Each one started as an internal tool for a problem we hit ourselves. They run our own operations every day, which is the only product claim we can make without asking you to take our word for it."
        actions={
          <>
            <Button href={BOOKING_URL} variant="pri">
              {BOOKING_LABEL}
            </Button>
            <Button href="/ecosystem" variant="ghost" arrow={false}>
              See the ecosystem model
            </Button>
          </>
        }
        /* The drawn hero footnote, over its own hairline. `belowActions` rather
           than a new prop — it is the slot directly under the action row, which
           is where the artboard puts it. */
        belowActions={
          <p className="v3-hero-note">
            We do not sell a product where a service fits better, or a service where the product
            already exists.
          </p>
        }
      />

      <Section tone="tint">
        <SectionHeader
          eyebrow="Why an agency ships products"
          title="Building our own tools is how we stay honest."
          lede="An agency that only builds for clients never lives with its own decisions. We do — every day, in production, with our own team as the first users to complain."
          titleMaxCh={26}
          ledeMaxCh={62}
        />
        <HairlineGrid cols={3}>
          {WHY.map((w) => (
            <HairlineCell key={w.n}>
              <p className="v3-cell-n">{w.n}</p>
              <h3 className="v3-cell-title">{w.t}</h3>
              <p className="v3-cell-body v3-cell-body--prose">{w.d}</p>
            </HairlineCell>
          ))}
        </HairlineGrid>
      </Section>

      <Section tone="light">
        <SectionHeader
          eyebrow="The products"
          title="What each one is, and what it came out of."
          titleMaxCh={26}
        />

        {/* One hairline stack, four rows — not a card grid. Each row is its own
            two-column split: the screenshot on the left, stretched to whatever
            height the copy needs, and the copy on the right. */}
        <div className="v3-prodstack">
          {PRODUCTS.map((product, i) => (
            <article key={product.slug} id={product.slug} className="v3-prodrow" data-r="split">
              {/* §10 rank 01 — the real system. object-position is top left so
                  the useful part of the interface survives the crop, and the
                  caption names what the frame is meant to show. */}
              <div className="v3-prodrow-shot">
                <Image
                  src={product.shot}
                  alt={product.shotCaption}
                  fill
                  /* 1080, not 720. `data-r="split"` folds this row to one
                     column at 1080 (v3.css:8359), so between 721 and 1080 the
                     shot is full-width while this told the browser 50vw —
                     Next served a 384px file into a 687px slot, a 1.79x
                     upscale, and `scripts/measure.mjs` flagged it soft at 768.
                     The fold breakpoint and the sizes breakpoint have to be
                     the same number. */
                  sizes="(max-width: 1080px) 100vw, 50vw"
                />
                <span className="v3-prodrow-cap">{product.shotCaption}</span>
              </div>

              <div className="v3-prodrow-copy">
                <div className="v3-prodrow-head">
                  <span className="v3-prodrow-num">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="v3-prodrow-name">
                    <Link href={`/products/${product.slug}`}>{product.name}</Link>
                  </h3>
                  <StatusPill
                    label={product.status === 'Live' ? 'LIVE' : 'BETA'}
                    tone={product.status === 'Live' ? 'solid' : 'accent'}
                    size="xs"
                  />
                </div>
                <p className="v3-prodrow-kind">{product.kind}</p>
                <p className="v3-prodrow-desc">{product.summary}</p>

                <div className="v3-builtbecause">
                  <p className="v3-builtbecause-label">Built because</p>
                  <p className="v3-builtbecause-body">{product.builtBecause}</p>
                </div>

                <div className="v3-worklinks">
                  <p className="v3-worklinks-label">Where this shows up in the work</p>
                  {worksInLinks(product).map((l) => (
                    <Link key={l.href} href={l.href} className="v3-worklinks-row">
                      <span>{l.label}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="dark">
        <SectionHeader
          eyebrow="How they fit"
          dot
          tone="dark"
          title="Each product sits on a layer of the same model."
          titleMaxCh={26}
        />
        <p className="v3-fit-lede">
          The{' '}
          <Link href="/ecosystem" className="v3-inlink">
            ecosystem model
          </Link>{' '}
          is how we read a business: experience, operations, data, growth. Our own products were
          built on those layers too — which is why they slot into client systems instead of sitting
          beside them.
        </p>
        <div className="v3-fittable">
          {PRODUCTS.map((product) => (
            <div key={product.slug} className="v3-fit-row" data-r="c3">
              <p className="v3-fit-name">{product.name}</p>
              <p className="v3-fit-layer">{product.layer}</p>
              <p className="v3-fit-body">{product.fit}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="tint">
        <SectionHeader
          eyebrow="Three ways in"
          title="Adopt it, connect it, or borrow the pattern."
          lede="Most engagements use one of these three. Which one is a scoping question, not a sales question."
          titleMaxCh={26}
          ledeMaxCh={62}
        />
        <HairlineGrid cols={3}>
          {WAYS_IN.map((w) => (
            <HairlineCell key={w.n} className="v3-wayin">
              <p className="v3-cell-n">{w.n}</p>
              <h3 className="v3-cell-title">{w.t}</h3>
              <p className="v3-cell-body v3-cell-body--prose">{w.d}</p>
              <Link href={w.href} className="v3-wayin-cta">
                {w.cta} →
              </Link>
            </HairlineCell>
          ))}
        </HairlineGrid>
      </Section>
    </>
  );
}

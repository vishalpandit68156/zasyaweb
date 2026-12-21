import { canonicalFor } from '@/data/mergedPages';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import type { Metadata } from 'next';
import { INSIGHT_SEO_TITLES, SOLUTIONS, SERVICES, SERVICE_PILLARS, insightType, toIsoDate, type InsightSection } from '@/data';
import { getAllInsights, getInsight } from '@/lib/insights';
import { resolveInsightAuthor } from '@/lib/authors';
import { tocFromSections, tocFromHtml } from '@/lib/toc';
import CtaBlock from '@/components/CtaBlock';
import JsonLd from '@/components/JsonLd';
import {
  ArticleToc,
  Button,
  GridCellLink,
  HairlineGrid,
  PageHero,
  ReadingProgress,
  Section,
  SectionHeader,
  TechTag,
} from '@/components/v3';
import { socialMeta, NOT_FOUND_META } from '@/lib/seo';

// Twice-weekly refresh; a WordPress publish hook can purge sooner through
// /api/revalidate-insights. See the cache note in lib/wp.ts.
export const revalidate = 302400;

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const all = await getAllInsights();
  return all.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = await getInsight(slug);
  if (!a) return NOT_FOUND_META;
  // The same three values the Article JSON-LD below uses, resolved the same way
  // — `og:type=article` was being declared without any of them, so the card
  // claimed to be an article with no date and no byline. Resolved here rather
  // than shared with the component body because `generateMetadata` and the page
  // are separate calls; `getInsight` is cached, so this is not a second fetch.
  const publishedIso = a.datePublished || toIsoDate(a.date);
  const { displayName } = resolveInsightAuthor(a);
  // The headline stays the H1; the <title> is the short form where one exists.
  const title = INSIGHT_SEO_TITLES[slug] ?? a.title;
  return {
    title,
    description: a.desc,
    alternates: { canonical: `https://zasyasolutions.com/insights/${slug}/` },
    ...socialMeta({
      title,
      description: a.desc,
      url: `https://zasyasolutions.com/insights/${slug}/`,
      type: 'article',
      publishedTime: publishedIso,
      modifiedTime: a.dateModified || publishedIso,
      authors: [displayName],
    }),
  };
}

export default async function InsightPage({ params }: Props) {
  const { slug } = await params;
  const a = await getInsight(slug);
  if (!a) notFound();

  // Where "Apply this thinking" points. A solution wins when the article has
  // one; otherwise a service does. Nine of the eleven WordPress articles are UX,
  // SEO or web-development pieces with no matching solution — before this they
  // rendered no block at all, which on the site's two biggest search entry
  // points meant the reader was handed a footer and nothing else.
  const relSol = a.relatedSolution ? SOLUTIONS.find((x) => x.slug === a.relatedSolution) : null;
  const relSvc = !relSol && a.relatedService
    ? SERVICES.find((x) => x.slug === a.relatedService) ?? SERVICE_PILLARS.find((x) => x.slug === a.relatedService)
    : undefined;
  const apply = relSol
    ? { title: relSol.title, desc: relSol.desc, href: canonicalFor(`/solutions/${relSol.slug}/`), cta: 'See the solution', chips: relSol.outcomes }
    : relSvc
      ? {
          title: relSvc.title,
          desc: 'desc' in relSvc ? relSvc.desc : relSvc.tagline,
          href: canonicalFor(`/services/${relSvc.slug}/`),
          cta: 'See the service',
          chips: 'whatWeDeliver' in relSvc ? relSvc.whatWeDeliver : relSvc.promises,
        }
      : null;
  // "More from Insights" — drawn in ALL THREE detail artboards
  // (insight.dc.html:89-101, insight-ai-automation-guide:83-95,
  // insight-nativephp-guide:112-124) and rendered by none of them until now.
  // Same category first, then newest; getAllInsights() is already newest-first.
  const others = (await getAllInsights()).filter((i) => i.slug !== slug);
  const keepReading = [
    ...others.filter((i) => a.category && i.category === a.category),
    ...others.filter((i) => !a.category || i.category !== a.category),
  ].slice(0, 3);

  // Which light bands actually render, in drawn order. The cover is folded
  // into 'article' on purpose — see the comment at the <Section> below.
  const lightBands = ['article', ...(apply ? ['apply'] : []), ...(keepReading.length ? ['keep'] : [])];
  const ground = (key: string): 'tint' | undefined =>
    lightBands.indexOf(key) % 2 === 1 ? 'tint' : undefined;

  // Byline + JSON-LD author live in lib/authors.ts — the /insights featured
  // card prints the same byline and must not compute it differently.
  const { displayName, schema: authorSchema, profile } = resolveInsightAuthor(a);

  // Heading anchors are minted here, at ISR time, for both content paths — see
  // lib/toc.ts for why that module is separate from sanitizeHtml.ts.
  const isWp = a.source === 'wordpress' && Boolean(a.html);
  const wpToc = isWp ? tocFromHtml(a.html as string) : null;
  const localToc = isWp ? null : tocFromSections(a.body);
  const tocItems = wpToc?.items ?? localToc?.items ?? [];
  // Two h2s or it is not an outline. The grid is skipped along with the list:
  // its 208px side floors narrow the body, and an article with nothing in the
  // margin must not pay for one.
  const hasToc = tocItems.length >= 2;
  const publishedIso = a.datePublished || toIsoDate(a.date);
  const modifiedIso = a.dateModified || publishedIso;

  const articleSchema = {
    '@context': 'https://schema.org',
    // TechArticle is a subtype of Article, so nothing is lost by being specific
    // — and a guide is the page most likely to be quoted by an answer engine,
    // which is exactly where saying what the page *is* beats leaving it to be
    // inferred from the prose.
    '@type': insightType(a) === 'guide' ? 'TechArticle' : 'Article',
    headline: a.title,
    description: a.desc,
    datePublished: publishedIso,
    dateModified: modifiedIso,
    author: authorSchema,
    publisher: { '@type': 'Organization', name: 'Zasya Solutions', url: 'https://zasyasolutions.com', logo: { '@type': 'ImageObject', url: 'https://zasyasolutions.com/assets/logo-black.png' } },
    ...(a.image ? { image: a.image } : {}),
    mainEntityOfPage: { '@type': 'WebPage', '@id': `https://zasyasolutions.com/insights/${slug}/` },
    url: `https://zasyasolutions.com/insights/${slug}/`,
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://zasyasolutions.com/' },
      { '@type': 'ListItem', position: 2, name: 'Insights', item: 'https://zasyasolutions.com/insights/' },
      { '@type': 'ListItem', position: 3, name: a.title, item: `https://zasyasolutions.com/insights/${slug}/` },
    ],
  };

  /* The 820px column: the prose, then the byline block.

     ⚠️ THE BYLINE BLOCK IS A CHILD OF THE ARTICLE BAND, NOT A BAND OF ITS OWN.
     A fourth entry in `lightBands` above would flip the tone of `apply` and
     `keep` on all 29 articles — the §1c regression doc/insights-audit.md
     records fixing.

     The prose carries its own id because ReadingProgress measures the PROSE,
     not the page and not this wrapper: the cover, the apply band, the related
     posts and the CTA are not the article, and 100% should land on the last
     paragraph rather than on the byline. */
  const articleBody = (
    <div className="v3-artbody">
      {isWp ? (
        // Sanitized server-side in lib/wp.ts (see src/lib/sanitizeHtml.ts);
        // heading ids injected after that, in lib/toc.ts. The id and the HTML
        // stay on the .v3-prose element itself — nesting a div inside it would
        // break its `> :first-child` / `> :last-child` margin resets.
        <div
          id="v3-article-prose"
          className="v3-prose"
          dangerouslySetInnerHTML={{ __html: wpToc!.html }}
        />
      ) : (
        <div id="v3-article-prose" className="v3-prose">
          {a.body.map((block: InsightSection, i: number) => {
            // Anchors come from lib/toc.ts keyed by position, so the renderer
            // never has to keep a heading counter of its own in step.
            const id = localToc!.idByIndex[i];
            if (block.type === 'h2') return <h2 key={i} id={id}>{block.content as string}</h2>;
            if (block.type === 'h3') return <h3 key={i} id={id}>{block.content as string}</h3>;
            if (block.type === 'blockquote') return <blockquote key={i}>{block.content as string}</blockquote>;
            if (block.type === 'ul') return (
              <ul key={i}>
                {(block.content as string[]).map((item, j) => <li key={j}>{item}</li>)}
              </ul>
            );
            if (block.type === 'ol') return (
              <ol key={i}>
                {(block.content as string[]).map((item, j) => <li key={j}>{item}</li>)}
              </ol>
            );
            // A figure without a src is an authoring error, not a render one —
            // skip it rather than emitting a broken <img> into the article.
            if (block.type === 'figure') return block.src ? (
              <figure key={i}>
                <Image
                  src={block.src}
                  alt={block.alt ?? ''}
                  width={block.width ?? 1200}
                  height={block.height ?? 675}
                  sizes="(max-width: 900px) 100vw, 820px"
                />
                {block.content ? <figcaption>{block.content as string}</figcaption> : null}
              </figure>
            ) : null;
            return <p key={i}>{block.content as string}</p>;
          })}
        </div>
      )}

      {/* Typographic only — there are no author photographs, and AUTHORS holds
          one record marked `placeholder: true`, so today this is a label and a
          name. `profile` is populated only for a named human, so the role, bio
          and link appear on their own the day a real record lands. */}
      <footer className="v3-artauthor">
        <span className="v3-eyebrow">Written by</span>
        <p className="v3-artauthor-name">{displayName}</p>
        {profile?.role && <p className="v3-artauthor-role">{profile.role}</p>}
        {profile?.bio && <p className="v3-artauthor-bio">{profile.bio}</p>}
        {profile?.linkedin && (
          <a className="v3-artauthor-link" href={profile.linkedin} target="_blank" rel="noopener">
            LinkedIn ↗
          </a>
        )}
      </footer>
    </div>
  );

  return (
    <>
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbSchema} />

      {/* The article hero. This route had no v3 hero at all — it was still a
          legacy .page-hero on a light ground, where every hero is --ink with
          the dot grid. */}
      <PageHero
        className="v3-arthero"
        eyebrow={a.tag}
        titleNode={a.title}
        lede={a.desc}
        /* All three detail artboards cap the h1: 34ch on insight.dc.html:50 and
           insight-ai-automation-guide:26, 32ch on insight-nativephp-guide:25.
           Every other detail template already passes one (20-26); this route
           ran the full clamp at full measure. */
        h1MaxCh={34}
        /* PageHero renders `footer` outside .v3-hero-body, so it carries no
           shell padding of its own — Home's stat bar supplies its own. */
        footer={
          /* The shell is on the wrapper, not on the <p>. insight.dc.html:53
             draws this line at `max-width:64ch` over a hairline, and a
             max-width on an element that also carries .v3-shell wins over the
             shell's own and would centre the byline inside the gutter instead
             of starting it where the h1 does. See .v3-artmeta in v3.css. */
          <div className="v3-shell v3-artmeta-rail">
            <p className="v3-artmeta">
              <time dateTime={publishedIso}>{a.date}</time>
              <span aria-hidden="true">·</span>
              <span>{a.read} read</span>
              <span aria-hidden="true">·</span>
              <span>By {displayName}</span>
            </p>
          </div>
        }
      />

      {/* ── The light bands ────────────────────────────────────────────────
          Two of the three are conditional, so the ground is COMPUTED rather
          than written per band — the same idiom as CaseStudyReference.tsx:368
          and services/[slug]/page.tsx:612, and for the same reason: a fixed
          tone breaks §07 on precisely the sparsest articles. Before this, an
          article with no `apply` block rendered ONE light band and dead-ended.

          Seeded from white, because this template's first light band is the
          article itself, not a thesis band:
            cover? + apply + keep  → white → tint → white   (= the drawing)
            cover? + keep only     → white → tint

          ⚠️ THE COVER IS NOT ITS OWN BAND. insight.dc.html:58 and
          insight-nativephp-guide:31 draw it with `padding-bottom:0` and the
          article band's top padding drops to match, so the two read as one
          continuous white ground — one visual band, two DOM elements, split
          only because `<sc-if>` needs an element to wrap. Rendering it as a
          sibling <Section> would put a real white→white break in the metre
          where the drawing has none. It goes INSIDE the article band. */}
      <Section tone={ground('article')}>
        {/* Renders `position: fixed`, so its place in the DOM costs no layout —
            it sits inside the article band to keep it off the other ~40
            routes and beside the thing it measures. */}
        <ReadingProgress targetId="v3-article-prose" />

        {/* insight.dc.html:57 wraps the cover in `<sc-if value="{{ hasCover }}">`
            and says so at :110-116 — "the same template covers both cases".
            insight-nativephp-guide is that template with a cover;
            insight-ai-automation-guide is it without ("Guide-type article: no
            imagery", :104). One template, one conditional — not two designs.
            No src, no band: a grey box is worse than no picture. */}
        {a.image && (
          <figure className="v3-artcover">
            <Image
              src={a.image}
              alt={a.imageAlt ?? ''}
              width={1600}
              height={900}
              sizes="(max-width: 900px) 100vw, 1330px"
              priority
            />
          </figure>
        )}
        {/* ── The reading column ───────────────────────────────────────────
            insight.dc.html:68 draws an 820px column CENTRED in the band; the
            code had it flush left at .v3-prose's 68ch with ~730px of dead
            space beside it (doc/insights-audit.md §2d, closed here).

            `.v3-artbody` carries the measure and the centring unconditionally,
            so it is correct BOTH inside the grid (where the track is already
            <= 820 and both properties are no-ops) and standalone. That is why
            an article with fewer than two h2s can simply skip the grid: the
            208px side floors would otherwise narrow the body on a page with
            nothing in the margin to show for it. */}
        {hasToc ? (
          <div className="v3-artgrid">
            <ArticleToc items={tocItems} />
            {articleBody}
          </div>
        ) : (
          articleBody
        )}
      </Section>

      {apply && (
        <Section tone={ground('apply')}>
          <SectionHeader
            eyebrow="Apply this thinking"
            title={apply.title}
            lede={apply.desc}
            titleMaxCh={26}
            ledeMaxCh={62}
          />
          <div className="v3-artapply" data-r="two">
            <div className="v3-artapply-actions">
              <Button href={apply.href} variant="pri">
                {apply.cta}
              </Button>
              <Button href="/contact" variant="out" arrow={false}>
                Talk to engineering
              </Button>
            </div>
            <div className="v3-chips">
              {apply.chips.map((o) => (
                <TechTag key={o} label={o} />
              ))}
            </div>
          </div>
        </Section>
      )}

      {keepReading.length > 0 && (
        <Section tone={ground('keep')}>
          <SectionHeader
            eyebrow="Keep reading"
            title="More from Insights"
            titleMaxCh={26}
            className="v3-artsec"
          />
          <HairlineGrid cols={3}>
            {keepReading.map((i) => (
              <GridCellLink
                key={i.slug}
                href={`/insights/${i.slug}/`}
                kicker={i.tag}
                title={i.title}
                /* The drawn cell is kicker / title / READ → with no body. The
                   read time is the one meta line the hub cards already print,
                   and it is meta rather than a sentence, so `meta` is the
                   right cut here — not the §2c defect. */
                body={`${i.read} read`}
                detail
                detailLabel="Read"
              />
            ))}
          </HairlineGrid>
        </Section>
      )}

      <CtaBlock />
    </>
  );
}

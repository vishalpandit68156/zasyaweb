import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { SOLUTIONS, SERVICES, PRODUCTS, CASE_STUDIES, INSIGHTS } from '@/data';
import SectionHead from '@/components/SectionHead';
import FAQSection from '@/components/FAQSection';
import CtaBlock from '@/components/CtaBlock';
import JsonLd from '@/components/JsonLd';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SOLUTIONS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = SOLUTIONS.find((x) => x.slug === slug);
  if (!s) return {};
  return {
    title: { absolute: s.seoTitle },
    description: s.seoDesc,
    alternates: { canonical: `https://zasyasolutions.com/solutions/${slug}/` },
    openGraph: {
      title: s.seoTitle,
      description: s.seoDesc,
      url: `https://zasyasolutions.com/solutions/${slug}/`,
    },
  };
}

function SolutionDetailHeroVisual({
  tag,
  outcomes,
  integrations,
}: {
  tag: string;
  outcomes: string[];
  integrations: string[];
}) {
  const heroPills = integrations.slice(0, 3);
  const heroMetrics = outcomes.slice(0, 3);

  return (
    <div className="solution-detail-hero-visual" aria-hidden="true">
      <div className="solution-detail-hero-visual-frame">
        <div className="solution-detail-hero-visual-grid" />
        <div className="solution-detail-hero-visual-core">
          <span className="solution-detail-hero-visual-pill solution-detail-hero-visual-pill-a" />
          <span className="solution-detail-hero-visual-pill solution-detail-hero-visual-pill-b" />
          <span className="solution-detail-hero-visual-node solution-detail-hero-visual-node-a" />
          <span className="solution-detail-hero-visual-node solution-detail-hero-visual-node-b" />
          <span className="solution-detail-hero-visual-node solution-detail-hero-visual-node-c" />
          <span className="solution-detail-hero-visual-node solution-detail-hero-visual-node-d" />
          <span className="solution-detail-hero-visual-line solution-detail-hero-visual-line-a" />
          <span className="solution-detail-hero-visual-line solution-detail-hero-visual-line-b" />
          <span className="solution-detail-hero-visual-line solution-detail-hero-visual-line-c" />
        </div>
        <div className="solution-detail-hero-visual-panel solution-detail-hero-visual-panel-a">
          <span>{tag}</span>
          <strong>Scoped around the bottleneck, not the buzzword.</strong>
        </div>
        <div className="solution-detail-hero-visual-panel solution-detail-hero-visual-panel-b">
          <span>Production ready</span>
          <strong>Visibility, exceptions, and operating follow-through built in.</strong>
        </div>
        <div className="solution-detail-hero-visual-metrics">
          {heroMetrics.map((metric) => (
            <div key={metric} className="solution-detail-hero-visual-metric">
              <span />
              <strong>{metric}</strong>
            </div>
          ))}
        </div>
        <div className="solution-detail-hero-visual-pills">
          {heroPills.map((pill) => (
            <span key={pill}>{pill}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default async function SolutionPage({ params }: Props) {
  const { slug } = await params;
  const s = SOLUTIONS.find((x) => x.slug === slug);
  if (!s) notFound();

  const relatedServices = (s.services ?? []).map((sl) => SERVICES.find((x) => x.slug === sl)).filter(Boolean) as typeof SERVICES;
  const relatedProducts = (s.relatedProducts ?? []).map((sl) => PRODUCTS.find((x) => x.slug === sl)).filter(Boolean) as typeof PRODUCTS;
  const relatedCases = (s.relatedCases ?? []).map((sl) => CASE_STUDIES.find((x) => x.slug === sl)).filter(Boolean) as typeof CASE_STUDIES;
  const relatedInsights = (s.relatedInsights ?? []).map((sl) => INSIGHTS.find((x) => x.slug === sl)).filter(Boolean) as typeof INSIGHTS;
  const pageUrl = `https://zasyasolutions.com/solutions/${slug}/`;

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Zasya Solutions',
    url: 'https://zasyasolutions.com',
    logo: 'https://zasyasolutions.com/assets/logo-black.png',
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.shortTitle,
    description: s.seoDesc,
    provider: {
      '@type': 'Organization',
      name: 'Zasya Solutions',
      url: 'https://zasyasolutions.com',
    },
    url: pageUrl,
    serviceType: s.tag,
  };

  const faqSchema = s.faq.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: s.faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  } : null;

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://zasyasolutions.com/' },
      { '@type': 'ListItem', position: 2, name: 'Solutions', item: 'https://zasyasolutions.com/solutions/' },
      { '@type': 'ListItem', position: 3, name: s.shortTitle, item: pageUrl },
    ],
  };

  return (
    <>
      <JsonLd data={organizationSchema} />
      <JsonLd data={serviceSchema} />
      {faqSchema && <JsonLd data={faqSchema} />}
      <JsonLd data={breadcrumbSchema} />

      <section className="hero-diagram solution-detail-hero">
        <div className="hero-grid" />
        <div className="wrap hero-content">
          <div className="breadcrumb solution-detail-breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep">/</span>
            <Link href="/solutions">Solutions</Link>
            <span className="sep">/</span>
            <span>{s.shortTitle}</span>
          </div>
          <div className="hero-main-layout solution-detail-hero-layout">
            <div className="hero-copy solution-detail-hero-copy">
              <div className="chip chip-dark hero-kicker">
                <span className="chip-dot" />Solution · {s.num}
              </div>
              <h1 className="h1 hero-h1">
                {s.h1}
              </h1>
              <p className="hero-sub">{s.desc}</p>
              <div className="hero-cta solution-detail-hero-actions">
                <Link href="/contact" className="btn btn-tq">
                  {s.cta?.primaryLabel ?? 'Discuss your use case'}{' '}
                  <span className="arr" style={{ background: 'var(--ink)', color: 'var(--tq)' }}>→</span>
                </Link>
                <Link href="/estimate" className="btn btn-outline">
                  Estimate project
                </Link>
              </div>
              <div className="hero-meta solution-detail-hero-meta">
                {s.tag} · Outcome-oriented build · Shipped for production
              </div>
              {s.klaviyoBadge && (
                <div className="solution-detail-badge">
                  <div className="solution-detail-badge-dot" />
                  <span>Official Klaviyo Partner</span>
                </div>
              )}
              <div className="solution-detail-outcomes">
                {s.outcomes.map((o) => (
                  <div key={o} className="solution-detail-outcome">✓ {o}</div>
                ))}
              </div>
            </div>
            <SolutionDetailHeroVisual tag={s.tag} outcomes={s.outcomes} integrations={s.integrations} />
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="section solution-detail-problem">
        <div className="wrap">
          <div className="solution-detail-intro-grid">
            <div className="solution-detail-intro-copy">
              <span className="solution-detail-kicker">— The problem</span>
              <h2 className="solution-detail-intro-title">Why this matters now.</h2>
            </div>
            <p className="solution-detail-intro-text">{s.problem}</p>
          </div>
        </div>
      </section>

      {/* Who it's for + Signs */}
      <section className="section solution-detail-dual-section">
        <div className="wrap">
          <div className="solution-detail-dual-grid">
            <div className="solution-detail-panel solution-detail-panel-dark">
              <SectionHead eyebrow="Who this is for" title="The right" accent="fit." />
              <div className="solution-detail-stack">
                {s.whoFor.map((w, i) => (
                  <div key={i} className="solution-detail-mini-card reveal">
                    <span>{w}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="solution-detail-panel solution-detail-panel-light">
              <SectionHead eyebrow="Common signs" title="You might" accent="need this." />
              <div className="solution-detail-signs">
                {s.signs.map((sign, i) => (
                  <div key={i} className="solution-detail-sign">
                    <span className="solution-detail-sign-mark">✗</span>
                    <span>{sign}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What success looks like */}
      {s.successLooks && (
        <section className="section solution-detail-success">
          <div className="wrap">
            <div className="solution-detail-intro-grid">
              <div className="solution-detail-intro-copy">
                <span className="solution-detail-kicker">— Outcome</span>
                <h2 className="solution-detail-intro-title">What success looks like.</h2>
              </div>
              <p className="solution-detail-success-text">{s.successLooks}</p>
            </div>
          </div>
        </section>
      )}

      {/* What Zasya builds + Integrations */}
      <section className="section solution-detail-builds-section">
        <div className="wrap">
          <div className="solution-detail-dual-grid">
            <div className="solution-detail-panel solution-detail-panel-light">
              <SectionHead eyebrow="What we build" title="Specific" accent="deliverables." />
              <div className="solution-detail-build-list">
                {s.builds.map((b, i) => (
                  <div key={i} className="solution-detail-build-item">
                    <span className="icon-arrow" aria-hidden="true" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="solution-detail-panel solution-detail-panel-dark">
              <SectionHead eyebrow="Typical integrations" title="Connects with" accent="your stack." />
              <div className="solution-detail-integration-cloud">
                {s.integrations.map((intg) => (
                  <span key={intg} className="solution-detail-integration-tag">{intg}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Implementation roadmap */}
      {s.roadmap.length > 0 && (
        <section className="section solution-detail-roadmap-section">
          <div className="wrap">
            <SectionHead eyebrow="Implementation roadmap" title="How an engagement" accent="unfolds." lead="Each phase has a defined deliverable. You can see working software weekly, not at the end." />
            <div className="solution-detail-roadmap-grid">
              {s.roadmap.map((r, i) => (
                <div key={r.phase} className="solution-detail-roadmap-card">
                  <div className="solution-detail-roadmap-phase">PHASE / {r.phase}</div>
                  <div className="solution-detail-roadmap-title">{r.title}</div>
                  <div className="solution-detail-roadmap-body">{r.body}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Context note */}
      {s.contextNote && (
        <section className="section solution-detail-context">
          <div className="wrap">
            <div className="solution-detail-intro-grid">
              <div className="solution-detail-intro-copy">
                <span className="solution-detail-kicker">— Our approach</span>
                <h2 className="solution-detail-intro-title">{s.contextNote.title}.</h2>
              </div>
              <p className="solution-detail-context-text">{s.contextNote.body}</p>
            </div>
          </div>
        </section>
      )}

      {/* Related services */}
      {relatedServices.length > 0 && (
        <section className="section solution-detail-services">
          <div className="wrap">
            <SectionHead
              eyebrow="Services involved"
              title="The"
              accent="capability stack."
              lead="Solutions combine services. Here is what we typically bring to this engagement."
            />
            <div className="svc-list reveal">
              {relatedServices.map((sv) => (
                <Link key={sv.slug} href={`/services/${sv.slug}`} className="svc-row" style={{ textDecoration: 'none' }}>
                  <div className="svc-num">{sv.num}</div>
                  <div className="svc-name">{sv.title}</div>
                  <div className="svc-desc">{sv.desc}</div>
                  <span className="svc-arr">→</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related products */}
      {relatedProducts.length > 0 && (
        <section className="section solution-detail-products">
          <div className="wrap">
            <SectionHead eyebrow="Products that reflect this capability" title="Built from" accent="real products." lead="These Zasya-owned products are built using the same product thinking and engineering approach we bring to client engagements." />
            <div className="solution-detail-product-grid">
              {relatedProducts.map((p, i) => (
                <Link key={p.slug} href={`/products/${p.slug}`} className={`solution-detail-product-card reveal d${(i % 3) + 1}`}>
                  <div className="eyebrow solution-detail-product-kind">{p.kind}</div>
                  <h3>{p.name}</h3>
                  <p>{p.tagline}</p>
                  <span className="solution-detail-inline-link">View product <span className="icon-arrow" aria-hidden="true" /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related proof + reading */}
      {(relatedCases.length > 0 || relatedInsights.length > 0) && (
        <section className="section solution-detail-proof-reading">
          <div className="wrap">
            {relatedCases.length > 0 && (
              <>
                <div className="solution-detail-proof-head">
                  <SectionHead
                    eyebrow="Selected work"
                    title="Proof"
                    accent="from the field."
                    lead="Examples from adjacent systems and operating problems that show how this kind of work performs in the real world."
                  />
                  <div className="solution-detail-proof-accent" aria-hidden="true">
                    <div className="solution-detail-proof-accent-frame">
                      <span className="solution-detail-proof-accent-pill solution-detail-proof-accent-pill-a" />
                      <span className="solution-detail-proof-accent-pill solution-detail-proof-accent-pill-b" />
                      <span className="solution-detail-proof-accent-node solution-detail-proof-accent-node-a" />
                      <span className="solution-detail-proof-accent-node solution-detail-proof-accent-node-b" />
                      <span className="solution-detail-proof-accent-node solution-detail-proof-accent-node-c" />
                      <span className="solution-detail-proof-accent-line solution-detail-proof-accent-line-a" />
                      <span className="solution-detail-proof-accent-line solution-detail-proof-accent-line-b" />
                    </div>
                  </div>
                </div>
                <div className="solution-detail-case-grid">
                  {relatedCases.map((cs, i) => (
                    <Link key={cs.slug} href={`/case-studies/${cs.slug}`} className={`solution-detail-case-card reveal d${i + 1}`}>
                      <div className="eyebrow solution-detail-case-tag">{cs.tag}</div>
                      <h3>{cs.title}</h3>
                      <div className="solution-detail-case-metrics">
                        {cs.metrics.slice(0, 3).map((m) => (
                          <div key={m.l}>
                            <div className="solution-detail-case-value">{m.v}</div>
                            <div className="solution-detail-case-label">{m.l}</div>
                          </div>
                        ))}
                      </div>
                    </Link>
                  ))}
                </div>
              </>
            )}

            {relatedInsights.length > 0 && (
              <div className="solution-detail-reading-block">
                <span className="solution-detail-kicker">— Related reading</span>
                <div className="solution-detail-insight-grid">
                  {relatedInsights.map((ins) => (
                    <Link key={ins.slug} href={`/insights/${ins.slug}`} className="solution-detail-insight-card">
                      <div className="solution-detail-insight-meta">{ins.tag} · {ins.read}</div>
                      <div className="solution-detail-insight-title">{ins.title}</div>
                      <div className="solution-detail-insight-copy">{ins.desc}</div>
                      <span className="solution-detail-inline-link">Read <span className="icon-arrow" aria-hidden="true" /></span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* FAQ */}
      {s.faq.length > 0 && (
        <FAQSection faqs={s.faq} eyebrow={`${s.shortTitle} — FAQ`} dark />
      )}

      <CtaBlock
        heading={s.cta?.heading ?? s.heroCTA}
        body={s.cta?.body}
        primaryLabel={s.cta?.primaryLabel}
        primaryUrl={s.cta?.primaryUrl}
        secondaryLabel={s.cta?.secondaryLabel}
        secondaryUrl={s.cta?.secondaryUrl}
        trustText={s.cta?.trustText}
      />
    </>
  );
}

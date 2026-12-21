import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { PRODUCTS, SERVICES, SOLUTIONS } from '@/data';
import SectionHead from '@/components/SectionHead';
import FAQSection from '@/components/FAQSection';
import CtaBlock from '@/components/CtaBlock';
import JsonLd from '@/components/JsonLd';
import IamVectorLanding from '@/components/IamVectorLanding';

interface Props {
  params: Promise<{ slug: string }>;
}

function isExternalHref(href: string): boolean {
  return href.startsWith('http://') || href.startsWith('https://');
}

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = PRODUCTS.find((x) => x.slug === slug);
  if (!p) return {};
  const title = `${p.name} — ${p.tagline}`;
  const desc = p.heroDesc ?? p.desc;
  return {
    title,
    description: desc,
    alternates: { canonical: `https://zasyasolutions.com/products/${slug}/` },
    openGraph: { title, description: desc, url: `https://zasyasolutions.com/products/${slug}/` },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const p = PRODUCTS.find((x) => x.slug === slug);
  if (!p) notFound();

  if (slug === 'iamvector') {
    return <IamVectorLanding />;
  }

  const heroCtas = p.primaryCTAs && p.primaryCTAs.length > 0
    ? p.primaryCTAs
    : [
        { label: 'Request access', href: '/contact' },
        { label: 'Book a demo', href: '/contact' },
      ];

  const primaryCta = heroCtas[0];
  const secondaryCta = heroCtas[1];
  const tertiaryCta = heroCtas[2];
  const statusTone = p.status?.toLowerCase().includes('beta') ? 'beta' : 'live';
  const keyCapabilities = p.highlights.slice(0, 4);

  const relatedServices = (p.relatedServiceSlugs ?? [])
    .map((serviceSlug) => SERVICES.find((s) => s.slug === serviceSlug))
    .filter((s): s is NonNullable<typeof s> => !!s);

  const relatedSolutions = (p.relatedSolutionSlugs ?? [])
    .map((solutionSlug) => SOLUTIONS.find((s) => s.slug === solutionSlug))
    .filter((s): s is NonNullable<typeof s> => !!s);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: p.name,
    description: p.heroDesc ?? p.desc,
    applicationCategory: p.kind,
    operatingSystem: 'Web',
    author: { '@type': 'Organization', name: 'Zasya Solutions', url: 'https://zasyasolutions.com' },
    url: `https://zasyasolutions.com/products/${slug}/`,
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://zasyasolutions.com/' },
      { '@type': 'ListItem', position: 2, name: 'Products', item: 'https://zasyasolutions.com/products/' },
      { '@type': 'ListItem', position: 3, name: p.name, item: `https://zasyasolutions.com/products/${slug}/` },
    ],
  };

  return (
    <>
      <JsonLd data={schema} />
      <JsonLd data={breadcrumbSchema} />

      {/* ── Hero ── */}
      <section className="page-hero page-hero-dark product-hero" style={{ background: p.color }}>
        <div className="page-hero-grid" />
        <div className="wrap product-hero-layout" style={{ position: 'relative', zIndex: 2 }}>
          <div className="product-hero-main">
            <div className="breadcrumb">
              <Link href="/">Home</Link>
              <span className="sep">/</span>
              <Link href="/products">Products</Link>
              <span className="sep">/</span>
              <span>{p.name}</span>
            </div>
            <div className="chip chip-dark product-kind-chip">
              <span className="chip-dot" />{p.kind}
            </div>
            {p.status && (
              <span className={`product-status-chip ${statusTone}`}>{p.status}</span>
            )}
            <div className="product-hero-name" style={{ color: p.accent }}>{p.name}</div>
            <div className="product-hero-tagline">{p.tagline}</div>
            <p className="lead product-hero-desc">{p.heroDesc ?? p.desc}</p>
            <div className="product-hero-cta-row">
              {primaryCta && (
                isExternalHref(primaryCta.href) ? (
                  <a href={primaryCta.href} target="_blank" rel="noopener noreferrer" className="btn btn-tq product-hero-primary">
                    {primaryCta.label} <span className="arr" style={{ background: 'var(--ink)', color: 'var(--tq)' }}>→</span>
                  </a>
                ) : (
                  <Link href={primaryCta.href} className="btn btn-tq product-hero-primary">
                    {primaryCta.label} <span className="arr" style={{ background: 'var(--ink)', color: 'var(--tq)' }}>→</span>
                  </Link>
                )
              )}
              {secondaryCta && (
                isExternalHref(secondaryCta.href) ? (
                  <a href={secondaryCta.href} target="_blank" rel="noopener noreferrer" className="btn btn-outline product-hero-outline product-hero-secondary">
                    {secondaryCta.label}
                  </a>
                ) : (
                  <Link href={secondaryCta.href} className="btn btn-outline product-hero-outline product-hero-secondary">
                    {secondaryCta.label}
                  </Link>
                )
              )}
            </div>
            {tertiaryCta && (
              isExternalHref(tertiaryCta.href) ? (
                <a href={tertiaryCta.href} target="_blank" rel="noopener noreferrer" className="product-tertiary-link">
                  {tertiaryCta.label} <span className="icon-arrow" aria-hidden="true" />
                </a>
              ) : (
                <Link href={tertiaryCta.href} className="product-tertiary-link">
                  {tertiaryCta.label} <span className="icon-arrow" aria-hidden="true" />
                </Link>
              )
            )}
          </div>
          <aside className="product-hero-side">
            <div className="product-hero-side-title">Key capabilities</div>
            <div className="product-hero-side-list">
              {keyCapabilities.map((cap) => (
                <div key={cap} className="product-hero-side-item">{cap}</div>
              ))}
            </div>
          </aside>
        </div>
      </section>

      {/* ── Highlights ── */}
      <section className="section" style={{ background: 'var(--bg-2)', borderBottom: '1px solid var(--line)' }}>
        <div className="wrap">
          <SectionHead eyebrow="Product highlights" title="Key" accent="capabilities." />
          <div className="product-highlights-grid" style={{ marginTop: 36 }}>
            {p.highlights.map((h, i) => (
              <div key={h} className={`product-highlight-item reveal d${(i % 3) + 1}`}>
                <span className="product-highlight-n">{String(i + 1).padStart(2, '0')}</span>
                <span className="product-highlight-t">{h}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Differentiator ── */}
      {p.whatMakesDifferent && (
        <section className="section" style={{ borderBottom: '1px solid var(--line)' }}>
          <div className="wrap">
            <SectionHead eyebrow="Differentiator" title="What makes it" accent="different." />
            <p className="product-diff-text" style={{ marginTop: 28 }}>{p.whatMakesDifferent}</p>
          </div>
        </section>
      )}

      {/* ── Use cases ── */}
      <section className="section" style={{ background: 'var(--bg-2)', borderBottom: '1px solid var(--line)' }}>
        <div className="wrap">
          <SectionHead eyebrow="Use cases" title="Where it" accent="fits." />
          <div className="product-list-block" style={{ marginTop: 32 }}>
            {p.useCases.map((uc, i) => (
              <div key={i} className="product-list-item">
                <span className="product-list-arrow">→</span>
                <span>{uc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Who it's for ── */}
      <section className="section" style={{ borderBottom: '1px solid var(--line)' }}>
        <div className="wrap">
          <SectionHead eyebrow="Who it's for" title="Built for" accent="these teams." />
          <div className="product-whofor-tags" style={{ marginTop: 32 }}>
            {p.whoFor.map((w, i) => (
              <span key={i} className="product-whofor-tag">{w}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Integrations + Access ── */}
      <section className="section" style={{ background: 'var(--bg-2)', borderBottom: '1px solid var(--line)' }}>
        <div className="wrap">
          <div className="g-2" style={{ gap: 64 }}>
            <div>
              <SectionHead eyebrow="Integrations" title="Connects with" accent="your stack." />
              <div className="product-integration-cloud" style={{ marginTop: 28 }}>
                {p.integrations.map((intg) => (
                  <span key={intg} className="product-integration-chip">{intg}</span>
                ))}
              </div>
            </div>
            <div>
              <SectionHead eyebrow="Access" title="How to" accent="get started." />
              <div className="card product-access-card" style={{ marginTop: 28 }}>
                <p>{p.access}</p>
              </div>
              <Link href="/contact" className="btn btn-primary">
                Contact team <span className="arr">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Built by Zasya ── */}
      {(p.builtByProofLine || p.whatProves) && (
        <section className="section" style={{ borderBottom: '1px solid var(--line)' }}>
          <div className="wrap">
            <div className="product-proof-panel">
              <div className="product-proof-label">Built by Zasya Solutions</div>
              <p className="product-proof-body">
                This product is part of Zasya&apos;s in-house product ecosystem. It reflects how we think about software: practical workflows, clean user experience, automation where it adds value, and systems that solve real business problems.
                {p.builtByProofLine && <> {p.builtByProofLine}</>}
              </p>
              {p.whatProves && (
                <div className="product-proof-proves">
                  <div className="product-proof-proves-label">What this proves about Zasya</div>
                  <p>{p.whatProves}</p>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ── Related Services + Solutions ── */}
      {(relatedServices.length > 0 || relatedSolutions.length > 0) && (
        <section className="section" style={{ background: 'var(--bg-2)', borderBottom: '1px solid var(--line)' }}>
          <div className="wrap">
            {relatedServices.length > 0 && (
              <>
                <SectionHead eyebrow="Related Services" title="Connected Zasya" accent="services." />
                <div className="g-3" style={{ gap: 16, marginTop: 24 }}>
                  {relatedServices.map((s, i) => (
                    <Link key={s.slug} href={`/services/${s.slug}`} className={`card product-related-card reveal d${(i % 3) + 1}`} style={{ textDecoration: 'none' }}>
                      <div className="product-related-kicker">{s.num} · Service</div>
                      <div className="product-related-title">{s.title}</div>
                      <div className="product-related-desc">{s.desc}</div>
                      <span className="product-related-arrow">→</span>
                    </Link>
                  ))}
                </div>
              </>
            )}
            {relatedServices.length > 0 && relatedSolutions.length > 0 && (
              <div style={{ borderTop: '1px solid var(--line)', marginTop: 72, paddingTop: 72 }} />
            )}
            {relatedSolutions.length > 0 && (
              <>
                <SectionHead eyebrow="Related Solutions" title="Connected Zasya" accent="solutions." />
                <div className="g-3" style={{ gap: 16, marginTop: 24 }}>
                  {relatedSolutions.map((s, i) => (
                    <Link key={s.slug} href={`/solutions/${s.slug}`} className={`card product-related-card reveal d${(i % 3) + 1}`} style={{ textDecoration: 'none' }}>
                      <div className="product-related-kicker">{s.num} · {s.tag}</div>
                      <div className="product-related-title">{s.title}</div>
                      <div className="product-related-desc">{s.desc}</div>
                      <span className="product-related-arrow">→</span>
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>
        </section>
      )}

      <FAQSection faqs={p.faq} eyebrow={`${p.name} — FAQ`} />
      <CtaBlock />
    </>
  );
}

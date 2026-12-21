import Link from 'next/link';

interface BreadcrumbItem { label: string; href?: string; }

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  accent?: string;
  sub?: string;
  dark?: boolean;
  breadcrumbs?: BreadcrumbItem[];
  children?: React.ReactNode;
}

export default function PageHero({ eyebrow, title, accent, sub, dark = true, breadcrumbs, children }: PageHeroProps) {
  return (
    <section className={`page-hero${dark ? ' page-hero-dark' : ''}`}>
      {dark && <div className="page-hero-grid" />}
      <div className="wrap" style={{ position: 'relative', zIndex: 2 }}>
        {breadcrumbs && breadcrumbs.length > 0 && (
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            {breadcrumbs.map((item, i) => (
              <span key={i} style={{ display: 'contents' }}>
                <span className="sep">/</span>
                {item.href ? <Link href={item.href}>{item.label}</Link> : <span>{item.label}</span>}
              </span>
            ))}
          </div>
        )}
        {eyebrow && (
          <div className="chip" style={{ marginBottom: 24 }}>
            <span className="chip-dot" />
            {eyebrow}
          </div>
        )}
        <h1 className="h1" style={{ maxWidth: 960 }}>
          {title}
          {accent && <> <em>{accent}</em></>}
        </h1>
        {sub && (
          <p className="lead" style={{ maxWidth: 640, marginTop: 28, color: dark ? 'rgba(255,255,255,0.68)' : 'var(--muted)' }}>
            {sub}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}

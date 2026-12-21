'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { SOLUTIONS, SERVICE_PILLARS, SERVICES, INDUSTRIES } from '@/data';

interface NavProps { dark?: boolean; }

function ChevronIcon({ size = 10 }: { size?: number }) {
  return (
    <svg width={size} height={Math.round(size * 0.6)} viewBox="0 0 10 6">
      <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export default function Nav({ dark = false }: NavProps) {
  const [scrolled, setScrolled]   = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expanded, setExpanded]   = useState<Record<string, boolean>>({});

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const toggle = (key: string) =>
    setExpanded(prev => ({ ...prev, [key]: !prev[key] }));

  const closeMobile = () => { setMobileOpen(false); setExpanded({}); };

  const classes = ['nav', scrolled ? 'scrolled' : '', dark ? 'dark' : ''].filter(Boolean).join(' ');

  // ── Desktop dropdowns ────────────────────────────────────────────────────────

  const ddSolutions = (
    <div className="nav-drop nav-drop-solutions">
      <div className="nav-drop-head">Solutions — outcome-oriented</div>
      <div className="nav-solutions-grid">
        {SOLUTIONS.map((s) => (
          <Link key={s.slug} href={`/solutions/${s.slug}`} className="nav-solution-card">
            <span className="nav-pillar-badge">{s.num}</span>
            <div>
              <div className="nav-solution-title">{s.title}</div>
              <div className="nav-solution-tag">{s.tag}</div>
            </div>
          </Link>
        ))}
      </div>
      <div className="nav-drop-footer">
        <Link href="/solutions" className="nav-drop-viewall">View all solutions <span className="icon-arrow" aria-hidden="true" /></Link>
      </div>
    </div>
  );

  const ddServices = (
    <div className="nav-drop nav-drop-services">
      <div className="nav-drop-head" style={{ gridColumn: '1 / -1' }}>Services — built on four pillars</div>
      <div className="nav-services-grid">
        {SERVICE_PILLARS.map((p) => {
          const subs = SERVICES.filter((s) => s.pillar === p.slug);
          return (
            <div key={p.slug} className="nav-pillar">
              <Link href={`/services/${p.slug}`} className="nav-pillar-top">
                <span className="nav-pillar-badge">{p.num}</span>
                <span className="nav-pillar-name">{p.title}</span>
                <span className="nav-pillar-cta">Explore <span className="icon-arrow" aria-hidden="true" /></span>
              </Link>
              <div className="nav-pillar-links">
                {subs.map((s) => (
                  <Link key={s.slug} href={`/services/${s.slug}`} className="nav-pillar-link">
                    {s.title}
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <div className="nav-drop-footer" style={{ gridColumn: '1 / -1', marginTop: 4 }}>
        <Link href="/services" className="nav-drop-viewall">View all services <span className="icon-arrow" aria-hidden="true" /></Link>
      </div>
    </div>
  );

  const ddIndustries = (
    <div className="nav-drop nav-drop-simple">
      <div className="nav-drop-head">Industries — focus</div>
      {INDUSTRIES.map((i) => (
        <Link key={i.slug} href={`/industries/${i.slug}`} className="nav-drop-item">
          <div className="nav-drop-item-t">{i.name}</div>
          <div className="nav-drop-item-d">{i.focus[0]}</div>
        </Link>
      ))}
      <div className="nav-drop-footer">
        <Link href="/industries" className="nav-drop-viewall">View all industries <span className="icon-arrow" aria-hidden="true" /></Link>
      </div>
    </div>
  );

  const ddWork = (
    <div className="nav-drop nav-drop-simple">
      <div className="nav-drop-head">Work — proof of what we build</div>
      <Link href="/case-studies" className="nav-drop-item">
        <div className="nav-drop-item-t">Case Studies</div>
        <div className="nav-drop-item-d">Client engagements and implementation stories</div>
      </Link>
      <Link href="/products" className="nav-drop-item">
        <div className="nav-drop-item-t">Products</div>
        <div className="nav-drop-item-d">Deskchime, IamVector, DialonCloud and more</div>
      </Link>
    </div>
  );

  const ddResources = (
    <div className="nav-drop nav-drop-simple">
      <div className="nav-drop-head">Resources</div>
      <Link href="/insights" className="nav-drop-item">
        <div className="nav-drop-item-t">Insights</div>
        <div className="nav-drop-item-d">Technical writing and engineering POV</div>
      </Link>
      <Link href="/resources/blog" className="nav-drop-item">
        <div className="nav-drop-item-t">Blog</div>
        <div className="nav-drop-item-d">Broader articles and practical guides</div>
      </Link>
    </div>
  );

  const ddCompany = (
    <div className="nav-drop nav-drop-simple">
      <div className="nav-drop-head">Company</div>
      <Link href="/about" className="nav-drop-item">
        <div className="nav-drop-item-t">About</div>
        <div className="nav-drop-item-d">Our story and positioning</div>
      </Link>
      <Link href="/team" className="nav-drop-item">
        <div className="nav-drop-item-t">Team</div>
        <div className="nav-drop-item-d">The people behind the work</div>
      </Link>
      <Link href="/how-we-work" className="nav-drop-item">
        <div className="nav-drop-item-t">How we work</div>
        <div className="nav-drop-item-d">Our engineering process</div>
      </Link>
      <Link href="/careers" className="nav-drop-item">
        <div className="nav-drop-item-t">Careers</div>
        <div className="nav-drop-item-d">Open roles</div>
      </Link>
      <div style={{ borderTop: '1px solid var(--line-soft)', margin: '6px 8px 2px' }} />
      <Link href="/foundation" className="nav-drop-item">
        <div className="nav-drop-item-t" style={{ color: 'var(--tq)' }}>Foundation</div>
        <div className="nav-drop-item-d">Social impact and community</div>
      </Link>
    </div>
  );

  // ── Mobile accordion group ────────────────────────────────────────────────────

  const MobileGroup = ({
    id, label, href, children,
  }: {
    id: string; label: string; href: string; children: React.ReactNode;
  }) => (
    <div className="nav-mob-acc">
      <button
        className={`nav-mob-acc-btn${expanded[id] ? ' open' : ''}`}
        onClick={() => toggle(id)}
      >
        <span>{label}</span>
        <ChevronIcon size={12} />
      </button>
      {expanded[id] && (
        <div className="nav-mob-acc-body">
          <Link href={href} className="nav-mob-acc-link nav-mob-acc-viewall" onClick={closeMobile}>
            View all {label} <span className="icon-arrow" aria-hidden="true" />
          </Link>
          {children}
        </div>
      )}
    </div>
  );

  return (
    <>
      <nav className={classes}>
        <div className="wrap nav-inner">
          {/* Logo */}
          <Link href="/" className="nav-logo" aria-label="Zasya Solutions — home">
            <Image
              src={dark ? '/assets/logo-white.png' : '/assets/logo-black.png'}
              alt="Zasya Solutions"
              width={168} height={38}
              className="nav-logo-img"
              priority
            />
          </Link>

          {/* Desktop nav */}
          <div className="nav-items">
            <div className="nav-item">
              <Link href="/solutions" className="nav-link">Solutions <ChevronIcon /></Link>
              {ddSolutions}
            </div>
            <div className="nav-item">
              <Link href="/services" className="nav-link">Services <ChevronIcon /></Link>
              {ddServices}
            </div>
            <div className="nav-item">
              <Link href="/industries" className="nav-link">Industries <ChevronIcon /></Link>
              {ddIndustries}
            </div>
            <div className="nav-item">
              <Link href="/case-studies" className="nav-link">Work <ChevronIcon /></Link>
              {ddWork}
            </div>
            <div className="nav-item">
              <Link href="/insights" className="nav-link">Resources <ChevronIcon /></Link>
              {ddResources}
            </div>
            <div className="nav-item">
              <Link href="/about" className="nav-link">Company <ChevronIcon /></Link>
              {ddCompany}
            </div>
          </div>

          <Link href="/contact" className="btn btn-primary btn-sm nav-cta">
            Book a call <span className="arr">→</span>
          </Link>

          <button className="nav-mobile-btn" onClick={() => setMobileOpen(true)} aria-label="Open menu">
            <svg width="22" height="16" viewBox="0 0 22 16" fill="none">
              <line x1="0" y1="2" x2="22" y2="2" stroke="currentColor" strokeWidth="2"/>
              <line x1="0" y1="8" x2="22" y2="8" stroke="currentColor" strokeWidth="2"/>
              <line x1="0" y1="14" x2="22" y2="14" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div className={`nav-mobile-overlay${mobileOpen ? ' open' : ''}`}>
        {/* Header row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexShrink: 0 }}>
          <Link href="/" onClick={closeMobile} aria-label="Home">
            <Image src="/assets/logo-white.png" alt="Zasya Solutions" width={130} height={30} priority />
          </Link>
          <button
            onClick={closeMobile}
            style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.55)', fontSize: 32, cursor: 'pointer', lineHeight: 1, padding: '0 4px' }}
            aria-label="Close menu"
          >×</button>
        </div>

        {/* Accordion sections */}
        <MobileGroup id="solutions" label="Solutions" href="/solutions">
          {SOLUTIONS.map((s) => (
            <Link key={s.slug} href={`/solutions/${s.slug}`} className="nav-mob-acc-link" onClick={closeMobile}>
              {s.title}
            </Link>
          ))}
        </MobileGroup>

        <MobileGroup id="services" label="Services" href="/services">
          {SERVICE_PILLARS.map((p) => (
            <Link key={p.slug} href={`/services/${p.slug}`} className="nav-mob-acc-link" onClick={closeMobile}>
              {p.num} · {p.title}
            </Link>
          ))}
        </MobileGroup>

        <MobileGroup id="industries" label="Industries" href="/industries">
          {INDUSTRIES.map((i) => (
            <Link key={i.slug} href={`/industries/${i.slug}`} className="nav-mob-acc-link" onClick={closeMobile}>
              {i.name}
            </Link>
          ))}
        </MobileGroup>

        <MobileGroup id="work" label="Work" href="/case-studies">
          <Link href="/case-studies" className="nav-mob-acc-link" onClick={closeMobile}>Case Studies</Link>
          <Link href="/products" className="nav-mob-acc-link" onClick={closeMobile}>Products</Link>
        </MobileGroup>

        <MobileGroup id="resources" label="Resources" href="/insights">
          <Link href="/insights" className="nav-mob-acc-link" onClick={closeMobile}>Insights</Link>
          <Link href="/resources/blog" className="nav-mob-acc-link" onClick={closeMobile}>Blog</Link>
        </MobileGroup>

        <MobileGroup id="company" label="Company" href="/about">
          <Link href="/about" className="nav-mob-acc-link" onClick={closeMobile}>About</Link>
          <Link href="/team" className="nav-mob-acc-link" onClick={closeMobile}>Team</Link>
          <Link href="/how-we-work" className="nav-mob-acc-link" onClick={closeMobile}>How we work</Link>
          <Link href="/careers" className="nav-mob-acc-link" onClick={closeMobile}>Careers</Link>
          <Link href="/foundation" className="nav-mob-acc-link" onClick={closeMobile}>Foundation</Link>
        </MobileGroup>

        {/* CTA */}
        <Link
          href="/contact"
          onClick={closeMobile}
          style={{
            display: 'block', marginTop: 24, background: 'var(--teal)', color: '#fff',
            fontFamily: 'var(--mono)', fontSize: 13, letterSpacing: '.04em',
            padding: '16px 20px', borderRadius: 12, textDecoration: 'none', textAlign: 'center',
            flexShrink: 0,
          }}
        >
          Book a call <span className="icon-arrow" aria-hidden="true" />
        </Link>
      </div>
    </>
  );
}

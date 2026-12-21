import Link from 'next/link';
import { SOLUTIONS, SERVICES, INDUSTRIES } from '@/data';

// ── Curated footer lists ────────────────────────────────────────────────────
const FOOTER_SOLUTION_SLUGS = [
  'ai-business-automation',
  'workflow-automation',
  'ecommerce-operations-automation',
  'email-marketing-automation',
  'crm-lead-automation',
  'logistics-system-modernization',
];

const FOOTER_SERVICE_SLUGS = [
  'custom-software-development',
  'ai-workflow-automation',
  'business-process-automation',
  'email-marketing-systems',
  'technical-seo',
  'paid-ads-campaign-management',
  'video-production',
  'graphic-design',
];

// ── Social icon components (compact SVG) ─────────────────────────────────────
function IconLinkedIn() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  );
}
function IconX() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L2.25 2.25h6.888l4.261 5.638 5.845-5.638z"/>
    </svg>
  );
}
function IconInstagram() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
    </svg>
  );
}
function IconFacebook() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
  );
}
function IconYouTube() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
    </svg>
  );
}

const SOCIAL_LINKS = [
  { label: 'Follow Zasya Solutions on LinkedIn',  href: 'https://www.linkedin.com/company/zasya-solutions', Icon: IconLinkedIn },
  { label: 'Follow Zasya Solutions on X',         href: 'https://x.com/zasyasolutions',                    Icon: IconX },
  { label: 'Follow Zasya Solutions on Instagram', href: 'https://www.instagram.com/zasyasolutions/',        Icon: IconInstagram },
  { label: 'Follow Zasya Solutions on Facebook',  href: 'https://www.facebook.com/zasyasolutions',          Icon: IconFacebook },
  { label: 'Subscribe on YouTube',                href: 'https://www.youtube.com/@zasyasolutions',          Icon: IconYouTube },
];

export default function Footer() {
  const footerSolutions = FOOTER_SOLUTION_SLUGS
    .map((slug) => SOLUTIONS.find((s) => s.slug === slug))
    .filter(Boolean) as typeof SOLUTIONS;

  const footerServices = FOOTER_SERVICE_SLUGS
    .map((slug) => SERVICES.find((s) => s.slug === slug))
    .filter(Boolean) as typeof SERVICES;

  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">

          {/* ── Column 1: Brand + CTAs + address + social ── */}
          <div className="footer-intro">
            <div className="footer-brand">Zasya Solutions</div>
            <p className="footer-copy">
              We build AI-enabled workflows, custom software, ecommerce systems, internal tools, and growth infrastructure that reduce manual work and make teams more effective.
            </p>

            {/* Contact + address */}
            <div className="footer-contact-block">
              <a href="mailto:hello@zasyasolutions.com" className="footer-contact-email">
                hello@zasyasolutions.com
              </a>
              <p className="footer-address">
                1st Floor, Hall No. 102, STPI Building, SDA Complex,<br />
                Kasumpti, Shimla, Himachal Pradesh 171009
              </p>
            </div>

            {/* Social icons */}
            <div className="footer-social">
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-a"
                  aria-label={label}
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* ── Column 2: Solutions ── */}
          <div className="footer-col">
            <div className="footer-col-h">Solutions</div>
            {footerSolutions.map((s) => (
              <Link key={s.slug} href={`/solutions/${s.slug}`} className="footer-link">{s.title}</Link>
            ))}
            <Link href="/solutions" className="footer-link footer-link-accent">All solutions <span className="icon-arrow" aria-hidden="true" /></Link>
          </div>

          {/* ── Column 3: Services ── */}
          <div className="footer-col">
            <div className="footer-col-h">Services</div>
            {footerServices.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="footer-link">{s.title}</Link>
            ))}
            <Link href="/services" className="footer-link footer-link-accent">All services <span className="icon-arrow" aria-hidden="true" /></Link>
          </div>

          {/* ── Column 4: Industries + Work & Resources ── */}
          <div className="footer-col">
            <div className="footer-col-h">Industries</div>
            {INDUSTRIES.map((i) => (
              <Link key={i.slug} href={`/industries/${i.slug}`} className="footer-link">{i.name}</Link>
            ))}
            <Link href="/industries" className="footer-link footer-link-accent">All industries <span className="icon-arrow" aria-hidden="true" /></Link>

            <div className="footer-col-section">
              <div className="footer-col-h">Work & Resources</div>
              <Link href="/case-studies" className="footer-link">Case Studies</Link>
              <Link href="/products" className="footer-link">Products</Link>
              <Link href="/insights" className="footer-link">Insights</Link>
              <Link href="/resources/blog" className="footer-link">Blog</Link>
            </div>
          </div>

          {/* ── Column 5: Company + Legal ── */}
          <div className="footer-col">
            <div className="footer-col-h">Company</div>
            <Link href="/about" className="footer-link">About</Link>
            <Link href="/team" className="footer-link">Team</Link>
            <Link href="/how-we-work" className="footer-link">How We Work</Link>
            <Link href="/careers" className="footer-link">Careers</Link>
            <Link href="/foundation" className="footer-link">Foundation</Link>
            <Link href="/contact" className="footer-link">Contact</Link>

            <div className="footer-col-section">
              <div className="footer-col-h">Legal</div>
              <Link href="/privacy-policy" className="footer-link">Privacy Policy</Link>
              <Link href="/terms-and-conditions" className="footer-link">Terms &amp; Conditions</Link>
              <Link href="/refund-policy" className="footer-link">Refund Policy</Link>
            </div>
          </div>

        </div>

        {/* ── Bottom bar ── */}
        <div className="footer-bottom">
          <span className="footer-sig">© 2026 Zasya Solutions · Growing together</span>
          <span className="footer-sig">&lt;growing together/&gt;</span>
        </div>

        <div className="footer-wordmark">zasya.</div>
      </div>
    </footer>
  );
}

import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import BookingProvider from '@/components/BookingProvider';
import DialoncloudWidget from '@/components/DialoncloudWidget';
import LeadSourceCapture from '@/components/LeadSourceCapture';
import ApolloTracker from '@/components/ApolloTracker';
import { Inter, Roboto, JetBrains_Mono } from 'next/font/google';
import Nav from '@/components/v3/Nav';
import Footer from '@/components/v3/Footer';
import Breadcrumbs from '@/components/v3/Breadcrumbs';
import SiteChrome from '@/components/v3/SiteChrome';
import RouteFade from '@/components/v3/RouteFade';
import { buildCrumbLabels } from '@/lib/crumbs';
import JsonLd from '@/components/JsonLd';
import { assertNoPlaceholders } from '@/data/placeholders';
import { OG_IMAGE } from '@/lib/seo';
import { SOCIAL_LINKS } from '@/data';
import { POSTAL_ADDRESS } from '@/lib/company';
import './globals.css';
import './v3.css';

// V4's typeface set — three faces, one job each (BrandGuidelines §04). Inter
// replaced Archivo as the display face in the V4 port; Oxanium went before it.
// Inter carries 600/700 only: the book's whole display scale lives there, and
// loading 800/900 would invite a weight the system does not use.
/* ⚠️ `style` INCLUDES ITALIC, AND IT IS LOAD-BEARING. Added 2026-09-09. Without
   it every `<em>` in the system — the `/email-marketing-agency` h1, the retention block
   headline, WordPress article bodies via `.v3-prose em` — renders as a browser
   shear of the upright face rather than Inter's drawn italic. That is passable
   in body copy and visibly soft at the h1's clamp ceiling of 62px. Dropping this
   option does not break a build; it silently degrades three surfaces. */
const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600', '700'], style: ['normal', 'italic'], variable: '--font-inter', display: 'swap' });
const roboto = Roboto({ subsets: ['latin'], weight: ['400', '500', '700'], variable: '--font-roboto', display: 'swap' });
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-jetbrains', display: 'swap' });

// GA4 renders only when a real measurement ID is configured. It replaced a GTM
// container loader that had sat here unconfigured since it was written — one tag
// system rather than two, so a GA4 tag added inside GTM later cannot double-count.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const GOOGLE_SITE_VERIFICATION = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
// Indexing OFF by default (staging). Set NEXT_PUBLIC_ALLOW_INDEXING=true in prod.
// Keep in sync with the robots.txt gate in next-sitemap.config.js.
const ALLOW_INDEXING = process.env.NEXT_PUBLIC_ALLOW_INDEXING === 'true';

/**
 * ONE POSITIONING STRING, USED EVERYWHERE IT IS NEEDED.
 *
 * These four surfaces — the fallback <title>, the OG title, the Twitter title
 * and the Organization `slogan` — used to carry four separate strings, all of
 * them "Meaningful automation for modern businesses" or a variation. That
 * tagline appears **nowhere in `../../zasya-strategy/`**: it predates the
 * ecosystem positioning and was never retired from the machine-readable layer
 * when the pages were rewritten. So `/` said "Digital Ecosystem Builders",
 * `llms.txt` said "builds connected digital ecosystems", and the social card
 * every LinkedIn paste renders said the old thing.
 *
 * The title matches `/`'s own absolute title (`src/app/page.tsx`) on purpose:
 * this is the fallback for a route that sets none, and a fallback that
 * contradicts the homepage is a fallback nobody checked.
 */
const BRAND_TITLE = 'Zasya Solutions — Digital Ecosystem Builders';

/**
 * The site-wide description, and the one the OG and Twitter cards share.
 *
 * Written to fail the test in `01-positioning.md` §8.3 — *"if a sentence would
 * still be true about a list of unconnected projects, it is the wrong
 * sentence."* The Layer names are capitalised because §8.2 fixes them as proper
 * nouns, and the AI qualifier is there because §4 is explicit: we are **not an
 * AI company**, and a description that leads with AI sells the demo.
 */
const BRAND_DESCRIPTION =
  'Build, Connect, Automate, Grow. Zasya builds and connects your systems, automates the manual work and helps you grow. One group, three brands.';

export const metadata: Metadata = {
  metadataBase: new URL('https://zasyasolutions.com'),
  title: {
    default: BRAND_TITLE,
    template: '%s — Zasya Solutions',
  },
  description: BRAND_DESCRIPTION,
  // Ordered by what the GSC export actually earns impressions for, with the
  // ecosystem terms the positioning is built on added ahead of them. 'meaningful
  // automation' is gone with the rest of the retired tagline.
  keywords: ['digital ecosystem', 'systems integration', 'workflow automation', 'ecommerce automation', 'custom software development', 'application modernization', 'internal tools', 'AI workflows', 'email marketing systems', 'MVP development', 'Zasya Solutions'],
  authors: [{ name: 'Zasya Solutions' }],
  robots: ALLOW_INDEXING
    ? { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } }
    : { index: false, follow: false, googleBot: { index: false, follow: false } },
  openGraph: {
    type: 'website',
    siteName: 'Zasya Solutions',
    title: BRAND_TITLE,
    description: BRAND_DESCRIPTION,
    url: 'https://zasyasolutions.com/',
    locale: 'en_US',
    // STATED, not inherited from the file convention. Left implicit, Next emits
    // `/opengraph-image?<hash>` — no trailing slash — and `trailingSlash: true`
    // makes that a 308. Scrapers are not browsers and several will not follow a
    // redirect for an image, which is the reasoning already written down on
    // OG_IMAGE in lib/seo.ts. Every route going through `socialMeta` already
    // emitted the slashed form; the root did not, so the homepage card was the
    // one that could fail.
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: BRAND_TITLE,
    description: BRAND_DESCRIPTION,
    images: [OG_IMAGE.url],
  },
  icons: { icon: [{ url: '/assets/favicon.ico' }, { url: '/assets/icon.png', type: 'image/png' }], apple: '/assets/icon.png' },
  ...(GOOGLE_SITE_VERIFICATION ? { verification: { google: GOOGLE_SITE_VERIFICATION } } : {}),
};

// Next supplies width/initialScale as defaults, but stating them keeps the
// contract visible — an edit to this object would otherwise drop them silently.
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#10d9a3',
};

const orgSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  // Shared node id. The detail templates emit their own thinner Organization
  // and reference this one as `provider`/`publisher` by `@id`, so a parser
  // resolves one company instead of three unrelated ones per page.
  '@id': 'https://zasyasolutions.com/#organization',
  name: 'Zasya Solutions',
  alternateName: 'Zasya',
  url: 'https://zasyasolutions.com',
  logo: 'https://zasyasolutions.com/assets/logo-black.png',
  email: 'hello@zasyasolutions.com',
  // The entity description an answer engine reads before it reads any page.
  // It said "an AI automation and custom systems partner" — the pre-ecosystem
  // positioning, leading with the one word `01-positioning.md` §4 rules out.
  description: BRAND_DESCRIPTION,
  slogan: 'We build connected digital ecosystems that create value.',
  foundingDate: '2015',
  address: POSTAL_ADDRESS,
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    email: 'hello@zasyasolutions.com',
    areaServed: 'Worldwide',
    availableLanguage: 'English',
  },
  // Same array the footer's icon row renders, so a profile URL cannot be
  // right in one surface and stale in the other. See SOCIAL_LINKS in
  // src/data/index.ts.
  sameAs: SOCIAL_LINKS.map((social) => social.href),
  // What the company knows, not what it sells. The old list was ten service
  // names — the 17-item menu `01-positioning.md` §7 says the ecosystem model
  // replaced — with nothing in it about connecting systems, which is the whole
  // proposition. The service entities stay because they are what the GSC export
  // earns impressions for; the first four are the model they sit inside.
  knowsAbout: [
    'Digital Ecosystem Engineering', 'Systems Integration', 'API Integration', 'Workflow Automation',
    'Application Modernization', 'Ecommerce Automation', 'AI Implementation', 'Custom Software Development',
    'Internal Tools', 'DevOps', 'MVP Development', 'Logistics System Integration', 'Email Marketing Automation',
  ],
  areaServed: 'Worldwide',
};

/**
 * THE THREE ROOT NODES ARE JOINED BY `@id`, AND THAT IS THE POINT.
 *
 * Only `orgSchema` carried an `@id`. These two had none, so a consumer reading
 * the page got three unlinked graphs — an Organization, a WebSite and a
 * ProfessionalService, all named "Zasya Solutions", with nothing stating they
 * are one entity. That is the difference between three claims about three
 * things and one entity described three ways, and entity resolution is most of
 * what a generative engine does with a page before it decides whether to cite
 * it.
 *
 * `case-studies/[slug]` already references `#organization` this way; this makes
 * the node it points at part of a graph rather than a coincidence of names.
 *
 * ⚠️ NO `potentialAction` / `SearchAction`, DELIBERATELY. The obvious addition
 * here is a sitewide search action, and it would be a lie: the only search on
 * the site is the `/insights` filter, which is React state in
 * `useInsightsFilter` and puts nothing in the URL. There is no `?q=` route that
 * returns results, so a `SearchAction` naming one would advertise an endpoint
 * that ignores its parameter. Same rule as an unsourced metric — omit it rather
 * than assert it. Add it the day the filter is moved into the query string.
 */
const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': 'https://zasyasolutions.com/#website',
  name: 'Zasya Solutions',
  url: 'https://zasyasolutions.com',
  inLanguage: 'en',
  publisher: { '@id': 'https://zasyasolutions.com/#organization' },
};

const professionalServiceSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': 'https://zasyasolutions.com/#professionalservice',
  parentOrganization: { '@id': 'https://zasyasolutions.com/#organization' },
  name: 'Zasya Solutions',
  image: 'https://zasyasolutions.com/assets/logo-black.png',
  email: 'hello@zasyasolutions.com',
  url: 'https://zasyasolutions.com',
  priceRange: '$$-$$$',
  serviceType: ['Software Engineering', 'AI Development', 'DevOps', 'Ecommerce Automation', 'Application Modernization'],
  address: POSTAL_ADDRESS,
};

// Every route renders through the root layout, so there is no page that can be
// built around this. It is a no-op unless NEXT_PUBLIC_ALLOW_INDEXING is true.
// See src/data/placeholders.ts for why a comment would not have been enough.
//
// This still guards the 16 image slots. Two gates used to stand here; the
// second, `assertCreditsResolved()`, is gone (2026-09-11) — it blocked an
// indexed build until seven Unsplash photographs carried photographer names, on
// the stated premise that the license required them. It does not: attribution
// is "appreciated", never required. See the note at the top of src/data/photos.ts.
assertNoPlaceholders();

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${roboto.variable} ${jetbrainsMono.variable}`}>
      <head>
        <JsonLd data={orgSchema} />
        <JsonLd data={websiteSchema} />
        <JsonLd data={professionalServiceSchema} />
        {GA_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_ID}');`}
            </Script>
          </>
        )}
        <ApolloTracker />
        {/* DialOnCloud site assistant (T-29250): our own chat widget, served by the DialOnCloud
            backend. The key is the public site key of prod site 1 (it is meant to be in page HTML).
            To take the widget off the site, remove this tag or disable the site in DialOnCloud. */}
        <Script
          id="dialoncloud-site-assistant"
          src="https://dialoncloud.com/dct.js"
          data-assistant-key="sa_2e064c0c7475b1845391cb1b5dae35eb"
          strategy="afterInteractive"
        />
      </head>
      {/* The V3 scope. It lived on each page while the port ran route-by-route;
          every route is ported, so it is hoisted here and the per-page wrappers
          are gone. Next step is folding v3.css tokens onto :root and dropping
          the .v3 selector entirely. */}
      <body className="v3">
        {/* One chrome on every route EXCEPT the wedge landing pages.
            `SiteChrome` carries the reasoning and the measurement behind that
            exception; the short version is that a cold-email landing page
            serving the 17-service menu is a funnel leak, and those pages render
            their own logo bar and legal strip in place of what is dropped here.

            The crumb goes with the nav rather than staying: on a page with no
            nav it is the only remaining trail, and a trail is navigation. The
            wedge's logo bar carries the one link home. */}
        <SiteChrome>
          <Nav />
          {/* §06 puts a trail on every page except Home. Mounted here rather
              than per page so a route cannot ship without one — the labels are
              resolved from the records on the server, see src/lib/crumbs.ts. */}
          <Breadcrumbs labels={await buildCrumbLabels()} />
        </SiteChrome>
        {/* `RouteFade` IS the `<main>` — it re-keys the element on the pathname
            so a route change fades in rather than snapping. It deliberately
            does not wrap `<main>`: an extra node in here breaks the
            `main > .v3-hero.v3-field` match that colors the crumbs bar. The
            component carries the full reasoning and the two things that must
            not be added to it. */}
        <RouteFade>{children}</RouteFade>
        <SiteChrome>
          <Footer />
        </SiteChrome>
        {/* First-touch lead source (T-28773): remembers where a visitor first arrived. */}
        <LeadSourceCapture />
        {/* Turns every booking link on the site into an overlay. Mounted here
            rather than per page so a route cannot ship a CTA that does not
            open — see `src/lib/booking.ts` for the one place the URL lives. */}
        <BookingProvider />
        {/* The DialOnCloud chat widget (T-28779): renders nothing unless
            NEXT_PUBLIC_DIALONCLOUD_WIDGET_SRC is set, and never on /for/*. */}
        <DialoncloudWidget />
      </body>
    </html>
  );
}

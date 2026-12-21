import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import RevealWrapper from '@/components/RevealWrapper';
import JsonLd from '@/components/JsonLd';
import SiteChrome from '@/components/SiteChrome';
import './globals.css';

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || 'GTM-XXXXXXX';
const FONT_IMPORT_CSS = "@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;1,9..144,300;1,9..144,400&family=Poppins:wght@400;500;600;700;800&display=swap');";

export const metadata: Metadata = {
  metadataBase: new URL('https://zasyasolutions.com'),
  title: {
    default: 'Zasya Solutions — Meaningful Automation for Modern Businesses | AI Workflows, Custom Software, Ecommerce Automation',
    template: '%s — Zasya Solutions',
  },
  description: 'Zasya Solutions builds AI-enabled workflows, custom software, ecommerce automations, email marketing systems, internal tools, and connected platforms that reduce manual work and create real business value.',
  keywords: ['AI automation', 'ecommerce automation', 'custom software development', 'AI workflows', 'internal tools', 'email marketing systems', 'application modernization', 'MVP development', 'Zasya Solutions', 'meaningful automation'],
  authors: [{ name: 'Zasya Solutions' }],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  openGraph: {
    type: 'website',
    siteName: 'Zasya Solutions',
    title: 'Zasya Solutions — Meaningful Automation for Modern Businesses',
    description: 'We help growing companies build AI-enabled workflows, custom software, ecommerce automations, email marketing systems, and internal tools.',
    url: 'https://zasyasolutions.com/',
    locale: 'en_US',
    images: [{ url: '/assets/logo-black.png', width: 400, height: 100, alt: 'Zasya Solutions' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zasya Solutions — Meaningful Automation for Modern Businesses',
    description: 'AI workflows, ecommerce automations, custom software, and internal tools that reduce manual work and create real business value.',
    images: ['/assets/logo-black.png'],
  },
  icons: { icon: [{ url: '/assets/favicon.ico' }, { url: '/assets/icon.png', type: 'image/png' }], apple: '/assets/icon.png' },
};

export const viewport: Viewport = {
  themeColor: '#0ccad9',
};

const orgSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Zasya Solutions',
  alternateName: 'Zasya',
  url: 'https://zasyasolutions.com',
  logo: 'https://zasyasolutions.com/assets/logo-black.png',
  email: 'hello@zasyasolutions.com',
  description: 'Zasya Solutions is an AI automation and custom systems partner helping growing businesses build intelligent workflows, ecommerce automations, internal tools, and connected platforms.',
  slogan: 'Meaningful automation for modern businesses.',
  foundingDate: '2015',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '1st Floor, Hall No. 102, STPI Building, SDA Complex, Kasumpti',
    addressLocality: 'Shimla',
    addressRegion: 'Himachal Pradesh',
    postalCode: '171009',
    addressCountry: 'IN',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    email: 'hello@zasyasolutions.com',
    areaServed: 'Worldwide',
    availableLanguage: 'English',
  },
  sameAs: [
    'https://www.linkedin.com/company/zasya-solutions',
    'https://x.com/zasyasolutions',
    'https://www.instagram.com/zasyasolutions/',
    'https://www.facebook.com/zasyasolutions',
    'https://www.youtube.com/@zasyasolutions',
  ],
  knowsAbout: ['Application Modernization', 'AI Implementation', 'Ecommerce Automation', 'DevOps', 'Custom Software Development', 'SaaS Development', 'Internal Tools', 'MVP Development', 'Data Attribution', 'Logistics System Integration'],
  areaServed: 'Worldwide',
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Zasya Solutions',
  url: 'https://zasyasolutions.com',
};

const professionalServiceSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Zasya Solutions',
  image: 'https://zasyasolutions.com/assets/logo-black.png',
  email: 'hello@zasyasolutions.com',
  url: 'https://zasyasolutions.com',
  priceRange: '$$-$$$',
  serviceType: ['Software Engineering', 'AI Development', 'DevOps', 'Ecommerce Automation', 'Application Modernization'],
  address: {
    '@type': 'PostalAddress',
    streetAddress: '1st Floor, Hall No. 102, STPI Building, SDA Complex, Kasumpti',
    addressLocality: 'Shimla',
    addressRegion: 'Himachal Pradesh',
    postalCode: '171009',
    addressCountry: 'IN',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <style id="zasya-font-import" dangerouslySetInnerHTML={{ __html: FONT_IMPORT_CSS }} />
        <JsonLd data={orgSchema} />
        <JsonLd data={websiteSchema} />
        <JsonLd data={professionalServiceSchema} />
        {/* GTM */}
        <Script id="gtm-head" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
      </head>
      <body>
        {/* GTM noscript */}
        <noscript>
          <iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`} height="0" width="0" style={{ display: 'none', visibility: 'hidden' }} />
        </noscript>
        <SiteChrome>
          <RevealWrapper>
            <main>{children}</main>
          </RevealWrapper>
        </SiteChrome>
      </body>
    </html>
  );
}

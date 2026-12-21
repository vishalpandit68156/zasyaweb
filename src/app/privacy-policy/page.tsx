import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import PageHero from '@/components/PageHero';
import { Section } from '@/components/v3';
import JsonLd from '@/components/JsonLd';
import CompanyAddress from '@/components/CompanyAddress';
import { COMPANY_ADDRESS_LINES, COMPANY_LEGAL_NAME, COMPANY_NAME } from '@/lib/company';

export const metadata: Metadata = pageMeta({
  title: 'Privacy Policy',
  description: 'How Zasya Solutions collects, uses, protects and manages personal information submitted through our website, contact forms, project inquiries and newsletters.',
  url: 'https://zasyasolutions.com/privacy-policy/',
});

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://zasyasolutions.com/' },
    { '@type': 'ListItem', position: 2, name: 'Privacy Policy', item: 'https://zasyasolutions.com/privacy-policy/' },
  ],
};

const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Privacy Policy | Zasya Solutions',
  description:
    'Read the Zasya Solutions Privacy Policy to understand how we collect, use, protect, and manage personal information submitted through our website and services.',
  url: 'https://zasyasolutions.com/privacy-policy/',
  publisher: { '@type': 'Organization', name: 'Zasya Solutions', url: 'https://zasyasolutions.com' },
};

type Section = {
  n: string;
  t: string;
  p: string[];
  list?: string[];
  p2?: string[];
  list2?: string[];
};

const sections: Section[] = [
  {
    n: '1',
    t: 'Who we are',
    p: [
      'For the purpose of this Privacy Policy, "Zasya Solutions," "we," "our," or "us" refers to:',
      'Zasya Solutions provides software engineering, AI automation, ecommerce automation, internal tools, web and mobile application development, email marketing systems, technical SEO, creative production, and related technology services.',
    ],
    list: [
      COMPANY_NAME,
      COMPANY_LEGAL_NAME,
      ...COMPANY_ADDRESS_LINES,
      'Email: hello@zasyasolutions.com',
    ],
  },
  {
    n: '2',
    t: 'Information we collect',
    p: ['We may collect information that you voluntarily provide to us, including:'],
    list: [
      'Name',
      'Email address',
      'Phone number',
      'Company name',
      'Website URL',
      'Project details',
      'Service requirements',
      'Messages submitted through contact forms',
      'Newsletter subscription details',
      'Booking or consultation details',
      'Any files, links, or supporting information you choose to share',
    ],
    p2: ['We may also collect limited technical and usage information automatically when you visit our website, such as:'],
    list2: [
      'IP address',
      'Browser type',
      'Device information',
      'Pages visited',
      'Referring website',
      'Time spent on pages',
      'Approximate location based on IP',
      'Cookie and analytics data',
    ],
  },
  {
    n: '3',
    t: 'How we use your information',
    p: ['We may use the information we collect to:'],
    list: [
      'Respond to your inquiries',
      'Schedule calls or consultations',
      'Prepare proposals or estimates',
      'Provide services requested by you',
      'Manage project communication',
      'Improve our website and services',
      'Send newsletters or updates if you subscribe',
      'Analyze website performance and user behavior',
      'Maintain security and prevent misuse',
      'Comply with legal or regulatory obligations',
    ],
    p2: ['We do not use your information for purposes unrelated to our business without a lawful basis or your consent where required.'],
  },
  {
    n: '4',
    t: 'Contact forms, project inquiries, and booking requests',
    p: [
      'When you submit a contact form, quote request, project estimate, or booking request, we use the information you provide to understand your requirement and respond appropriately.',
      'Submitting a form does not create a client relationship unless a separate proposal, agreement, or written confirmation is accepted by both parties.',
    ],
  },
  {
    n: '5',
    t: 'Newsletter and marketing communication',
    p: [
      'If you subscribe to our newsletter or updates, we may use your email address to send relevant updates, insights, service announcements, product news, or educational content.',
      'You may unsubscribe from marketing emails at any time by using the unsubscribe link in the email or contacting us at hello@zasyasolutions.com.',
    ],
  },
  {
    n: '6',
    t: 'Cookies and analytics',
    p: [
      'Our website may use cookies and similar technologies to improve user experience, understand how visitors use the website, measure performance, and support marketing or analytics activities.',
      'Cookies may help us understand:',
    ],
    list: [
      'Which pages are visited',
      'How visitors navigate the site',
      'What content performs better',
      'Which sources send traffic to our website',
      'How website functionality can be improved',
    ],
    p2: ['You can control or disable cookies through your browser settings. Some parts of the website may not function properly if cookies are disabled.'],
  },
  {
    n: '7',
    t: 'Third-party tools and service providers',
    p: [
      'We may use trusted third-party tools and service providers to operate our website, communicate with users, manage analytics, host data, process forms, send emails, or deliver services.',
      'These may include categories such as:',
    ],
    list: [
      'Website hosting providers',
      'Analytics tools',
      'Email service providers',
      'CRM or communication tools',
      'Project management tools',
      'Cloud infrastructure providers',
      'Payment or invoicing providers, if applicable',
    ],
    p2: ['We only share information with such providers to the extent necessary for business operations, service delivery, security, analytics, or legal compliance.'],
  },
  {
    n: '8',
    t: 'Data security',
    p: [
      'We take reasonable technical and organizational measures to protect personal information from unauthorized access, misuse, loss, alteration, or disclosure.',
      'These measures may include:',
    ],
    list: [
      'Access controls',
      'Secure hosting',
      'Encrypted communication where applicable',
      'Restricted internal access',
      'Reasonable monitoring and administrative safeguards',
    ],
    p2: ['However, no internet-based system can be guaranteed to be completely secure. You share information with us at your own risk.'],
  },
  {
    n: '9',
    t: 'Data retention',
    p: ['We retain personal information only for as long as reasonably necessary for the purpose for which it was collected, including:'],
    list: [
      'Responding to inquiries',
      'Maintaining business records',
      'Managing client relationships',
      'Complying with legal obligations',
      'Resolving disputes',
      'Improving services',
    ],
    p2: ['If information is no longer required, we may delete, anonymize, or securely archive it.'],
  },
  {
    n: '10',
    t: 'Disclosure of information',
    p: ['We do not sell your personal information.', 'We may disclose information only when:'],
    list: [
      'You have provided consent',
      'It is necessary to provide a requested service',
      'It is required by law or legal process',
      'It is necessary to protect our rights, safety, or property',
      'It is shared with trusted service providers supporting our operations',
    ],
  },
  {
    n: '11',
    t: 'Your rights and choices',
    p: ['Depending on applicable law, you may have the right to:'],
    list: [
      'Request access to your personal information',
      'Request correction of inaccurate information',
      'Request deletion of your information where legally permissible',
      'Withdraw consent for marketing communication',
      'Ask how your information is being used',
      'Request that we stop processing certain information',
    ],
    p2: [
      'To make a request, contact us at hello@zasyasolutions.com.',
      'We may need to verify your identity before responding to certain requests.',
    ],
  },
  {
    n: '12',
    t: 'External links',
    p: [
      'Our website may contain links to third-party websites, products, tools, or resources. We are not responsible for the privacy practices, content, or security of third-party websites.',
      'You should review the privacy policies of those websites before sharing information with them.',
    ],
  },
  {
    n: '13',
    t: "Children's privacy",
    p: ['Our website and services are intended for businesses and professional users. We do not knowingly collect personal information from children. If you believe a child has provided us personal information, please contact us and we will take reasonable steps to remove it.'],
  },
  {
    n: '14',
    t: 'Changes to this Privacy Policy',
    p: [
      'We may update this Privacy Policy from time to time. Any updates will be posted on this page with a revised "Last updated" date.',
      'Continued use of our website after changes are posted means you accept the updated Privacy Policy.',
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={webPageSchema} />

      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        sub="This policy explains how Zasya Solutions collects, uses, protects, and manages personal information submitted through our website, contact channels, inquiries, and services."
        breadcrumbs={[{ label: 'Privacy Policy' }]}
      >
        <p className="v3-legal-updated">
          Last updated: 7 May 2026
        </p>
      </PageHero>

      <Section>
        <div className="v3-prose v3-legal">
          <div className="v3-legal-intro">
            <p>Zasya Solutions respects your privacy and is committed to protecting the personal information you share with us.</p>
            <p>This Privacy Policy explains how we collect, use, store, protect, and disclose information when you visit our website, contact us, subscribe to our updates, request a quote, book a call, use our forms, or engage with our services.</p>
            <p>This policy applies to <strong>https://zasyasolutions.com</strong> and any related pages, forms, resources, landing pages, or contact channels operated by Zasya Solutions.</p>
          </div>

          {sections.map((section) => (
            <article key={section.n} className="v3-legal-sec">
              <p className="v3-legal-n">{String(section.n).padStart(2, '0')}</p>
              <h2>{section.t}</h2>
              {section.p.map((line) => (
                <p key={line}>{line}</p>
              ))}
              {section.list && (
                <ul>
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              {section.p2?.map((line) => (
                <p key={line}>{line}</p>
              ))}
              {section.list2 && (
                <ul>
                  {section.list2.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}

          <article className="v3-legal-sec">
            <p className="v3-legal-n">15</p>
              <h2>Contact us</h2>
            <p>For questions about this Privacy Policy or how we handle personal information, contact us at:</p>
            <CompanyAddress />
          </article>
        </div>
      </Section>
    </>
  );
}

import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import PageHero from '@/components/PageHero';
import { Section } from '@/components/v3';
import JsonLd from '@/components/JsonLd';
import CompanyAddress from '@/components/CompanyAddress';
import { COMPANY_LEGAL_NAME, COMPANY_NAME } from '@/lib/company';

export const metadata: Metadata = pageMeta({
  title: 'Terms & Conditions',
  description: 'The Zasya Solutions Terms & Conditions governing use of our website, services, proposals, project communication, content and intellectual property.',
  url: 'https://zasyasolutions.com/terms-and-conditions/',
});

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://zasyasolutions.com/' },
    { '@type': 'ListItem', position: 2, name: 'Terms & Conditions', item: 'https://zasyasolutions.com/terms-and-conditions/' },
  ],
};

const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Terms & Conditions | Zasya Solutions',
  description:
    'Read the Zasya Solutions Terms & Conditions governing website use, service engagement, intellectual property, limitations, and legal terms.',
  url: 'https://zasyasolutions.com/terms-and-conditions/',
  publisher: { '@type': 'Organization', name: 'Zasya Solutions', url: 'https://zasyasolutions.com' },
};

type Section = {
  n: string;
  t: string;
  p: string[];
  list?: string[];
  p2?: string[];
};

const sections: Section[] = [
  {
    n: '1',
    t: 'Definitions',
    p: ['For the purpose of these Terms & Conditions:'],
    list: [
      `"Company," "we," "our," or "us" means ${COMPANY_NAME} / ${COMPANY_LEGAL_NAME}.`,
      '"Website" means https://zasyasolutions.com and related pages, forms, resources, landing pages, and content operated by Zasya Solutions.',
      '"User," "you," or "your" means any person or organization accessing the Website, submitting information, contacting us, or using our services.',
      '"Services" means software engineering, AI automation, ecommerce automation, web and mobile application development, internal tools, API integrations, email marketing systems, technical SEO, UI/UX, creative production, consulting, and related services offered by Zasya Solutions.',
      '"Content" means text, graphics, images, videos, designs, case studies, resources, blog posts, service descriptions, downloadable material, and other material available on the Website.',
    ],
  },
  {
    n: '2',
    t: 'Use of the website',
    p: ['You may use our website for lawful purposes only.', 'You agree not to:'],
    list: [
      'Use the website for unlawful, harmful, fraudulent, or abusive activity',
      'Attempt to interfere with website security or functionality',
      'Submit false, misleading, offensive, or unlawful content',
      'Attempt unauthorized access to systems, servers, or data',
      'Copy, scrape, or reproduce website content without permission',
      'Send spam or malicious material through our forms',
      'Misrepresent your identity, company, or affiliation',
      'Use the website in a way that violates applicable laws or third-party rights',
    ],
    p2: ['We may restrict, suspend, or block access to the website if we believe these terms are being violated.'],
  },
  {
    n: '3',
    t: 'Website content',
    p: [
      'The content on this website is provided for general informational and business communication purposes.',
      'We make reasonable efforts to keep website content accurate and up to date, but we do not guarantee that all content is complete, current, error-free, or suitable for every use case.',
      'Service descriptions, case studies, insights, estimates, project examples, and outcomes are provided for informational purposes and do not constitute a binding offer unless included in a signed proposal, agreement, or statement of work.',
    ],
  },
  {
    n: '4',
    t: 'Services and project engagement',
    p: [
      'Submitting a contact form, booking a call, requesting an estimate, or discussing a project does not automatically create a client relationship.',
      'A formal engagement begins only when both parties agree in writing to a proposal, statement of work, quotation, contract, purchase order, or other written agreement.',
      'Project scope, timelines, deliverables, payment terms, intellectual property terms, support terms, and cancellation terms will be governed by the applicable written agreement between Zasya Solutions and the client.',
      'If there is a conflict between these Terms & Conditions and a signed written agreement, the signed agreement will apply to the extent of the conflict.',
    ],
  },
  {
    n: '5',
    t: 'Estimates, proposals, and timelines',
    p: ['Any estimate, project cost, timeline, or delivery plan shared through the website, project estimator, consultation, proposal, or communication is indicative unless expressly confirmed in a signed agreement.', 'Actual effort, cost, and timelines may change based on:'],
    list: [
      'Scope changes',
      'Requirement changes',
      'Third-party dependencies',
      'Client feedback delays',
      'Technical complexity',
      'Integration limitations',
      'Data quality',
      'Approval cycles',
      'Additional requested features',
    ],
    p2: ['We aim to communicate changes clearly and reasonably.'],
  },
  {
    n: '6',
    t: 'Payments',
    p: ['Payment terms for services will be defined in the applicable proposal, invoice, statement of work, or written agreement.', 'Unless otherwise agreed:'],
    list: [
      'Work may begin only after agreed advance payment or written confirmation',
      'Invoices must be paid by the due date stated on the invoice',
      'Delayed payments may delay project timelines',
      'Zasya Solutions may pause work for unpaid invoices',
      'Taxes, bank fees, payment gateway charges, or transfer charges may be additional where applicable',
    ],
  },
  {
    n: '7',
    t: 'Intellectual property',
    p: ['Unless otherwise agreed in writing:'],
    list: [
      'Zasya Solutions retains ownership of its pre-existing tools, frameworks, libraries, templates, processes, know-how, and reusable components.',
      'Client-specific deliverables created and paid for under a written agreement may be assigned or licensed to the client according to that agreement.',
      'Website content, branding, text, graphics, code snippets, case-study layouts, designs, and resources on the Zasya Solutions website remain the property of Zasya Solutions or its licensors.',
      'You may not copy, reproduce, modify, distribute, or commercially exploit website content without written permission.',
    ],
    p2: ['Any open-source components or third-party tools used in a project remain governed by their respective licenses.'],
  },
  {
    n: '8',
    t: 'Client materials and permissions',
    p: ['If you provide content, data, credentials, brand assets, images, documents, business information, or third-party access to us, you confirm that:'],
    list: [
      'You have the right to share such materials with us',
      'The materials do not violate third-party rights',
      'The information provided is accurate to the best of your knowledge',
      'You grant us permission to use those materials for the purpose of providing services',
    ],
    p2: ['You are responsible for ensuring that any client-provided materials comply with applicable laws and permissions.'],
  },
  {
    n: '9',
    t: 'Third-party services',
    p: ['Our services and website may involve third-party platforms, tools, APIs, hosting providers, payment gateways, analytics tools, communication services, AI model providers, email platforms, ecommerce platforms, or other third-party services.', 'Examples may include:'],
    list: [
      'Cloud infrastructure',
      'OpenAI or other AI providers',
      'Google services',
      'Shopify',
      'Klaviyo',
      'Twilio',
      'Payment gateways',
      'Analytics tools',
      'CRM tools',
      'Project management tools',
      'Email platforms',
    ],
    p2: ['We are not responsible for downtime, pricing changes, data policies, feature changes, API limitations, or service disruptions caused by third-party providers.', 'Use of third-party services may be subject to their separate terms and policies.'],
  },
  {
    n: '10',
    t: 'AI-enabled services',
    p: ['Some Zasya Solutions services may involve AI-assisted workflows, automation, content generation, summarization, classification, recommendations, or decision-support tools.', 'AI-generated outputs may require human review. We do not guarantee that AI outputs will always be accurate, complete, unbiased, or suitable for every business, legal, financial, medical, or compliance decision.', 'Clients remain responsible for reviewing and approving AI-assisted outputs before relying on them in production or business-critical use.'],
  },
  {
    n: '11',
    t: 'Case studies, testimonials, and portfolio references',
    p: ['We may display case studies, testimonials, project summaries, logos, or portfolio references only where we have permission or where information is already public and appropriate to reference.', 'If you are a client and want any public reference changed or removed, contact us at hello@zasyasolutions.com.', 'We will review the request and take reasonable action.'],
  },
  {
    n: '12',
    t: 'Confidentiality',
    p: ['Where confidential information is shared as part of a project or discussion, both parties should protect such information with reasonable care.', 'Confidentiality obligations may be further defined in a separate non-disclosure agreement, proposal, statement of work, or contract.'],
  },
  {
    n: '13',
    t: 'Disclaimer of warranties',
    p: ['The website and its content are provided on an "as is" and "as available" basis.', 'To the maximum extent permitted by law, Zasya Solutions disclaims all warranties, express or implied, including but not limited to:'],
    list: [
      'Accuracy',
      'Completeness',
      'Availability',
      'Fitness for a particular purpose',
      'Non-infringement',
      'Security',
      'Uninterrupted access',
      'Error-free operation',
    ],
    p2: ['We do not guarantee that the website, services, or third-party tools will always be available, secure, uninterrupted, or free from errors.'],
  },
  {
    n: '14',
    t: 'Limitation of liability',
    p: ['To the maximum extent permitted by law, Zasya Solutions shall not be liable for any indirect, incidental, special, consequential, punitive, or exemplary damages, including but not limited to:'],
    list: [
      'Loss of profits',
      'Loss of revenue',
      'Loss of data',
      'Business interruption',
      'Loss of goodwill',
      'Loss caused by third-party services',
      'Loss caused by reliance on website content',
    ],
    p2: ['Where liability cannot be excluded by law, our liability will be limited to the maximum extent permitted under applicable law.'],
  },
  {
    n: '15',
    t: 'Indemnity',
    p: ['You agree to indemnify and hold harmless Zasya Solutions, its partners, employees, contractors, officers, and affiliates from any claims, damages, liabilities, losses, costs, or expenses arising from:'],
    list: [
      'Your use of the website',
      'Your breach of these Terms & Conditions',
      'Your violation of any law or third-party rights',
      'Materials or information you provide to us',
      'Misuse of services or deliverables',
    ],
  },
  {
    n: '16',
    t: 'External links',
    p: ['The website may include links to third-party websites or resources. We are not responsible for the content, security, accuracy, or policies of third-party websites.', 'Accessing third-party links is at your own risk.'],
  },
  {
    n: '17',
    t: 'Privacy',
    p: ['Use of the website is also governed by our Privacy Policy: https://zasyasolutions.com/privacy-policy/'],
  },
  {
    n: '18',
    t: 'Changes to these Terms',
    p: ['We may update these Terms & Conditions from time to time. Updated terms will be posted on this page with a revised "Last updated" date.', 'Continued use of the website after changes are posted means you accept the updated terms.'],
  },
  {
    n: '19',
    t: 'Governing law and jurisdiction',
    p: ['These Terms & Conditions shall be governed by the laws of India.', 'Subject to applicable law and any written agreement between the parties, disputes shall be subject to the jurisdiction of the competent courts at Shimla, Himachal Pradesh, India.', 'Where appropriate, the parties may first attempt to resolve disputes amicably before initiating formal proceedings.'],
  },
];

export default function TermsAndConditionsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={webPageSchema} />

      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        sub="These terms govern access to and use of the Zasya Solutions website, service pages, resources, inquiries, and related communication channels."
        breadcrumbs={[{ label: 'Terms & Conditions' }]}
      >
        <p className="v3-legal-updated">
          Last updated: 7 May 2026
        </p>
      </PageHero>

      <Section>
        <div className="v3-prose v3-legal">
          <div className="v3-legal-intro">
            <p>These Terms & Conditions govern your access to and use of the Zasya Solutions website, content, forms, resources, service pages, project inquiries, and related communication channels.</p>
            <p>By accessing or using our website, submitting a form, requesting a quote, booking a call, or engaging with us, you agree to these Terms & Conditions.</p>
            <p>If you do not agree with these terms, please do not use our website or services.</p>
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
            </article>
          ))}

          <article className="v3-legal-sec">
            <p className="v3-legal-n">20</p>
              <h2>Contact us</h2>
            <p>For questions about these Terms & Conditions, contact us at:</p>
            <CompanyAddress />
          </article>
        </div>
      </Section>
    </>
  );
}

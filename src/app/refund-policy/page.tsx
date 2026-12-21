import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import PageHero from '@/components/PageHero';
import { Section } from '@/components/v3';
import JsonLd from '@/components/JsonLd';
import CompanyAddress from '@/components/CompanyAddress';

export const metadata: Metadata = pageMeta({
  title: 'Refund Policy',
  description: 'The Zasya Solutions Refund Policy for custom software development, digital services, consulting, retainers, subscriptions and deposits.',
  url: 'https://zasyasolutions.com/refund-policy/',
});

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://zasyasolutions.com/' },
    { '@type': 'ListItem', position: 2, name: 'Refund Policy', item: 'https://zasyasolutions.com/refund-policy/' },
  ],
};

const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Refund Policy | Zasya Solutions',
  description:
    'The Zasya Solutions Refund Policy for custom software development, digital services, consulting, retainers, subscriptions and deposits.',
  url: 'https://zasyasolutions.com/refund-policy/',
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
    t: 'Scope of this policy',
    p: ['This policy applies to payments made to Zasya Solutions for:'],
    list: [
      'Software development services',
      'Web development services',
      'Mobile app development services',
      'AI and automation services',
      'Ecommerce automation services',
      'API integrations',
      'Technical SEO and growth services',
      'UI/UX design',
      'Graphic design',
      'Video production',
      'Consulting',
      'Project retainers',
      'Maintenance or support plans',
      'Digital deliverables',
      'Other custom technology or creative services',
    ],
    p2: ['If a separate agreement, proposal, invoice, statement of work, or contract includes refund or cancellation terms, those terms will take priority over this general policy.'],
  },
  {
    n: '2',
    t: 'Custom services are generally non-refundable once work begins',
    p: [
      'Most Zasya Solutions services are customized for a specific client, project, business, workflow, or requirement.',
      'Once work has started, payments are generally non-refundable because resources, planning, research, design, engineering, communication, project management, or delivery effort may already have been allocated.',
      'This includes, but is not limited to:',
    ],
    list: [
      'Discovery or consultation work',
      'Strategy and planning',
      'Design work',
      'Development work',
      'Automation setup',
      'Technical audits',
      'SEO work',
      'Email marketing setup',
      'Video or graphic production',
      'Research',
      'Project management',
      'Third-party tool setup',
      'Custom implementation',
    ],
  },
  {
    n: '3',
    t: 'Advance payments and deposits',
    p: ['Advance payments, deposits, booking fees, or milestone retainers may be required before work begins.', 'Unless otherwise agreed in writing:'],
    list: [
      'Advance payments are used to reserve project capacity and begin project work',
      'Deposits are generally non-refundable once work has started',
      'If a project is cancelled before any work begins, a refund may be considered after deducting administrative, transaction, or planning costs',
    ],
  },
  {
    n: '4',
    t: 'Milestone-based projects',
    p: ['For milestone-based projects:'],
    list: [
      'Completed milestones are non-refundable',
      'Approved deliverables are non-refundable',
      'Work already performed is non-refundable',
      'Pending future milestones may be cancelled according to the written agreement',
    ],
    p2: ['If a client cancels a project midway, Zasya Solutions may invoice for completed work, work in progress, committed resources, third-party costs, and any unpaid approved milestone.'],
  },
  {
    n: '5',
    t: 'Retainers, support plans, and recurring services',
    p: ['For retainers, maintenance plans, monthly support, marketing services, or recurring engagements:'],
    list: [
      'Fees are generally non-refundable once the billing period has started',
      'Unused hours or unused capacity may not automatically carry forward unless agreed in writing',
      'Cancellation notice requirements, if any, will follow the proposal, invoice, or agreement',
    ],
    p2: ['Where no separate notice period is defined, we recommend that cancellation requests be sent at least 15 days before the next billing cycle.'],
  },
  {
    n: '6',
    t: 'Digital products, downloadable files, and digital deliverables',
    p: ['Due to the nature of digital products and digital deliverables, refunds are generally not issued once access has been provided, files have been delivered, work has been shared, or digital material has been downloaded.', 'However, we may review refund requests on a case-by-case basis for issues such as:'],
    list: [
      'Duplicate payment',
      'Incorrect billing',
      'Payment made by mistake before work started',
      'Service not yet initiated',
      'Technical issue caused by our system preventing access to a paid deliverable',
    ],
    p2: ['Refund approval remains at the reasonable discretion of Zasya Solutions unless otherwise required by law or agreed in writing.'],
  },
  {
    n: '7',
    t: 'Third-party costs are non-refundable',
    p: ['Certain project costs may involve third-party tools, platforms, subscriptions, APIs, hosting, domains, plugins, themes, stock assets, AI model usage, communication tools, payment gateways, or other external services.', 'Third-party costs are generally non-refundable once purchased, activated, consumed, or committed.', 'Examples include:'],
    list: [
      'Hosting',
      'Domains',
      'Paid plugins',
      'Themes',
      'Stock media',
      'Cloud services',
      'API usage',
      'AI model usage',
      'Email platform fees',
      'SMS/call charges',
      'Payment gateway fees',
      'Software subscriptions',
    ],
  },
  {
    n: '8',
    t: 'Refund review process',
    p: ['To request a refund review, contact us at hello@zasyasolutions.com.', 'Include:'],
    list: [
      'Name',
      'Company name',
      'Invoice number',
      'Payment date',
      'Amount paid',
      'Service/project name',
      'Reason for refund request',
      'Any supporting details',
    ],
    p2: ['We will review the request and respond within a reasonable timeframe.'],
  },
  {
    n: '9',
    t: 'Refund method and timeline',
    p: ['If a refund is approved:'],
    list: [
      'The refund will usually be processed through the original payment method where possible',
      'Bank, payment gateway, currency conversion, or transaction charges may be deducted where applicable',
      'Refund timelines may depend on banks, payment gateways, or payment processors',
    ],
  },
  {
    n: '10',
    t: 'No guarantee of refund',
    p: ['Submitting a refund request does not guarantee approval.', 'Zasya Solutions will make reasonable efforts to resolve genuine issues, but refund decisions will depend on:'],
    list: [
      'Work already completed',
      'Resources already allocated',
      'Milestones approved',
      'Time spent',
      'Third-party costs incurred',
      'Contractual terms',
      'Reason for cancellation or refund',
      'Applicable law',
    ],
  },
  {
    n: '11',
    t: 'Our commitment',
    p: ['Your satisfaction matters to us. If the outcome is not what you expected, we encourage you to contact us so we can understand the concern and try to resolve it reasonably.', 'Where possible, we may offer:'],
    list: [
      'Clarification',
      'Correction',
      'Revision',
      'Replacement deliverable',
      'Additional support',
      'Partial credit',
      'Partial refund, if appropriate',
    ],
    p2: ['The specific resolution will depend on the nature of the issue and the applicable agreement.'],
  },
];

export default function RefundPolicyPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={webPageSchema} />

      <PageHero
        eyebrow="Legal"
        title="Refund Policy"
        sub="This policy explains how refunds, cancellations, deposits, project payments, subscriptions, and service fees are handled by Zasya Solutions."
        breadcrumbs={[{ label: 'Refund Policy' }]}
      >
        <p className="v3-legal-updated">
          Last updated: 7 May 2026
        </p>
      </PageHero>

      <Section>
        <div className="v3-prose v3-legal">
          <div className="v3-legal-intro">
            <p>This Refund Policy explains how refunds, cancellations, deposits, project payments, subscriptions, and service fees are handled by Zasya Solutions.</p>
            <p>Because our work often involves custom services, consulting, software development, strategy, design, automation, technical implementation, and digital deliverables, refund eligibility depends on the nature of the engagement and the work already performed.</p>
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
            <p className="v3-legal-n">12</p>
              <h2>Contact us</h2>
            <p>For refund or billing-related questions, contact us at:</p>
            <CompanyAddress />
          </article>
        </div>
      </Section>
    </>
  );
}

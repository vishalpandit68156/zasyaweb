import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Refund Policy | Zasya Solutions',
  description: 'Refund policy for Zasya Solutions covering project work, billing, and scope-based commercial agreements.',
  alternates: { canonical: 'https://zasyasolutions.com/refund-policy/' },
};

const sections = [
  {
    title: 'Service-based billing',
    body: [
      'Most Zasya Solutions engagements are scoped service projects, retainers, or milestone-based delivery agreements rather than off-the-shelf product purchases.',
      'Because work begins with planning, engineering time, research, and delivery allocation, payments already applied to completed or in-progress work are generally non-refundable unless otherwise stated in the signed agreement.',
    ],
  },
  {
    title: 'When refunds may be considered',
    body: [
      'If a billing error occurs, or if a payment was made in duplicate, we will review the issue and correct it as quickly as possible.',
      'If a project has not started and no delivery resources have been allocated, any refund decision will be handled according to the relevant proposal or contract terms.',
    ],
  },
  {
    title: 'Project-specific terms',
    body: [
      'Some engagements may include milestone adjustments, cancellation clauses, or payment treatment that differs from this general policy. In those cases, the signed client agreement takes precedence.',
      'We recommend raising any commercial concern early so we can resolve it quickly and fairly.',
    ],
  },
  {
    title: 'Contact',
    body: [
      'For billing or refund questions, contact hello@zasyasolutions.com with your company name, invoice reference, and a short description of the issue.',
    ],
  },
];

export default function RefundPolicyPage() {
  return (
    <LegalPage
      eyebrow="Refund Policy"
      title="Refund Policy"
      summary="How refunds and billing corrections are handled for Zasya Solutions service engagements."
      sections={sections}
    />
  );
}

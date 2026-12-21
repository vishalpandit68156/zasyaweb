import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Terms and Conditions | Zasya Solutions',
  description: 'Terms and conditions for using the Zasya Solutions website and engaging with our services.',
  alternates: { canonical: 'https://zasyasolutions.com/terms-and-conditions/' },
};

const sections = [
  {
    title: 'Website use',
    body: [
      'By using this website, you agree to use it only for lawful purposes and in a way that does not interfere with its security, availability, or normal operation.',
      'All content on this site is provided for general information about Zasya Solutions, our services, and our products. It may be updated as our offerings evolve.',
    ],
  },
  {
    title: 'Commercial engagement',
    body: [
      'Project scope, timelines, fees, deliverables, and support commitments are governed by the specific proposal, contract, or statement of work agreed with each client.',
      'Nothing on this website creates a service obligation until both parties have agreed to the commercial terms in writing.',
    ],
  },
  {
    title: 'Intellectual property',
    body: [
      'Unless otherwise stated, the content, branding, and materials on this website are owned by or licensed to Zasya Solutions. You may not reuse or redistribute them in a misleading or unauthorized way.',
      'Client project ownership, licensing, and handover terms are defined separately in the relevant service agreement.',
    ],
  },
  {
    title: 'Contact',
    body: [
      'If you need clarification on these terms before starting a project, contact hello@zasyasolutions.com and we will help you with the relevant agreement details.',
    ],
  },
];

export default function TermsAndConditionsPage() {
  return (
    <LegalPage
      eyebrow="Terms and Conditions"
      title="Terms and Conditions"
      summary="The baseline terms for using this website and understanding how formal client engagements are established."
      sections={sections}
    />
  );
}

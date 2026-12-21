import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Privacy Policy | Zasya Solutions',
  description: 'Privacy policy for Zasya Solutions covering information collection, usage, storage, and contact options.',
  alternates: { canonical: 'https://zasyasolutions.com/privacy-policy/' },
};

const sections = [
  {
    title: 'Information we collect',
    body: [
      'We collect the information you choose to share with us through forms, email, meetings, and project discussions. This may include your name, company name, email address, phone number, project requirements, and any business context you provide while requesting our services.',
      'We may also collect standard website usage information such as browser type, device information, and pages visited so we can understand how the site is being used and improve its performance.',
    ],
  },
  {
    title: 'How we use information',
    body: [
      'We use the information you submit to respond to enquiries, evaluate project fit, deliver services, improve communication, and maintain a record of ongoing commercial conversations.',
      'We do not sell your personal information. When we use trusted service providers for hosting, analytics, or communication, they only receive the data needed to perform that service.',
    ],
  },
  {
    title: 'Data handling and retention',
    body: [
      'We retain business enquiry and project information only for as long as it is reasonably needed for service delivery, compliance, security, or follow-up communication.',
      'If you would like us to update or delete your information where applicable, you can contact us directly and we will review the request in line with our legal and operational obligations.',
    ],
  },
  {
    title: 'Contact',
    body: [
      'Questions about this policy can be sent to hello@zasyasolutions.com. We will do our best to respond promptly and clearly.',
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      eyebrow="Privacy Policy"
      title="Privacy Policy"
      summary="How Zasya Solutions collects, uses, and manages information shared through this website and our client conversations."
      sections={sections}
    />
  );
}

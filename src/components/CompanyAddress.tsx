import { COMPANY_NAME, COMPANY_LEGAL_NAME, COMPANY_ADDRESS_LINES } from '@/lib/company';

/**
 * The registered-office block at the foot of each legal page.
 *
 * Privacy, Terms and Refunds rendered this identically three times. Styling
 * lives in `v3.css` under `.v3-legal-address`; the content lives in
 * `lib/company.ts`. Neither belongs in a page.
 */
export default function CompanyAddress() {
  return (
    <address className="v3-legal-address">
      <p>{COMPANY_NAME}</p>
      <p>{COMPANY_LEGAL_NAME}</p>
      {COMPANY_ADDRESS_LINES.map((line) => (
        <p key={line}>{line}</p>
      ))}
      <p>Email: hello@zasyasolutions.com</p>
      <p>Website: https://zasyasolutions.com</p>
    </address>
  );
}

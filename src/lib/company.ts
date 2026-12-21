/**
 * Everything the site knows about where the company is.
 *
 * ⚠️ THIS IS THE ONE PLACE. Do not inline "Kasumpti", "171009" or
 * "WEBZASYA-SOLUTIONS LLP" anywhere else in `src/`.
 *
 * This was seven hardcoded copies across five files until 2026-09-16 — two
 * schema blocks in `app/layout.tsx`, one in `app/about/page.tsx`, a partial
 * one in `app/contact/page.tsx`, and the visible block on each of the three
 * legal pages. `doc/company-audit.md` records what that cost: a design
 * artboard drifted to `Hall No. 103, ITPI Building, IDA Complex` and nobody
 * noticed, because nothing in the repo was able to disagree with it.
 *
 * The visible block and `POSTAL_ADDRESS.streetAddress` say the same thing in
 * two shapes — line-broken for a human, one field for a parser. Keep them in
 * step. An address that reads one way to a visitor and another way to a
 * crawler is the same drift in a smaller box.
 *
 * ── Why the landmark is missing ─────────────────────────────────────────────
 *
 * The Google Business Profile listing reads "…STPI Building, near SBI, SDA
 * Complex…". That landmark is deliberately absent here: it helps a driver
 * find the door, and inside `streetAddress` it is noise in structured data.
 * Everything else matches the GBP listing character for character, which is
 * what Google cross-checks. Do not let the two drift apart.
 */

export const COMPANY_NAME = 'Zasya Solutions';

/** The registered entity. Legal pages name it; marketing copy does not. */
export const COMPANY_LEGAL_NAME = 'WEBZASYA-SOLUTIONS LLP';

/**
 * The registered-office block, one line per rendered row.
 *
 * The trailing commas are part of the lines: these render as consecutive
 * `<p>` elements, so the punctuation has to carry the run-on that the line
 * break would otherwise swallow.
 */
export const COMPANY_ADDRESS_LINES = [
  '1st Floor, Hall No. 102, STPI Building,',
  'SDA Complex, Kasumpti,',
  'Shimla, Himachal Pradesh 171009, India',
] as const;

/**
 * The schema.org form. Spread into any Organization, ProfessionalService or
 * ContactPage schema — `address: POSTAL_ADDRESS` and nothing else.
 *
 * All five fields or none: a `LocalBusiness`-family entity with a locality
 * but no `streetAddress`/`postalCode` is a weaker claim than no address at
 * all, and `/contact` shipped exactly that until it read from here.
 */
export const POSTAL_ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: '1st Floor, Hall No. 102, STPI Building, SDA Complex, Kasumpti',
  addressLocality: 'Shimla',
  addressRegion: 'Himachal Pradesh',
  postalCode: '171009',
  addressCountry: 'IN',
} as const;

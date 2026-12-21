/**
 * `/email-marketing-agency/` — the email marketing agency page (T-29171).
 *
 * Replaces the old lifecycle-email URL (301 in next.config.ts). Copy only; the page is
 * `src/app/email-marketing-agency/page.tsx`. The lead form, booking widget and the
 * free-audit offer are the ones the old page used, still in `src/data/lifecycleEmail.ts`.
 *
 * Rules for this file:
 *   · Every paragraph is at most two sentences (tests/emailAgencyPage.test.ts).
 *   · The only figures are the cleared Gojiberry set, unnamed in the labels
 *     (same rows as `retention.stats` in lifecycleEmail.ts). No other number.
 *   · The Klaviyo line is TEXT ONLY: "Enrolled in the Klaviyo Partner Program".
 *     Source: Anil, 2026-11-24, Starter tier partner account, no referred clients.
 *     Never a badge or logo; never a tier, certification or referred-client claim.
 */
import type { FAQ } from '@/data';

export const EMAIL_AGENCY = {
  seoTitle: 'Email Marketing Automation Agency for Shopify & Klaviyo | Zasya',
  seoDesc:
    'Email marketing agency for Shopify brands: Klaviyo flows, campaigns, segmentation and deliverability on your real store data. Free flow audit.',
  h1: 'Email marketing automation for Shopify brands, built in Klaviyo',

  hero: {
    eyebrow: 'Email marketing agency',
    lede: 'We audit, build and run the Klaviyo flows and campaigns for your Shopify store, wired to your real order and product data.',
    primaryLabel: 'Get a free Klaviyo flow audit',
    primaryHref: '#brief',
    secondaryLabel: 'Book a call',
    secondaryHref: '#start',
  },

  headings: {
    who: 'Who it is for',
    what: 'What we do',
    proof: 'Proof from one Klaviyo rebuild',
    why: 'Why Zasya',
    faq: 'Questions we get first',
    closing: 'Start with a free flow audit',
    // T-29190: sections restored from the old lifecycle page. Headings use the page's keywords.
    design: 'Email design for Klaviyo flows and campaigns',
    watch: 'Watch how email marketing automation converts',
    framework: 'How our email marketing automation fits together',
    leaks: 'Four leaks we look for in every Klaviyo account',
    engine: 'Klaviyo deliverability, backed by our own sending platform',
    shorts: 'Klaviyo flow tips from our channel',
    deliverability: 'Inbox placement: the plumbing comes first',
    phases: 'Your first 30 days, step by step',
  },

  /**
   * Pills under the retention figures. Klaviyo: enrolled in the Partner Program (Anil, 2026-11-24).
   * Shopify: owner attestation 2026-09-09 (see `hero.partners` in lifecycleEmail.ts) and the same
   * claim already published on the Shopify service page. DialOnCloud: ours. No tier, no logo.
   */
  partnerPills: ['Klaviyo', 'Shopify · Partner', 'DialOnCloud · ours'],

  who: {
    eyebrow: 'Who it is for',
    lede: 'Shopify and DTC brands that sell on Klaviyo, or are moving to it.',
    points: [
      { title: 'On Klaviyo already', body: 'Flows exist but nobody is sure what they earn or where they leak.' },
      { title: 'Moving from Mailchimp', body: 'You want the move done properly, with flows and lists rebuilt on store data.' },
      { title: 'Moving from Omnisend', body: 'You want Klaviyo’s depth without losing what already works.' },
    ],
  },

  what: {
    eyebrow: 'What we do',
    cards: [
      { title: 'Klaviyo flow audit', body: 'We read every flow against the data it can see and list what leaks, in order of value.' },
      { title: 'Core flows', body: 'Welcome, abandoned cart and checkout, browse, post-purchase, win-back and back in stock.' },
      { title: 'Campaign calendar and scheduling', body: 'A planned send calendar, built, scheduled and reviewed each cycle.' },
      { title: 'Segmentation and deliverability', body: 'Clean segments, authentication and list hygiene, so mail reaches the inbox.' },
      { title: 'Shopify data and integration', body: 'Orders, products, stock and fulfillment state connected to Klaviyo, so sends match reality.' },
      { title: 'Migration to Klaviyo', body: 'Move from Mailchimp or Omnisend with flows, lists and history rebuilt on store data.' },
    ],
  },

  proof: {
    eyebrow: 'Proof',
    body: 'One Shopify client’s Klaviyo rebuild: audit first, then segmentation, list hygiene, lifecycle flows and campaigns. These are that client’s results, not an average.',
    stats: [
      { value: '$14K+', label: 'Email revenue generated, one client' },
      { value: '45–55%', label: 'Open rates achieved, same client' },
      { value: '76%', label: 'Revenue from automated flows, same client' },
    ],
    linkLabel: 'Read the case study',
    href: '/case-studies/gojiberry-klaviyo-automation/',
  },

  why: {
    eyebrow: 'Why Zasya',
    store: 'We build and connect your store, so your email runs on real store data.',
    dialoncloud: {
      text: 'We build our own outreach product, DialOnCloud, so we know how email, calls and CRM data fit together from the inside.',
      linkLabel: 'See DialOnCloud',
      href: '/products/dialoncloud/',
    },
    partner: 'Enrolled in the Klaviyo Partner Program',
  },

  faqs: [
    {
      q: 'Klaviyo or Mailchimp?',
      a: 'For a Shopify store that wants flows driven by order and product data, Klaviyo is usually the stronger fit. If Mailchimp is working for you, we will say so.',
    },
    {
      q: 'What is included?',
      a: 'The audit, the plan, the flow and campaign build, and the data connections that feed them. You own everything we build.',
    },
    {
      q: 'How fast can we start?',
      a: 'The flow audit is the first step and needs no commitment. Timing after that depends on how much of your data path already exists.',
    },
  ] as FAQ[],

  closing: {
    eyebrow: 'Start here',
    lede: 'Send us your Klaviyo details and get a free flow audit, or book a call with an engineer.',
    briefSummary: 'Get a free Klaviyo flow audit',
    briefLede: 'Tell us about your store and Klaviyo setup. An engineer reads it before replying.',
  },
} as const;

/**
 * /about copy (T-28796). Source: `zasya-strategy/positioning-2026-11.md` §0 and §9.
 *
 * Plain TypeScript so the node test runner can import it.
 *
 * ⚠️ NO NUMBER HERE WITHOUT A ROW IN `00-claims-register.md`. The only figure the
 * About page may carry is "since 2015" (§E), and it is not needed: this page is
 * the group story, not the track record. The case studies it links to carry the
 * proof. Never "our AI" / "our own AI" ("bring your own AI" is fine).
 */

export const ABOUT_TITLE = 'About Zasya — One Group, Three Brands';

export const ABOUT_DESCRIPTION =
  'Zasya builds and connects your systems, grows your business through Zasya Media and gives back through Zasya Foundation. Technology is the medium.';

/** The one line the footer family band echoes, linking here. */
export const ABOUT_GROUP_LINE = 'One group, three brands: we build and connect, we help you grow, we give back.';

export const ABOUT_PHILOSOPHY = {
  eyebrow: 'About Zasya',
  title: 'Technology is the medium, not the point.',
  lede: 'We simplify. A business should take the right decision at the right time, based on data and evidence, and technology is how we get it there.',
  body: [
    'Most companies are not short of tools. They are short of connection. The answer sits in one system, the question in another, and the decision gets made on a guess.',
    'So we start from the decision, not the technology. We connect what you already run, we say plainly when a simple rule would do the job, and we write the trade-offs down before we build.',
    'You bring your own AI if you want one. We connect it to your systems and carry out your strategy with rules, approvals and reporting.',
  ],
  /** Section titles for the three `body` paragraphs above, in order (T-29143). */
  points: [
    { title: 'Not short of tools, short of connection' },
    { title: 'Start from the decision' },
    { title: 'Bring your own AI' },
  ],
};

export interface AboutBrand {
  kicker: string;
  title: string;
  role: string;
  body: string;
  /** Where the card goes. Internal hrefs end in "/". */
  href: string;
  linkLabel: string;
  /** A second, external destination. Only set where the site already links the domain. */
  externalHref?: string;
  externalLabel?: string;
}

export const ABOUT_BRANDS: AboutBrand[] = [
  {
    kicker: 'You are here',
    title: 'Zasya Solutions',
    role: 'Builds and connects.',
    body: 'Software, integrations and automation. We build what is missing and connect what you already have into one ecosystem.',
    href: '/ecosystem/',
    linkLabel: 'The ecosystem model',
  },
  {
    kicker: 'zasyamedia.com',
    title: 'Zasya Media',
    role: 'Helps you grow.',
    body: 'Zasya Media, a division of Zasya Solutions, takes the work to the right people through creative, content, video and ads.',
    href: 'https://zasyamedia.com',
    linkLabel: 'Visit Zasya Media',
  },
  {
    kicker: 'Giving back',
    title: 'Zasya Foundation',
    role: 'Gives back.',
    body: 'Value we create is value we give back. Skills, time and profit go to education, opportunity and community work.',
    href: '/foundation/',
    linkLabel: 'What the Foundation does',
    externalHref: 'https://zasyafoundation.org',
    externalLabel: 'zasyafoundation.org',
  },
];

export const ABOUT_HOW = {
  eyebrow: 'How we work',
  title: 'Plain steps, written down.',
  body: 'Every engagement follows the same practical path: understand the problem, agree the end state, build, measure, improve. Nothing is a surprise because the decisions and trade-offs are on paper first.',
  href: '/how-we-work/',
  linkLabel: 'See how we work',
};

export const ABOUT_TEAM = {
  eyebrow: 'The team',
  title: 'Senior people who own the outcome.',
  body: 'The people who scope your work are the people who ship it. We are based in Shimla, Himachal Pradesh, and work with clients remotely across the US, the UK and Australia.',
  href: '/team/',
  linkLabel: 'Meet the team',
};

export const ABOUT_PROOF = {
  eyebrow: 'Proof',
  title: 'Read what we built, not what we say.',
  body: 'The case studies show the systems, the decisions behind them and how they run today.',
  studies: [
    { slug: 'trend-transport-logistics-automation', href: '/case-studies/trend-transport-logistics-automation/' },
    { slug: 'myspacover-ecommerce-automation', href: '/case-studies/myspacover-ecommerce-automation/' },
    { slug: 'gojiberry-klaviyo-automation', href: '/case-studies/gojiberry-klaviyo-automation/' },
  ],
  allHref: '/case-studies/',
  allLabel: 'All case studies',
};

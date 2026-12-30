/**
 * Copy for /email-marketing-agency exactly as the branding board draws it
 * ("ZC. Email marketing agency: the lifecycle page", T-29185). The board trims
 * several blocks from the longer strings in `lifecycleEmail.ts`; the page now
 * renders these so it matches the board word for word. Figures ($14K+, 45–55%,
 * 76%) stay in `emailAgency.ts`, where their register rows are cited.
 */
export const EMAIL_BOARD = {
  strip: ['email-16', 'email-01', 'email-12', 'email-06', 'email-17', 'email-02', 'email-19'],
  proofBody:
    'Audit first, then segmentation, list hygiene, lifecycle flows and campaigns. These are that client’s results, not an average.',
  proofStatLabels: ['email revenue generated', 'open rates achieved', 'of revenue from automated flows'],
  watchLabel: 'Watch the film, 1 min',
  stages: [
    {
      word: 'Grow',
      title: ['Collect the list, and', 'the consent, properly.'],
      body: 'Capture is wired to your catalog, so a signup is tagged with what the person was looking at and whether it was in stock.',
      fires: 'Catalog, stock level, consent state',
      items: ['On-site capture', 'SMS consent', 'Suppression and sunset rules'],
      kind: 'check',
    },
    {
      word: 'Convert',
      title: ['Turn subscribers into', 'first-time customers.'],
      body: 'Pre-purchase flows fire on live inventory rather than a date. A steady campaign cadence keeps the brand in the inbox between launches.',
      fires: 'Live inventory, browse and cart events',
      items: ['Welcome', 'Browse and cart abandon', 'Back in stock'],
      kind: 'mail',
    },
    {
      word: 'Retain',
      title: ['Send again, at the', 'moment it makes sense.'],
      body: 'Win-backs check fulfillment and support state before they send. The flow knows the parcel was late, so it stays quiet.',
      fires: 'Fulfillment state, subscriptions, support tickets',
      items: ['Replenishment', 'Win-back', 'Subscription save'],
      kind: 'mail',
    },
  ],
  esp: {
    title: 'Your ESP only knows what the website told it.',
    lede: 'A tracking event says someone looked at a product. It does not say the parcel is stuck in transit, the size sold out this morning, or the subscription renews on Friday.',
    theirs: {
      label: 'Typical agency setup',
      chain: ['Site event', 'Klaviyo', 'Send'],
      body: 'Nothing in that chain knows whether the item shipped, so the win-back goes to someone still waiting on their order.',
    },
    ours: {
      label: 'How we wire it',
      chain: ['Order', 'Inventory', 'Fulfillment', 'Klaviyo'],
      body: 'The flow knows the parcel is late, the size is out of stock and the subscription is due. It sends the right thing, or stays quiet.',
    },
  },
  leaks: [
    { title: 'Deliverability was never repaired', body: 'Half-configured authentication and years of unengaged contacts. Inbox placement is what is broken, not the program.' },
    { title: 'Flows fire on the wrong signal', body: 'Replenishment on a date instead of stock. Win-backs to customers with an open ticket. Timing by guesswork.' },
    { title: 'Attribution stopped being true', body: 'Client-side tracking degraded and nobody rebuilt it server-side. The numbers quietly stopped describing reality.' },
    { title: 'Ops and email are strangers', body: 'The warehouse knows about the delay. Email finds out from the customer’s angry reply.' },
  ],
  compare: {
    title: ['Most email marketing', 'agencies stop at Klaviyo.', 'We build the data path too.'],
    head: ['What to compare', 'A typical email marketing agency', 'Zasya Solutions'],
    rows: [
      ['Where the work happens', 'Works inside Klaviyo. Flows, copy, templates.', 'Works inside Klaviyo and Shopify, the warehouse, and the layer between.'],
      ['When data is missing', 'Raises a ticket with your developers, then waits.', 'Builds the missing data path ourselves, same sprint.'],
      ['What gets reported', 'Reports opens, clicks and platform-attributed revenue.', 'Rebuilds attribution server-side, reports against a holdout.'],
      ['What you keep', 'Hands you a program that degrades when the stack changes.', 'Hands you the runbooks, so your team owns it after we go.'],
      ['Deliverability', 'Treats the inbox as someone else’s problem.', 'Audits and fixes authentication, warm-up and suppression in week one.'],
      ['The tooling', 'Runs your program on software it only rents.', 'Built and runs its own multi-channel campaign platform.'],
      ['Scope', 'Stops at the ESP boundary.', 'Ecommerce, forms, paid and retention wired to the same data.'],
    ],
  },
  engine: {
    title: ['Klaviyo deliverability,', 'backed by our own', 'sending platform'],
    lede: 'DialOnCloud is the multi-channel campaign system we built, and our agency outreach sends from it.',
    facts: [
      { title: 'A send that retries never sends twice.', body: 'A failed batch can be replayed without a subscriber receiving the same message again.' },
      { title: 'Every send is metered before it leaves.', body: 'Limits per account, per sending provider and across the platform, so volume cannot spike past what a domain can carry.' },
      { title: 'New sending domains ramp on a schedule.', body: 'Warm-up is a stage in the send path, not a spreadsheet someone remembers to follow.' },
      { title: 'When reputation slips, sending backs off on its own.', body: 'A breaker watches the early signals and throttles before the damage, not after the report.' },
    ],
  },
  inbox: {
    title: 'Inbox placement: the plumbing comes first',
    lede: 'Every flow we add sends more mail against your domain reputation. We fix the sending path before we turn anything on, then monitor it for the length of the engagement.',
    cards: [
      { icon: 'shield', title: 'Authentication', body: 'SPF, DKIM and DMARC on a dedicated sending subdomain, so a campaign problem can never reach transactional or sales mail.' },
      { icon: 'filter', title: 'List hygiene', body: 'Bounces, unsubscribes and repeat non-openers are suppressed at source rather than flow by flow.' },
      { icon: 'gauge', title: 'Bulk sender rules', body: 'One-click unsubscribe, and complaints under Gmail and Yahoo’s 0.3% threshold, watched weekly.' },
      { icon: 'doc', title: 'Consent', body: 'Stored with the timestamp, source and scope you can produce. Preference changes stay auditable.' },
    ],
  },
  shortIds: ['huH4ALROGh8', '9Vy9OiKFO80', '7N1Vd7wnICk', 'N-nC4KfIVVI'],
  shortsTitle: 'Klaviyo flow tips from our channel',
  shortsLede: 'Watch a couple before you book, and the call starts further along.',
} as const;

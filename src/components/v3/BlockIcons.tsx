/**
 * The system's icon set.
 *
 * ⚠️ BrandGuidelines §05 says "the system has no icon set, and inventing one
 * breaks it". That line is an amendment rather than a rule — see
 * doc/brand-system.md §5 — and this file is the amendment's whole scope.
 *
 * **Two closed groups, and neither may grow on demand.**
 *
 * `ai · modernize · cart · email · code · cloud` are the original six, drawn in
 * `Home.dc.html`'s `ICON_PATHS` and used on exactly one card pattern: the
 * building blocks on the homepage.
 *
 * The rest are the **service icons**, one per record in `SERVICES`. The set is
 * closed by that list rather than by a number: there are seventeen services, so
 * there are seventeen service icons, five of which are the original six reused
 * (`code` C1, `ai` A1, `cloud` R1, `modernize` R2, `email` G1). Adding an
 * eighteenth means adding a service. That is the property §05 actually wants —
 * an icon set anchored to named entities cannot grow on demand, where one
 * anchored to loose concepts can. The alternative considered and rejected was
 * one icon per Scope line: 54 lines needing ~11 invented concepts, which is
 * precisely the open-ended set §05 was written to prevent.
 *
 * ⚠️ **No plate outside the homepage.** `.v3-block-icon` is a 16px-radius
 * rounded plate, and §07's "no rounded card corners" is scoped to Home and
 * Ecosystem (doc/brand-system.md §7). Everywhere else the icon renders bare, in
 * `--v3-acc-ink`, over the hairline grid.
 *
 * **T-30340: two more, `doc` and `truck`, and only for the /for/ audit pages.**
 * The approved landing-page mockup (T-29185) draws exactly these two beside the
 * existing `seo` and `video` on the freight page's "What you get" cards. They
 * are not service icons and `SERVICE_ICON` does not map to them. The set is
 * still closed: a third addition needs a drawn mockup first, as before.
 *
 * Geometry is transcribed from the artboard and every icon holds it: 24×24
 * viewBox, 1.75 stroke, round caps and joins, `currentColor` so the context's
 * color drives it.
 */
const PATHS: Record<string, React.ReactNode> = {
  ai: (
    <>
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3M6 6l2 2M16 16l2 2M18 6l-2 2M8 16l-2 2" />
      <circle cx={12} cy={12} r={3.4} />
    </>
  ),
  modernize: (
    <>
      <path d="M4 8a8 8 0 0 1 13.7-3.3L20 7" />
      <path d="M20 16a8 8 0 0 1-13.7 3.3L4 17" />
      <path d="M20 3v4h-4M4 21v-4h4" />
    </>
  ),
  cart: (
    <>
      <circle cx={9} cy={20} r={1.3} />
      <circle cx={18} cy={20} r={1.3} />
      <path d="M3 4h2l2.2 11.2a1.5 1.5 0 0 0 1.5 1.2h8.4a1.5 1.5 0 0 0 1.5-1.2L21 8H6" />
    </>
  ),
  email: (
    <>
      <rect x={3} y={5} width={18} height={14} rx={2} />
      <path d="M4 7l8 6 8-6" />
    </>
  ),
  code: <path d="M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14" />,
  cloud: (
    <>
      <path d="M7 18a4 4 0 0 1-.5-7.97 5.5 5.5 0 0 1 10.6-1.4A3.75 3.75 0 0 1 17 18H7Z" />
      <path d="M9.5 14.5l1.8 1.8 3.2-3.4" />
    </>
  ),

  /* ── The service icons ──────────────────────────────────────────────────
     One per SERVICES record that the six above do not already cover. */

  /** C2 — web development. A browser frame. */
  web: (
    <>
      <rect x={3} y={4} width={18} height={16} rx={2} />
      <path d="M3 9h18" />
      <circle cx={6.2} cy={6.5} r={0.6} />
      <circle cx={8.8} cy={6.5} r={0.6} />
    </>
  ),
  /** C3 — mobile app development. A handset. */
  mobile: (
    <>
      <rect x={7} y={2.5} width={10} height={19} rx={2.2} />
      <path d="M10.5 18.4h3" />
    </>
  ),
  /** C4 — internal tools. Console sliders. */
  tools: (
    <>
      <path d="M3.5 6h17M3.5 12h17M3.5 18h17" />
      <circle cx={15} cy={6} r={2.1} />
      <circle cx={8.5} cy={12} r={2.1} />
      <circle cx={16.5} cy={18} r={2.1} />
    </>
  ),
  /** C5 — API integrations. Two halves of one link. */
  api: (
    <>
      <path d="M10.2 13.8a4 4 0 0 1 0-5.66l2.83-2.83a4 4 0 1 1 5.66 5.66l-1.2 1.2" />
      <path d="M13.8 10.2a4 4 0 0 1 0 5.66l-2.83 2.83a4 4 0 1 1-5.66-5.66l1.2-1.2" />
    </>
  ),
  /** A2 — RAG knowledge systems. A corpus, searched. */
  rag: (
    <>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v13H6.5A2.5 2.5 0 0 0 4 18.5V5.5Z" />
      <path d="M4 18.5A2.5 2.5 0 0 0 6.5 21H19" />
      <circle cx={12.5} cy={9} r={2.6} />
      <path d="M14.4 10.9 16.5 13" />
    </>
  ),
  /** A3 — business process automation. A step, and the step after it. */
  process: (
    <>
      <rect x={2.8} y={6.5} width={6.2} height={11} rx={1} />
      <rect x={15} y={6.5} width={6.2} height={11} rx={1} />
      <path d="M9 12h6M12.9 9.4 15.5 12l-2.6 2.6" />
    </>
  ),
  /** R3 — performance optimization. A gauge past the midpoint. */
  speed: (
    <>
      <path d="M3.5 17.5a8.5 8.5 0 1 1 17 0" />
      <path d="M12 17.5 16 11.8" />
      <circle cx={12} cy={17.5} r={1.15} />
    </>
  ),
  /** G2 — technical SEO. What a crawler finds, measured. */
  seo: (
    <>
      <circle cx={10.5} cy={10.5} r={6.5} />
      <path d="m15.3 15.3 4.7 4.7" />
      <path d="M8.2 12.2v-1.7M10.5 12.2V8.6M12.8 12.2V9.6" />
    </>
  ),
  /** G3 — UI/UX design. A layout, before it is a page. */
  uiux: (
    <>
      <rect x={3} y={3} width={18} height={18} rx={2} />
      <path d="M3 9h18M9 21V9" />
    </>
  ),
  /** G4 — paid ads. A message, amplified. */
  ads: (
    <>
      <path d="M4 10v4a1 1 0 0 0 1 1h2.2l6.8 3.8V5.2L7.2 9H5a1 1 0 0 0-1 1Z" />
      <path d="M17.6 9.4a3.6 3.6 0 0 1 0 5.2" />
    </>
  ),
  /** G5 — video production. A frame, playing. */
  video: (
    <>
      <rect x={3} y={5} width={18} height={14} rx={2} />
      <path d="M10.8 9.3 15 12l-4.2 2.7V9.3Z" />
    </>
  ),
  /** T-30340 — a written document: the marks and the plan. */
  doc: (
    <>
      <path d="M6 3h8l4 4v14H6V3Z" />
      <path d="M14 3v4h4M9 12h6M9 16h6" />
    </>
  ),
  /** T-30340 — a freight operator's core. A box truck. */
  truck: (
    <>
      <path d="M2.5 6h11v10h-11V6Z" />
      <path d="M13.5 9.5H18l3 3.2V16h-7.5V9.5Z" />
      <circle cx={7} cy={18} r={1.8} />
      <circle cx={17} cy={18} r={1.8} />
    </>
  ),
  /** G6 — graphic design. Two shapes, composed. */
  design: (
    <>
      <circle cx={8.5} cy={8.5} r={4.6} />
      <rect x={12.2} y={12.2} width={8.3} height={8.3} rx={1} />
    </>
  ),
};

/**
 * `SERVICES[].slug` → icon. Every one of the seventeen is present; a missing
 * entry would render nothing rather than a wrong glyph, so the map is exhaustive
 * by construction and `serviceIcon()` returns `null` for anything unknown.
 */
export const SERVICE_ICON: Record<string, BlockIconName> = {
  'custom-software-development': 'code',
  'web-development': 'web',
  'mobile-app-development': 'mobile',
  'internal-tools': 'tools',
  'api-integrations': 'api',
  'ai-workflow-automation': 'ai',
  'rag-knowledge-systems': 'rag',
  'business-process-automation': 'process',
  'devops-cloud': 'cloud',
  'application-modernization': 'modernize',
  'performance-optimization': 'speed',
  'email-marketing-systems': 'email',
  'technical-seo': 'seo',
  'ui-ux-design': 'uiux',
  'paid-ads-campaign-management': 'ads',
  'video-production': 'video',
  'graphic-design': 'design',
};

export function serviceIcon(slug: string): BlockIconName | null {
  return SERVICE_ICON[slug] ?? null;
}

export type BlockIconName = keyof typeof PATHS;

export function BlockIcon({ name }: { name: BlockIconName }) {
  return (
    <svg
      width={22}
      height={22}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  );
}

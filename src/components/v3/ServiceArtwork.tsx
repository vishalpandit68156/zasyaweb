/**
 * The service-page hero artwork — BrandGuidelines §11, "Spec drawing".
 *
 * A bracketed frame with measurement ticks, the service glyph at centre, a
 * slow scan line and four leader-line callouts: one capability, specified.
 * Deliberately static and measured — the industry artwork rises, the
 * solution artwork flows, the ecosystem artwork orbits, this one is drawn.
 *
 * Geometry, color and label position are the artboard's own numbers, ported
 * as-is; only the animation keyframes moved to `v3.css`. Labels are an
 * absolutely-positioned HTML overlay, not SVG `<text>` — §11: "the runtime
 * cannot put dynamic values inside `<text>`, and HTML keeps them selectable."
 */

export type ServiceArtworkVariant =
  | 'api-integrations'
  | 'application-modernization'
  | 'business-process-automation'
  | 'custom-software-development'
  | 'devops-cloud'
  | 'email-marketing-systems'
  | 'graphic-design'
  | 'internal-tools'
  | 'mobile-app-development'
  | 'paid-ads-campaign-management'
  | 'performance-optimization'
  | 'rag-knowledge-systems'
  | 'technical-seo'
  | 'ui-ux-design'
  | 'video-production'
  | 'web-development'
  | 'shopify-development'
  | 'mcp-server-development'
  | 'ai-workflow-automation';

const ICONS: Record<string, string> = {
  api: 'M12 3v4M12 17v4M3 12h4M17 12h4M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7',
  legacy: 'M4 4h16v6H4zM4 14h16v6H4zM7.5 7h.01M7.5 17h.01',
  flow: 'M4 4h6v5H4zM14 15h6v5h-6zM7 9v6h7M17 15V9h-3',
  code: 'M9 17 4 12l5-5M15 7l5 5-5 5',
  cloud: 'M7 18a4 4 0 0 1 .6-8 5.5 5.5 0 0 1 10.5 1.6A3.5 3.5 0 0 1 17.5 18z',
  mail: 'M3 6h18v12H3zM3 6l9 7 9-7',
  pen: 'M3 21l3.2-9L15 3.2 20.8 9l-8.8 8.8zM13 5.2 18.8 11',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  phone: 'M7 2h10v20H7zM10.5 5h3M11 19h2',
  target: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2',
  gauge: 'M4 18a9 9 0 1 1 16 0M12 12l4-3',
  brain: 'M9 4a3 3 0 0 0-3 3 3 3 0 0 0-1 5.8V16a3 3 0 0 0 4 2.8V4zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 1 5.8V16a3 3 0 0 1-4 2.8V4z',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14M16 16l5 5',
  layers: 'M12 3 3 7.6l9 4.6 9-4.6zM3 12.4 12 17l9-4.6M3 16.8 12 21.4l9-4.6',
  play: 'M3 5h18v14H3zM10 9.5l5 2.5-5 2.5z',
  monitor: 'M3 4h18v12H3zM9 20h6M12 16v4',
  spark: 'M12 2v5M12 17v5M2 12h5M17 12h5M5.6 5.6l3.5 3.5M14.9 14.9l3.5 3.5M18.4 5.6l-3.5 3.5M9.1 14.9l-3.5 3.5',
};

interface ServiceSet {
  icon: string;
  label: string;
  callouts: [string, string, string, string];
}

const SETS: Record<ServiceArtworkVariant, ServiceSet> = {
  'api-integrations': { icon: 'api', label: 'API INTEGRATIONS', callouts: ['Event contracts', 'Retries & backoff', 'Idempotency', 'Failure alerting'] },
  'application-modernization': { icon: 'legacy', label: 'APPLICATION MODERNIZATION', callouts: ['Incremental migration', 'Test harness', 'Data cutover', 'No feature freeze'] },
  'business-process-automation': { icon: 'flow', label: 'PROCESS AUTOMATION', callouts: ['Process mapping', 'Rules & exceptions', 'Approvals', 'Audit trail'] },
  'custom-software-development': { icon: 'code', label: 'CUSTOM SOFTWARE', callouts: ['Domain modeling', 'Typed APIs', 'CI pipeline', 'Handover docs'] },
  'devops-cloud': { icon: 'cloud', label: 'DEVOPS & CLOUD', callouts: ['Infra as code', 'CI/CD', 'Observability', 'Cost control'] },
  'email-marketing-systems': { icon: 'mail', label: 'EMAIL SYSTEMS', callouts: ['Deliverability', 'Segmentation', 'Lifecycle flows', 'Revenue reporting'] },
  'graphic-design': { icon: 'pen', label: 'GRAPHIC DESIGN', callouts: ['Brand system', 'Layout grid', 'Asset library', 'Print & digital'] },
  'internal-tools': { icon: 'grid', label: 'INTERNAL TOOLS', callouts: ['Role permissions', 'Bulk actions', 'Audit log', 'Live dashboards'] },
  'mobile-app-development': { icon: 'phone', label: 'MOBILE APPS', callouts: ['Native shell', 'Offline state', 'Push & deep links', 'Store release'] },
  'paid-ads-campaign-management': { icon: 'target', label: 'PAID ADS', callouts: ['Account structure', 'Creative testing', 'Feed hygiene', 'Attribution'] },
  'performance-optimization': { icon: 'gauge', label: 'PERFORMANCE', callouts: ['Core Web Vitals', 'Query tuning', 'Caching layers', 'Load budgets'] },
  'rag-knowledge-systems': { icon: 'brain', label: 'RAG KNOWLEDGE SYSTEMS', callouts: ['Chunking & indexing', 'Retrieval evals', 'Citations', 'Access control'] },
  'technical-seo': { icon: 'search', label: 'TECHNICAL SEO', callouts: ['Crawl & indexation', 'Structured data', 'Site architecture', 'Content ops'] },
  'ui-ux-design': { icon: 'layers', label: 'UI/UX DESIGN', callouts: ['Flows & IA', 'Design system', 'Prototypes', 'Handoff specs'] },
  'video-production': { icon: 'play', label: 'VIDEO PRODUCTION', callouts: ['Script & storyboard', 'Shoot or motion', 'Edit & sound', 'Cutdowns'] },
  'web-development': { icon: 'monitor', label: 'WEB DEVELOPMENT', callouts: ['Component system', 'CMS model', 'Accessibility', 'Analytics'] },
  'shopify-development': { icon: 'api', label: 'SHOPIFY DEVELOPMENT', callouts: ['Storefront & theme', 'Custom apps', 'Subscriptions & stock', 'ERP, WMS & 3PL'] },
  'mcp-server-development': { icon: 'api', label: 'MCP SERVER DEVELOPMENT', callouts: ['Connect', 'Read access', 'Draft-only writes', 'Human approval'] },
  'ai-workflow-automation': { icon: 'spark', label: 'AI WORKFLOW AUTOMATION', callouts: ['Guardrails', 'Human review', 'Evals', 'Cost ceilings'] },
};

const overlayFont: React.CSSProperties = {
  position: 'absolute',
  inset: 0,
  pointerEvents: 'none',
  fontFamily: 'var(--v3-mono)',
  fontSize: 11,
  lineHeight: 1.35,
  letterSpacing: '.04em',
  color: 'rgba(255,255,255,.7)',
  textAlign: 'center',
  whiteSpace: 'nowrap',
};

export function ServiceArtwork({ variant }: { variant: string }) {
  const set = SETS[variant as ServiceArtworkVariant] ?? SETS['web-development'];
  const label = `Specification for ${set.label.toLowerCase()}: ${set.callouts.join(', ')}`;

  return (
    <div style={{ position: 'relative', width: '100%', maxWidth: 'min(100%,440px)', margin: '0 auto' }}>
      <svg viewBox="0 0 560 560" role="img" aria-label={label} style={{ display: 'block', width: '100%', height: 'auto' }}>
        <defs>
          <filter id="svBlur" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
          <linearGradient id="svScanG" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#10d9a3" stopOpacity="0" />
            <stop offset="50%" stopColor="#10d9a3" stopOpacity=".55" />
            <stop offset="100%" stopColor="#10d9a3" stopOpacity="0" />
          </linearGradient>
          <clipPath id="svClip">
            <rect x="150" y="150" width="260" height="260" rx="6" />
          </clipPath>
        </defs>

        <g stroke="#10d9a3" strokeOpacity=".3" strokeWidth="1.4" strokeLinecap="round">
          <path d="M150,142 V132M215,142 V136M280,142 V132M345,142 V136M410,142 V132" />
          <path d="M142,150 H132M142,215 H136M142,280 H132M142,345 H136M142,410 H132" />
        </g>

        <g className="v3-sv-lead" stroke="#10d9a3" strokeOpacity=".55" strokeWidth="1.2" fill="none">
          <path d="M150,178 H104 V126M410,178 H456 V126M150,382 H104 V434M410,382 H456 V434" />
          <g fill="var(--acc)" stroke="none">
            <circle cx="104" cy="126" r="2.6" />
            <circle cx="456" cy="126" r="2.6" />
            <circle cx="104" cy="434" r="2.6" />
            <circle cx="456" cy="434" r="2.6" />
          </g>
        </g>

        <rect filter="url(#svBlur)" x="150" y="150" width="260" height="260" rx="6" fill="none" stroke="#10d9a3" strokeOpacity=".45" strokeWidth="3" />
        <rect x="150" y="150" width="260" height="260" rx="6" fill="#0a2b23" fillOpacity=".82" stroke="var(--acc)" strokeWidth="1.6" />

        <g clipPath="url(#svClip)">
          <rect className="v3-sv-scan" x="150" y="156" width="260" height="2" fill="url(#svScanG)" />
        </g>

        <path
          d={ICONS[set.icon]}
          transform="translate(229.6,229.6) scale(4.2)"
          fill="none"
          stroke="var(--acc)"
          strokeOpacity=".92"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <g className="v3-sv-corner" stroke="var(--acc)" strokeWidth="1.8" fill="none" strokeLinecap="round">
          <path d="M150,168 V150 H168M392,150 H410 V168M410,392 V410 H392M168,410 H150 V392" />
        </g>

        <line x1="104" y1="470" x2="456" y2="470" stroke="#10d9a3" strokeOpacity=".2" strokeWidth="1" />
      </svg>

      <div style={overlayFont}>
        <span style={{ position: 'absolute', left: '18.6%', top: '20.5%', transform: 'translate(-50%,-100%)', width: '32%', textAlign: 'center' }}>
          {set.callouts[0]}
        </span>
        <span style={{ position: 'absolute', left: '81.4%', top: '20.5%', transform: 'translate(-50%,-100%)', width: '32%', textAlign: 'center' }}>
          {set.callouts[1]}
        </span>
        <span style={{ position: 'absolute', left: '18.6%', top: '79%', transform: 'translateX(-50%)', width: '32%', textAlign: 'center' }}>
          {set.callouts[2]}
        </span>
        <span style={{ position: 'absolute', left: '81.4%', top: '79%', transform: 'translateX(-50%)', width: '32%', textAlign: 'center' }}>
          {set.callouts[3]}
        </span>
        <span
          style={{
            position: 'absolute',
            left: '50%',
            top: '86.5%',
            transform: 'translateX(-50%)',
            fontSize: 10.5,
            letterSpacing: '.18em',
            color: 'rgba(16,217,163,.9)',
          }}
        >
          {set.label}
        </span>
        <span
          style={{
            position: 'absolute',
            left: '50%',
            top: '92.5%',
            transform: 'translateX(-50%)',
            letterSpacing: '.06em',
            // 0.5, not the artboard's .42. v4-conformance §2d sets a 0.5 alpha floor on
            // white text over ink — .42 measures under AA's 4.5 at this size.
            color: 'rgba(255,255,255,.5)',
          }}
        >
          one senior team, end to end
        </span>
      </div>
    </div>
  );
}

'use client';

import Link from 'next/link';
import { useState } from 'react';

export type AccordionStep = {
  id: string;
  n: string;
  name: string;
  copy: string;
  proofLine: string;
  proofHref: string;
  links: { title: string; href: string; external?: boolean }[];
};

const SOURCES = [
  { k: 'Storefront', v: 'Shopify · configurator' },
  { k: 'Operations', v: 'ERP · WMS · TMS' },
  { k: 'Customers', v: 'CRM · lifecycle email' },
  { k: 'Partners', v: 'Carriers · EDI · APIs' },
];

const LAYERS = [
  { name: 'Experience', covers: 'site · app · portal · journeys', status: 'CONNECTED' },
  { name: 'Operations', covers: 'workflows · CRM · delivery', status: 'CONNECTED' },
  { name: 'Data', covers: 'integrations · reporting · signals', status: 'LIVE' },
  { name: 'Growth', covers: 'SEO · email · nurture · conversion', status: 'MEASURED' },
];

/**
 * Build / Connect / Automate / Grow — the left-hand accordion and the
 * "one connected system" card it drives.
 *
 * Two behaviours worth keeping:
 *  - every panel is always in the DOM and opens by animating `grid-template-rows`
 *    (0fr → 1fr), so the copy and its links stay crawlable and the open/close is
 *    smooth without measuring heights;
 *  - the list has a fixed `min-height`, so choosing a step never moves the
 *    diagram beside it.
 */
export default function BuildAccordion({ steps }: { steps: AccordionStep[] }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="h5-acc-wrap">
      <div className="h5-acc-left">
        <div className="h5-acc">
          {steps.map((step, i) => {
            const isOpen = open === i;
            return (
              <div key={step.id} className="h5-acc-item" data-open={isOpen ? '1' : '0'} id={`step-${step.id}`}>
                <button
                  type="button"
                  className="h5-acc-btn"
                  aria-expanded={isOpen}
                  aria-controls={`h5-panel-${step.id}`}
                  onClick={() => setOpen(i)}
                >
                  <span className="h5-acc-n">{step.n}</span>
                  {step.name}
                </button>
                <div className="h5-acc-panel" id={`h5-panel-${step.id}`} role="region" aria-hidden={!isOpen}>
                  <div className="h5-acc-panel-in">
                    <p className="h5-acc-copy">{step.copy}</p>
                    <p className="h5-acc-proof">
                      Proof —{' '}
                      <Link href={step.proofHref} tabIndex={isOpen ? 0 : -1}>
                        {step.proofLine} →
                      </Link>
                    </p>
                    <p className="h5-acc-links">
                      {step.links.map((l) =>
                        l.external ? (
                          <a key={l.href} href={l.href} target="_blank" rel="noopener" tabIndex={isOpen ? 0 : -1}>
                            {l.title} ↗
                          </a>
                        ) : (
                          <Link key={l.href} href={l.href} tabIndex={isOpen ? 0 : -1}>
                            {l.title} →
                          </Link>
                        ),
                      )}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="h5-sys" aria-hidden="true">
        <div className="h5-sys-sources">
          {SOURCES.map((c) => (
            <div key={c.k} className="h5-sys-source">
              <p className="h5-sys-k">{c.k}</p>
              <p className="h5-sys-v">{c.v}</p>
            </div>
          ))}
        </div>
        <div className="h5-sys-join" />
        <div className="h5-sys-stem" />
        <p className="h5-sys-pill">● Connecting systems</p>
        <div className="h5-sys-stem h5-sys-stem--acc" />
        <div className="h5-sys-card">
          <p className="h5-sys-eco">Ecosystem / Live</p>
          <p className="h5-sys-title">One connected system</p>
          {LAYERS.map((l, i) => (
            <div key={l.name} className="h5-sys-row" data-on={open === i ? '1' : '0'}>
              <span>
                {l.name} <small>· {l.covers}</small>
              </span>
              <span className="h5-sys-status">{l.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

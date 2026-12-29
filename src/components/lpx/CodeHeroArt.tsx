/**
 * Hero image for /services/custom-software-development.
 *
 * A drawn editor window with three floating cards. Everything in it is
 * illustration, not evidence: the code is a generic order-handling sketch and
 * no figure, client or result appears. The card labels (domain modeling, typed
 * APIs, CI pipeline, handover docs) are the page's own `ServiceArtwork`
 * callouts. Decorative, so hidden from assistive tech; the page copy carries
 * the meaning.
 */
export default function CodeHeroArt() {
  return (
    <div className="lpx-ide" aria-hidden="true">
      <div className="lpx-ide-glow" />

      <div className="lpx-ide-win">
        <div className="lpx-ide-bar">
          <i /><i /><i />
          <span>orders/ship.ts</span>
        </div>
        <pre className="lpx-ide-code">
          <code>
            <span className="l" style={{ ['--i' as string]: 0 }}><b className="k">type</b> <b className="t">Order</b> = {'{'}</span>
            <span className="l" style={{ ['--i' as string]: 1 }}>{'  '}id: <b className="t">OrderId</b></span>
            <span className="l" style={{ ['--i' as string]: 2 }}>{'  '}status: <b className="s">&apos;paid&apos;</b> | <b className="s">&apos;shipped&apos;</b></span>
            <span className="l" style={{ ['--i' as string]: 3 }}>{'}'}</span>
            <span className="l" style={{ ['--i' as string]: 4 }}>&nbsp;</span>
            <span className="l" style={{ ['--i' as string]: 5 }}><b className="k">export async function</b> <b className="f">ship</b>(o: <b className="t">Order</b>) {'{'}</span>
            <span className="l" style={{ ['--i' as string]: 6 }}>{'  '}<b className="f">assertCan</b>(user, <b className="s">&apos;order:ship&apos;</b>)</span>
            <span className="l" style={{ ['--i' as string]: 7 }}>{'  '}<b className="k">await</b> carrier.<b className="f">label</b>(o)</span>
            <span className="l" style={{ ['--i' as string]: 8 }}>{'  '}<b className="k">return</b> events.<b className="f">emit</b>(<b className="s">&apos;order.shipped&apos;</b>)<u /></span>
            <span className="l" style={{ ['--i' as string]: 9 }}>{'}'}</span>
          </code>
        </pre>
      </div>

      <div className="lpx-ide-card lpx-ide-ci">
        <p>CI pipeline</p>
        <ol>
          <li><svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7" /></svg>Build</li>
          <li><svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7" /></svg>Test</li>
          <li><svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7" /></svg>Deploy</li>
        </ol>
      </div>

      <div className="lpx-ide-card lpx-ide-api">
        <p>Typed APIs</p>
        <code>GET /orders/:id</code>
        <code className="r">&rarr; Order</code>
      </div>

      <div className="lpx-ide-card lpx-ide-dom">
        <p>Domain modeling</p>
        <div className="lpx-ide-nodes">
          <span>Order</span><em /><span>Shipment</span><em /><span>Invoice</span>
        </div>
      </div>

      <div className="lpx-ide-card lpx-ide-doc">
        <svg viewBox="0 0 24 24"><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4M9 12h6M9 16h6" /></svg>
        <span>Handover docs</span>
      </div>
    </div>
  );
}

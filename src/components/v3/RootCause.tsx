import type { SourceChain } from '@/data';
import { Section, SectionHeader } from './Layout';
import { PulseDot } from './Primitives';

/**
 * Two wirings of the same flow, side by side.
 *
 * The argument is structural, not numeric — one chain reads from a tracking
 * event, the other from the systems that know what actually happened — so
 * NOTHING HERE CARRIES A FIGURE, and none may be added. A percentage on either
 * column would be a comparative claim about other agencies' work, which is not
 * a claim this company can source.
 *
 * `FlowStrip` is the numbered sibling of this row and is deliberately not
 * reused: these steps are named systems, not ordered stages, and stamping
 * 01–04 on them would assert a sequence the reader is meant to compare rather
 * than follow.
 */
export function RootCause({
  eyebrow,
  title,
  lede,
  columns,
  note,
  /**
   * Which dark ground the band paints. `lp-lifecycle-email.dc.html` draws this
   * section on `--ink2`; the default stays `--ink` so nothing that adopts the
   * component later silently inherits a landing page's choice.
   */
  tone = 'deep',
}: {
  eyebrow: string;
  title: string;
  lede: string;
  columns: readonly [SourceChain, SourceChain];
  note: string;
  tone?: 'deep' | 'dark';
}) {
  return (
    <Section tone={tone}>
      <SectionHeader eyebrow={eyebrow} dot title={title} lede={lede} tone="dark" titleMaxCh={26} ledeMaxCh={70} />
      <div className="v3-rootcause">
        {columns.map((col) => (
          <div key={col.label} className={`v3-rootcol v3-rootcol--${col.tone}`}>
            <p className="v3-rootcol-label">{col.label}</p>
            <div className="v3-chain">
              {col.chain.map((node, i) => (
                <span key={node} className="v3-chain-item">
                  <span className="v3-chain-node">{node}</span>
                  {i < col.chain.length - 1 && (
                    <span className="v3-chain-arrow" aria-hidden="true">
                      →
                    </span>
                  )}
                </span>
              ))}
            </div>
            <p className="v3-rootcol-body">{col.body}</p>
          </div>
        ))}
      </div>
      <p className="v3-rootnote">
        <PulseDot />
        <span>{note}</span>
      </p>
    </Section>
  );
}

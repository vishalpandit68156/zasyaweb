import { Button } from './Primitives';

/**
 * "Start with a teardown. Decide after." — the two-tier offer from
 * `lp-lifecycle-email.dc.html`.
 *
 * ⚠️ THE SECOND TIER STATES A COMMERCIAL TERM THAT IS NOT IN THE OFFER RECORD.
 * "Fixed fee, credited against the project" has no row in `growth_os_verticals`
 * and no approval recorded — unlike $500 / $750 / $2,400, which are copied from
 * it. `wedges.ts` draws the line this sits on: a price is "a commitment about
 * what we will do, not an assertion about what we achieved", so it does not
 * need a claims-register row — but it does need someone to have agreed to it.
 *
 * It is rendered because the board draws it and the owner asked for the board.
 * The badge deliberately says FIXED FEE and never names an amount: a number
 * here would surface in search and be wrong in public. Put the amount in the
 * day the terms are signed off, and not before.
 */
export interface OfferTier {
  title: string;
  badge: string;
  body: string;
  points: string[];
  ctaLabel: string;
  ctaHref: string;
  /** The filled tier — the one we would rather they took. */
  primary?: boolean;
}

export function OfferPair({ tiers }: { tiers: OfferTier[] }) {
  if (tiers.length === 0) return null;

  return (
    <div className="v3-offerpair">
      {tiers.map((tier) => (
        <div key={tier.title} className={`v3-offer${tier.primary ? ' v3-offer--primary' : ''}`}>
          <div className="v3-offer-head">
            <h3 className="v3-offer-title">{tier.title}</h3>
            <span className="v3-offer-badge">{tier.badge}</span>
          </div>
          <p className="v3-offer-body">{tier.body}</p>
          <ul className="v3-offer-points">
            {tier.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <div className="v3-offer-action">
            <Button href={tier.ctaHref} variant={tier.primary ? 'pri' : 'out'}>
              {tier.ctaLabel}
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}

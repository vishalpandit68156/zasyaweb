import Link from 'next/link';
import type { ReactNode } from 'react';

/**
 * V3 primitives.
 *
 * The design direction styles everything with inline `style=""` and selects
 * behavior with `[data-*]` attributes. Transcribing that into JSX would give
 * us twelve pages of unreadable style objects, so the attributes stay (the
 * chassis already targets them) and the values move into the `v3-*` class
 * layer in `src/app/v3.css`.
 *
 * Everything here must render inside a `.v3` subtree — that scope is what
 * keeps V3's token values off the pages still on the old design.
 */

/** 6px pulsing dot. Prefixes almost every eyebrow in the system. */
export function PulseDot() {
  return <span className="zd" aria-hidden="true" />;
}

/**
 * The wordmark + mark lockup. Both halves are PNG masks tinted by CSS: the
 * word takes `currentColor`, the mark is always accent. That is why `color`
 * is the only styling this needs, and why it works on any background.
 */
export function LogoLockup({
  width = 184,
  color = '#fff',
  href,
  label = 'Zasya Solutions — home',
}: {
  width?: number;
  color?: string;
  /** Omit to render a non-interactive lockup (the footer's, which is not a link). */
  href?: string;
  label?: string;
}) {
  const inner = (
    <>
      <i data-w="1" />
      <i data-m="1" />
    </>
  );
  const style = { width, color };

  if (!href) {
    return (
      <span data-logo style={style} role="img" aria-label="Zasya Solutions">
        {inner}
      </span>
    );
  }
  return (
    <Link href={href} data-logo aria-label={label} style={style}>
      {inner}
    </Link>
  );
}

/**
 * Status word — CONNECTED / LIVE / MEASURED / PUBLIC.
 *
 * `solid` is the loudest and is reserved for a genuinely live state. Note
 * these describe a *system's* state, never a metric; anything numeric here
 * would need a claims-register row.
 *
 * `own` is the odd one: it marks a Zasya-built product rather than a state, and
 * it exists because `dim` was doing that job on /email-marketing-agency and reading as
 * "disabled" next to two partner pills. It carries a small accent diamond, drawn
 * in CSS — see `.v3-pill--own`. Deliberately NOT the partner tone: the whole
 * point of the mark is that ours is a different kind of claim from theirs.
 */
export function StatusPill({
  label,
  tone = 'dim',
  size = 'sm',
}: {
  label: string;
  tone?: 'dim' | 'accent' | 'solid' | 'own';
  size?: 'xs' | 'sm';
}) {
  return <span className={`v3-pill v3-pill--${tone} v3-pill--${size}`}>{label}</span>;
}

/**
 * The chip — §06. One to three words, never a call to action, never a full
 * clause, never more than five in a row.
 *
 * V4 has one chip, so this renders `[data-chip]` and the old `.v3-tag` class
 * survives only as the hook for the two tones the chassis has no token for:
 * `media` is Zasya Media's rust, and `dark` is the on-ink variant.
 */
export function TechTag({ label, tone = 'default' }: { label: string; tone?: 'default' | 'media' | 'dark' }) {
  return (
    <span
      data-chip
      {...(tone === 'dark' ? { 'data-chipd': '' } : {})}
      className={`v3-tag v3-tag--${tone}`}
    >
      {label}
    </span>
  );
}

/**
 * The one button in the system. The trailing `<em>` is the arrow that slides
 * on hover — chassis targets `[data-btn] em`, so it must stay an `<em>`.
 *
 * External links get `rel="noopener"`; internal ones go through `next/link`
 * so client navigation still works.
 */
export function Button({
  href,
  type,
  disabled,
  onClick,
  variant = 'pri',
  children,
  arrow = '→',
  external,
  hideOnSmall,
  size = 'md',
  className,
  style,
}: {
  /** Omit for a real `<button>`; pass `type` instead. */
  href?: string;
  /** Renders a `<button>` rather than a link. Forms need this. */
  type?: 'submit' | 'button';
  disabled?: boolean;
  /**
   * In-page action rather than navigation — the estimator's wizard controls.
   *
   * Also fires on the link branches, for the one case where a link legitimately
   * has side effects: `PromoAside`'s CTA both navigates and dismisses the card,
   * writing the 7-day suppression key on the way out. It is not an invitation
   * to put behavior on links generally — a link that only needs an onClick is
   * still a link that should be a button.
   */
  onClick?: () => void;
  /**
   * `dark` and `onacc` arrived with V4. `onacc` is the correct answer on an
   * accent field, which is what `plain` was being used to fake — `plain` stays
   * for callers that genuinely override every property themselves.
   */
  variant?: 'pri' | 'ghost' | 'out' | 'dark' | 'onacc' | 'plain';
  children: ReactNode;
  arrow?: '→' | '↗' | false;
  external?: boolean;
  hideOnSmall?: boolean;
  size?: 'sm' | 'md';
  className?: string;
  style?: React.CSSProperties;
}) {
  const isExternal = external ?? (href ? /^https?:\/\//.test(href) : false);
  const attrs = {
    // `plain` renders a bare [data-btn] the caller can override — the footer
    // CTA band needs this, since it sits on an accent field where none of the
    // three variants have enough contrast.
    ...(variant === 'plain' ? { 'data-btn': '' } : { 'data-btn': variant }),
    ...(hideOnSmall ? { 'data-r': 'hidesm' } : {}),
    className: [size === 'sm' ? 'v3-btn--sm' : '', className].filter(Boolean).join(' ') || undefined,
    style,
  };

  const body = (
    <>
      {children}
      {arrow && <em aria-hidden="true">{arrow}</em>}
    </>
  );

  if (type || !href) {
    return (
      <button type={type ?? 'button'} disabled={disabled} onClick={onClick} {...attrs}>
        {body}
      </button>
    );
  }
  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noopener" onClick={onClick} {...attrs}>
        {body}
      </a>
    );
  }
  return (
    <Link href={href} onClick={onClick} {...attrs}>
      {body}
    </Link>
  );
}

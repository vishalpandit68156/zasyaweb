'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { NAV_GROUPS, type NavItem } from '@/data/navigation';
import { Button, LogoLockup } from './index';
import { BOOKING_LABEL, BOOKING_URL } from '@/lib/booking';

/**
 * V3 navigation.
 *
 * Two things this is deliberately not a literal port of.
 *
 * **Structure (T-28776).** Build, Connect, Automate, Grow, then the two markets
 * (Logistics, Ecommerce), Work and Company. That is the reading order in
 * `zasya-strategy/positioning-2026-11.md` §3; the four layers stay on
 * `/ecosystem/` as the explainer. The links live in `@/data/navigation`, shared
 * with the footer and the home page, so the three cannot disagree. The visual
 * treatment is V3's exactly.
 *
 * **Behavior.** V3's dropdowns are unusable. Every trigger is a `<span>` with
 * no href, no tabindex and no aria, and the panels open on `:hover` alone — so
 * they are unreachable by keyboard at any width, and unreachable by touch
 * between 720px and 1080px, which is most tablets. Its mobile panel is a flat
 * six-link list with no sub-items, and the burger it renders has no handler at
 * all. The logic here is carried over from the previous `Nav.tsx`, which had
 * already solved all of it.
 *
 * The 1080px breakpoint must stay in sync with `chassis`'s `[data-r="burger"]`
 * / `[data-r="navlinks"]` rules in `v3.css`. The old nav used 1100px against a
 * CSS breakpoint of its own; drifting those apart strands the menu in a state
 * where neither the links nor the burger are visible.
 */

const MOBILE_BREAKPOINT = '(max-width: 1080px)';

// `trailingSlash: true` makes `usePathname()` and every href end in "/"; compare without it.
const bare = (path: string) => (path.length > 1 ? path.replace(/\/+$/, '') : path);

function isCurrentPath(pathname: string, href: string) {
  const here = bare(pathname);
  const target = bare(href);
  return here === target || here.startsWith(`${target}/`);
}

function Chevron() {
  return (
    <svg width="9" height="6" viewBox="0 0 10 6" aria-hidden="true">
      <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function Destination({ item, pathname, onNavigate }: { item: NavItem; pathname: string; onNavigate?: () => void }) {
  const body = (
    <>
      <b>{item.title}</b>
      {item.description && <i>{item.description}</i>}
    </>
  );

  if (item.external) {
    return (
      <a href={item.href} data-do target="_blank" rel="noopener" onClick={onNavigate}>
        {body}
      </a>
    );
  }
  return (
    <Link
      href={item.href}
      data-do
      aria-current={bare(pathname) === bare(item.href) ? 'page' : undefined}
      onClick={onNavigate}
    >
      {body}
    </Link>
  );
}

export default function V3Nav() {
  const pathname = usePathname() ?? '/';
  const [desktopOpen, setDesktopOpen] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  const groups = NAV_GROUPS;

  // The merged-over-hero treatment. `data-stuck` flips once the bar has left
  // the hero, and the chassis gives it a translucent ground and a blur.
  //
  // ⚠️ `data-merge="1"` is NOT set yet, and turning it on is not a one-line
  // change: merge mode makes the bar `position: fixed`, so it stops taking up
  // space and every hero has to reserve its height or the headline renders
  // underneath it. That belongs with the hero port, page by page, not here.
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMobile = useCallback(() => {
    setMobileOpen(false);
    setExpanded(null);
  }, []);

  const closeDesktop = useCallback(() => setDesktopOpen(null), []);

  // Close everything on navigation. Each route change is a client transition,
  // so without this the drawer stays open over the new page.
  //
  // ⚠️ THIS IS THE BACKSTOP, NOT THE MECHANISM — it covers navigations that
  // start somewhere else (a breadcrumb, the footer, the back button). It was
  // once the only thing closing the desktop panel and it was not enough: it
  // clears the state correctly, but `v3.css` also opened the panel on `:hover`
  // and `:focus-within`, and after a click the pointer is still inside the menu
  // and the clicked link still holds focus. State cannot win that argument, so
  // the selector went instead. See the nav band in `v3.css`.
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setDesktopOpen(null);
    setMobileOpen(false);
    setExpanded(null);
  }

  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileOpen]);

  // Leaving the mobile breakpoint with the drawer open would otherwise leave
  // the page scroll-locked behind a hidden panel.
  useEffect(() => {
    const query = window.matchMedia(MOBILE_BREAKPOINT);
    const onChange = (event: MediaQueryListEvent) => {
      if (!event.matches) closeMobile();
    };
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, [closeMobile]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (mobileOpen) {
        closeMobile();
        document.querySelector<HTMLElement>('.v3-burger')?.focus();
        return;
      }
      if (desktopOpen) {
        setDesktopOpen(null);
        (document.activeElement as HTMLElement | null)?.blur();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [closeMobile, desktopOpen, mobileOpen]);

  return (
    <nav className="v3 v3-nav" aria-label="Primary navigation" data-stuck={stuck ? '1' : '0'}>
      <div className="v3-nav-inner">
        <LogoLockup href="/" width={172} />

        <div data-r="navlinks" className="v3-nav-links">
          {groups.map((group) => {
            const active = group.activePaths.some((path) => isCurrentPath(pathname, path));
            const open = desktopOpen === group.id;
            const hasMenu = Boolean(group.items?.length);

            return (
              <div
                key={group.id}
                data-nav
                {...(open ? { 'data-open': '' } : {})}
                onMouseEnter={() => hasMenu && setDesktopOpen(group.id)}
                onMouseLeave={() => hasMenu && setDesktopOpen(null)}
                onFocus={() => hasMenu && setDesktopOpen(group.id)}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) setDesktopOpen(null);
                }}
              >
                {/* ⚠️ EVERY LINK IN HERE CLOSES THE PANEL ON CLICK, and that is
                    what makes the menu feel immediate rather than waiting on the
                    route. The desktop branch used to pass no `onClick` at all,
                    on the assumption that the `[pathname]` effect below would
                    handle it — it fires, but it cannot beat a CSS `:hover` that
                    is still true because the pointer never left the menu. The
                    hover selector is gone now (see `v3.css`), so this handler is
                    the thing that actually closes it, not a belt over braces.
                    Mobile has had the same treatment since it was written. */}
                <Link
                  href={group.href}
                  data-navtop
                  className={active ? 'v3-nav-active' : undefined}
                  aria-current={bare(pathname) === bare(group.href) ? 'page' : active ? 'location' : undefined}
                  onClick={closeDesktop}
                  {...(hasMenu
                    ? { 'aria-haspopup': true, 'aria-expanded': open, 'aria-controls': `${group.id}-menu` }
                    : {})}
                >
                  {group.label}
                  {hasMenu && <Chevron />}
                </Link>

                {hasMenu && (
                  <div id={`${group.id}-menu`} data-drop role="group" aria-label={`${group.label} links`}>
                    {group.items?.map((item) => (
                      <Destination
                        key={item.href}
                        item={item}
                        pathname={pathname}
                        onNavigate={closeDesktop}
                      />
                    ))}
                    {group.footerLinks?.map((item) => (
                      <Link key={item.href} href={item.href} data-all onClick={closeDesktop}>
                        {item.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="v3-nav-end">
          <Button href={BOOKING_URL} variant="pri" hideOnSmall className="v3-nav-cta">
            {BOOKING_LABEL}
          </Button>

          <button
            type="button"
            data-r="burger"
            className="v3-burger"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="v3-mobile-menu"
          >
            {mobileOpen ? (
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                <path d="M1 1l16 16M17 1L1 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="20" height="14" viewBox="0 0 20 14" aria-hidden="true">
                <path d="M0 1h20M0 7h20M0 13h20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* V3 never built this — its burger has no handler and its panel is a
          flat list with no sub-items. Accordion so the wedges stay one tap
          away while the grouped sections are still reachable. */}
      <div id="v3-mobile-menu" className="v3-nav-mobile" hidden={!mobileOpen}>
        {groups.map((group) => {
          const active = group.activePaths.some((path) => isCurrentPath(pathname, path));
          const hasMenu = Boolean(group.items?.length);
          const isExpanded = expanded === group.id;

          if (!hasMenu) {
            return (
              <Link
                key={group.id}
                href={group.href}
                className={`v3-nav-mobile-link${active ? ' v3-nav-active' : ''}`}
                onClick={closeMobile}
              >
                {group.label}
              </Link>
            );
          }

          return (
            <div key={group.id} className="v3-nav-mobile-group">
              <button
                type="button"
                className={`v3-nav-mobile-btn${active ? ' v3-nav-active' : ''}`}
                onClick={() => setExpanded(isExpanded ? null : group.id)}
                aria-expanded={isExpanded}
                aria-controls={`${group.id}-mobile`}
              >
                {group.label}
                <Chevron />
              </button>
              <div id={`${group.id}-mobile`} className="v3-nav-mobile-body" hidden={!isExpanded}>
                {group.items?.map((item) => (
                  <Destination key={item.href} item={item} pathname={pathname} onNavigate={closeMobile} />
                ))}
                {group.footerLinks?.map((item) => (
                  <Link key={item.href} href={item.href} data-all onClick={closeMobile}>
                    {item.title}
                  </Link>
                ))}
              </div>
            </div>
          );
        })}

        <Button href={BOOKING_URL} variant="pri" className="v3-nav-mobile-cta">
          {BOOKING_LABEL}
        </Button>
      </div>
    </nav>
  );
}

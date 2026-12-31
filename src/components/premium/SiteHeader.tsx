import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, MessageSquare, Phone, X } from 'lucide-react';
import { Logo } from '../Logo';
import { GoogleRatingBadge } from '../GoogleRatingBadge';
import { PHONE_DISPLAY, PHONE_SMS_HREF, PHONE_TEL_HREF } from '../../lib/contact';
import { HolidayHeaderDecor } from '../holiday/HolidayTheme';
import { ABOUT_LINK, FAQ_LINK, NAV_GROUPS, PRICING_LINK, REVIEWS_LINK, isNavCurrent, type NavGroup } from '../../data/nav';

export function SiteHeader() {
  const location = useLocation();
  const navRef = useRef<HTMLElement>(null);
  const triggerRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const suppressFocusOpen = useRef(false);
  const openedAt = useRef(0);
  const ignoreToggle = useRef(false);
  const openMenuRef = useRef<string | null>(null);
  const closeTimer = useRef(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const setMenu = (id: string | null) => {
    openMenuRef.current = id;
    setOpenMenu(id);
  };

  useEffect(() => {
    setMobileOpen(false);
    setMenu(null);
    setExpanded({});
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onPointer = (event: MouseEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setMenu(null);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      const current = openMenuRef.current;
      setMenu(null);
      setExpanded({});
      setMobileOpen(false);
      if (current) {
        suppressFocusOpen.current = true;
        triggerRefs.current[current]?.focus();
        window.setTimeout(() => {
          suppressFocusOpen.current = false;
        }, 0);
      }
    };
    document.addEventListener('mousedown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const openDesktop = (id: string, fromPointer = false) => {
    if (suppressFocusOpen.current) return;
    window.clearTimeout(closeTimer.current);
    if (fromPointer && openMenuRef.current !== id) {
      openedAt.current = Date.now();
      ignoreToggle.current = true;
    }
    setMenu(id);
  };

  const onParentClick = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const desktop = window.matchMedia('(min-width: 1120px)').matches;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    if (!desktop || !coarse) return;
    if (openMenuRef.current !== id || Date.now() - openedAt.current < 500) {
      event.preventDefault();
      openedAt.current = Date.now();
      setMenu(id);
    }
  };

  const onToggle = (id: string) => {
    window.clearTimeout(closeTimer.current);
    // The pointer enter that precedes a click already opened the menu.
    // Swallow that first click, then let the next one close it.
    if (ignoreToggle.current && openMenuRef.current === id) {
      ignoreToggle.current = false;
      return;
    }
    ignoreToggle.current = false;
    setMenu(openMenuRef.current === id ? null : id);
  };

  const onParentKeyDown = (event: React.KeyboardEvent<HTMLAnchorElement>, id: string) => {
    if (event.key !== 'ArrowDown') return;
    event.preventDefault();
    setMenu(id);
    window.requestAnimationFrame(() => {
      document.querySelector<HTMLAnchorElement>(`#${id}-menu a`)?.focus();
    });
  };

  const leaveGroup = (event: React.MouseEvent<HTMLDivElement>, id: string) => {
    const next = event.relatedTarget;
    if (next instanceof Node && event.currentTarget.contains(next)) return;
    const group = event.currentTarget;
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => {
      if (group.contains(document.activeElement)) return;
      if (openMenuRef.current === id) setMenu(null);
    }, 250);
  };

  const blurGroup = (event: React.FocusEvent<HTMLDivElement>) => {
    const next = event.relatedTarget;
    if (next instanceof Node && event.currentTarget.contains(next)) return;
    const group = event.currentTarget;
    window.setTimeout(() => {
      if (group.contains(document.activeElement)) return;
      setMenu(null);
    }, 0);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#2C4A35] bg-forest pt-[env(safe-area-inset-top)] text-cream">
      <HolidayHeaderDecor />
      <nav
        ref={navRef}
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-3 sm:gap-4 sm:px-4 lg:px-6"
        aria-label="Primary"
      >
        <a href="/" className="flex shrink-0 items-center gap-2 sm:gap-3">
          <Logo className="h-9 w-9 shrink-0 object-contain sm:h-11 sm:w-11" />
          <span className="font-display whitespace-nowrap text-[clamp(1.05rem,4.2vw,1.55rem)] uppercase leading-none tracking-tight text-cream lg:text-[1.45rem]">
            Bare Acre Hauling
          </span>
        </a>

        <div className="hidden h-full shrink-0 items-center gap-1 min-[1120px]:flex">
          {NAV_GROUPS.map((group) => (
            <DesktopGroup
              key={group.id}
              group={group}
              open={openMenu === group.id}
              pathname={location.pathname}
              hash={location.hash}
              triggerRef={(node) => {
                triggerRefs.current[group.id] = node;
              }}
              onEnter={() => openDesktop(group.id, true)}
              onLeave={(event) => leaveGroup(event, group.id)}
              onBlur={blurGroup}
              onParentClick={(event) => onParentClick(event, group.id)}
              onParentKeyDown={(event) => onParentKeyDown(event, group.id)}
              onParentFocus={() => openDesktop(group.id)}
              onToggle={() => onToggle(group.id)}
              onItemClick={() => setMenu(null)}
            />
          ))}
          <Link
            to={PRICING_LINK.href}
            aria-current={isNavCurrent(PRICING_LINK.href, location.pathname, location.hash) ? 'page' : undefined}
            className="inline-flex h-full items-center whitespace-nowrap px-2.5 text-[15px] font-semibold text-cream hover:text-white"
          >
            {PRICING_LINK.label}
          </Link>
          <Link
            to={FAQ_LINK.href}
            aria-current={isNavCurrent(FAQ_LINK.href, location.pathname, location.hash) ? 'page' : undefined}
            className="inline-flex h-full items-center whitespace-nowrap px-2.5 text-[15px] font-semibold text-cream hover:text-white"
          >
            {FAQ_LINK.label}
          </Link>
          <Link
            to={ABOUT_LINK.href}
            aria-current={isNavCurrent(ABOUT_LINK.href, location.pathname, location.hash) ? 'page' : undefined}
            className="inline-flex h-full items-center whitespace-nowrap px-2.5 text-[15px] font-semibold text-cream hover:text-white"
          >
            {ABOUT_LINK.label}
          </Link>
          <Link
            to={REVIEWS_LINK.href}
            aria-current={isNavCurrent(REVIEWS_LINK.href, location.pathname, location.hash) ? 'page' : undefined}
            className="inline-flex h-full items-center whitespace-nowrap px-2.5 text-[15px] font-semibold text-cream hover:text-white"
          >
            {REVIEWS_LINK.label}
          </Link>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <a
            href={PHONE_TEL_HREF}
            className="hidden items-center gap-1.5 text-sm font-bold text-cream hover:text-white min-[1120px]:inline-flex"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {PHONE_DISPLAY}
          </a>
          <div className="hidden min-[1440px]:block">
            <GoogleRatingBadge tone="on-dark" compact />
          </div>
          <a
            href={PHONE_SMS_HREF}
            aria-label="Text a photo for a price"
            className="inline-flex min-h-11 shrink-0 items-center gap-1.5 bg-ember px-2.5 text-sm font-bold text-white hover:bg-ember-deep sm:gap-2 sm:px-4"
          >
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
            <span className="md:hidden">Text a photo</span>
            <span className="hidden md:inline">Text a photo for a price</span>
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center text-cream min-[1120px]:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileOpen((value) => !value)}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div id="mobile-nav" className="border-t border-[#2C4A35] px-4 py-3 min-[1120px]:hidden">
          <a href={PHONE_TEL_HREF} className="flex min-h-12 items-center gap-2 text-lg font-bold text-cream">
            <Phone className="h-5 w-5" aria-hidden="true" />
            Call {PHONE_DISPLAY}
          </a>
          {NAV_GROUPS.map((group) => {
            const isOpen = Boolean(expanded[group.id]);
            return (
              <div key={group.id} className="border-t border-[#2C4A35]">
                <button
                  type="button"
                  className="flex min-h-12 w-full items-center justify-between text-lg font-semibold text-cream"
                  aria-expanded={isOpen}
                  aria-controls={`${group.id}-mobile`}
                  onClick={() => setExpanded((current) => ({ ...current, [group.id]: !current[group.id] }))}
                >
                  {group.label}
                  <ChevronDown className={`h-5 w-5 transition-transform ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                </button>
                {isOpen && (
                  <div id={`${group.id}-mobile`} className="pb-2 pl-3">
                    <Link
                      to={group.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-11 items-center text-base font-semibold text-cream-deep"
                    >
                      {group.overviewLabel}
                    </Link>
                    {group.items.map((item) => (
                      <Link
                        key={item.href}
                        to={item.href}
                        onClick={() => setMobileOpen(false)}
                        aria-current={isNavCurrent(item.href, location.pathname, location.hash) ? 'page' : undefined}
                        className="flex min-h-11 items-center text-base font-semibold text-cream"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
          <Link
            to={PRICING_LINK.href}
            onClick={() => setMobileOpen(false)}
            aria-current={isNavCurrent(PRICING_LINK.href, location.pathname, location.hash) ? 'page' : undefined}
            className="flex min-h-12 items-center border-t border-[#2C4A35] text-lg font-semibold text-cream"
          >
            {PRICING_LINK.label}
          </Link>
          <Link
            to={FAQ_LINK.href}
            onClick={() => setMobileOpen(false)}
            aria-current={isNavCurrent(FAQ_LINK.href, location.pathname, location.hash) ? 'page' : undefined}
            className="flex min-h-12 items-center text-lg font-semibold text-cream"
          >
            {FAQ_LINK.label}
          </Link>
          <Link
            to={ABOUT_LINK.href}
            onClick={() => setMobileOpen(false)}
            aria-current={isNavCurrent(ABOUT_LINK.href, location.pathname, location.hash) ? 'page' : undefined}
            className="flex min-h-12 items-center text-lg font-semibold text-cream"
          >
            {ABOUT_LINK.label}
          </Link>
          <Link
            to={REVIEWS_LINK.href}
            onClick={() => setMobileOpen(false)}
            aria-current={isNavCurrent(REVIEWS_LINK.href, location.pathname, location.hash) ? 'page' : undefined}
            className="flex min-h-12 items-center text-lg font-semibold text-cream"
          >
            {REVIEWS_LINK.label}
          </Link>
          <GoogleRatingBadge tone="on-dark" />
        </div>
      )}
    </header>
  );
}

function DesktopGroup({
  group,
  open,
  pathname,
  hash,
  triggerRef,
  onEnter,
  onLeave,
  onBlur,
  onParentClick,
  onParentKeyDown,
  onParentFocus,
  onToggle,
  onItemClick,
}: {
  group: NavGroup;
  open: boolean;
  pathname: string;
  hash: string;
  triggerRef: (node: HTMLAnchorElement | null) => void;
  onEnter: () => void;
  onLeave: (event: React.MouseEvent<HTMLDivElement>) => void;
  onBlur: (event: React.FocusEvent<HTMLDivElement>) => void;
  onParentClick: (event: React.MouseEvent<HTMLAnchorElement>) => void;
  onParentKeyDown: (event: React.KeyboardEvent<HTMLAnchorElement>) => void;
  onParentFocus: () => void;
  onToggle: () => void;
  onItemClick: () => void;
}) {
  const hubCurrent = isNavCurrent(group.href, pathname, hash);
  return (
    <div className="relative flex h-full items-center" onMouseEnter={onEnter} onMouseLeave={onLeave} onBlur={onBlur}>
      <Link
        ref={triggerRef}
        to={group.href}
        aria-current={hubCurrent ? 'page' : undefined}
        onClick={onParentClick}
        onKeyDown={onParentKeyDown}
        onFocus={onParentFocus}
        className="inline-flex h-full items-center whitespace-nowrap pl-2.5 text-[15px] font-semibold text-cream hover:text-white"
      >
        {group.label}
      </Link>
      <button
        type="button"
        className="inline-flex h-full items-center px-1.5 text-cream hover:text-white"
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls={`${group.id}-menu`}
        aria-label={`${open ? 'Hide' : 'Show'} ${group.label} menu`}
        onClick={onToggle}
        onFocus={onParentFocus}
      >
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      <div
        id={`${group.id}-menu`}
        role="group"
        aria-label={group.label}
        hidden={!open}
        className="absolute left-0 top-full z-50 min-w-[16.5rem] border border-forest-mid bg-forest py-1 shadow-xl"
      >
        {group.items.map((item) => (
          <Link
            key={item.href}
            to={item.href}
            onClick={onItemClick}
            aria-current={isNavCurrent(item.href, pathname, hash) ? 'page' : undefined}
            className="flex min-h-11 items-center px-4 text-[15px] font-semibold text-cream hover:bg-forest-mid hover:text-white"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

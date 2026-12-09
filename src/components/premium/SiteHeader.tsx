import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, MessageSquare, X } from 'lucide-react';
import { Logo } from '../Logo';
import { GoogleRatingBadge } from '../GoogleRatingBadge';
import { PHONE_DISPLAY, PHONE_SMS_HREF, PHONE_TEL_HREF } from '../../lib/contact';
import { HolidayHeaderDecor } from '../holiday/HolidayTheme';

const LINKS = [
  { href: '/#how-it-works', id: 'how-it-works', label: 'How it works' },
  { href: '/demolition', id: '', label: 'Demolition' },
  { href: '/pricing', id: '', label: 'Pricing' },
  { href: '/#faq', id: 'faq', label: 'FAQ' },
];

const MORE_LINKS = [
  { href: '/hot-tub-removal', label: 'Hot tub removal' },
  { href: '/cleanouts', label: 'Cleanouts' },
  { href: '/yard-debris', label: 'Yard debris' },
  { href: '/booking', label: 'Request a quote' },
  { href: '/service-areas', label: 'Service areas' },
  { href: '/#before-after', label: 'Before and after' },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const go = (id: string) => (event: React.MouseEvent<HTMLAnchorElement>) => {
    setOpen(false);
    if (!id || location.pathname !== '/') return;
    const el = document.getElementById(id);
    if (!el) return;
    event.preventDefault();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#2C4A35] bg-forest pt-[env(safe-area-inset-top)] text-cream">
      <HolidayHeaderDecor />
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-4 lg:px-6" aria-label="Primary">
        <a href="/" className="flex min-w-0 items-center gap-2 sm:gap-3">
          <Logo className="h-9 w-9 shrink-0 object-contain sm:h-11 sm:w-11" />
          <span className="font-display whitespace-nowrap text-[clamp(1.05rem,4.8vw,1.7rem)] uppercase leading-none tracking-tight text-cream sm:tracking-normal">
            Bare Acre Hauling
          </span>
        </a>

        <div className="hidden items-center gap-6 lg:flex">
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={go(link.id)}
              aria-current={link.href !== '/' && location.pathname === link.href ? 'page' : undefined}
              className="text-[15px] font-semibold text-cream hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <div className="hidden flex-col items-end leading-tight xl:flex">
            <a href={PHONE_TEL_HREF} className="text-sm font-bold text-cream hover:text-white">
              {PHONE_DISPLAY}
            </a>
            <GoogleRatingBadge tone="on-dark" compact />
          </div>
          <a
            href={PHONE_SMS_HREF}
            className="inline-flex min-h-11 shrink-0 items-center gap-1.5 bg-ember px-2.5 text-sm font-bold text-white hover:bg-ember-deep sm:gap-2 sm:px-4"
          >
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
            Text a photo
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center text-cream lg:hidden"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="border-t border-[#2C4A35] px-4 py-3 lg:hidden">
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={go(link.id)}
              className="flex min-h-11 items-center text-lg font-semibold text-cream"
            >
              {link.label}
            </a>
          ))}
          {MORE_LINKS.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              onClick={() => setOpen(false)}
              className="flex min-h-11 items-center text-lg font-semibold text-cream"
            >
              {link.label}
            </Link>
          ))}
          <GoogleRatingBadge tone="on-dark" />
        </div>
      )}
    </header>
  );
}

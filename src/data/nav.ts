export type NavLink = {
  label: string;
  href: string;
};

export type NavGroup = {
  id: string;
  label: string;
  /** Hub page for the group label. */
  href: string;
  overviewLabel: string;
  items: NavLink[];
};

/** Junk pages that exist today. TV removal does not have its own page. */
export const JUNK_REMOVAL_NAV: NavGroup = {
  id: 'junk-removal',
  label: 'Junk Removal',
  href: '/',
  overviewLabel: 'All junk removal',
  items: [
    { label: 'Furniture removal', href: '/furniture-removal/' },
    { label: 'Appliance removal', href: '/appliance-removal/' },
    { label: 'Mattress removal', href: '/mattress-removal/' },
    { label: 'Yard debris', href: '/yard-debris/' },
    { label: 'Garage and estate cleanouts', href: '/cleanouts/' },
  ],
};

/**
 * Carpet, shed, light structure, and interior demolition. Shed, light
 * structure, and interior work live as sections on /demolition/. Hot tub
 * removal already has its own page.
 */
export const DEMOLITION_NAV: NavGroup = {
  id: 'demolition',
  label: 'Demolition',
  href: '/demolition/',
  overviewLabel: 'All light demolition',
  items: [
    { label: 'Carpet removal', href: '/carpet-removal/' },
    { label: 'Shed removal', href: '/demolition/#shed-removal' },
    { label: 'Light structure removal', href: '/demolition/#light-structure-removal' },
    { label: 'Interior demolition', href: '/demolition/#interior-demolition' },
    { label: 'Hot tub removal', href: '/hot-tub-removal/' },
  ],
};

export const NAV_GROUPS: NavGroup[] = [JUNK_REMOVAL_NAV, DEMOLITION_NAV];

export const PRICING_LINK: NavLink = { label: 'Pricing', href: '/pricing/' };
export const FAQ_LINK: NavLink = { label: 'FAQ', href: '/faq/' };
export const ABOUT_LINK: NavLink = { label: 'About', href: '/about/' };
export const REVIEWS_LINK: NavLink = { label: 'Reviews', href: '/reviews/' };

export function navPath(href: string): string {
  const path = href.split('#')[0].replace(/\/+$/, '');
  return path || '/';
}

export function isNavCurrent(href: string, pathname: string, hash: string): boolean {
  const path = navPath(href);
  const current = pathname.replace(/\/+$/, '') || '/';
  if (path !== current) return false;
  const hashPart = href.split('#')[1];
  if (hashPart) return hash === `#${hashPart}`;
  return hash === '';
}

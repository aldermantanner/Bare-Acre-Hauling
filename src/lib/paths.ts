import { TOWN_PAGES, townPath } from '../data/towns';

/** Homepage, pricing, service areas, and town landings share the forest/cream chrome. */
export function isPremiumPath(pathname: string): boolean {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (path === '/' || path === '/pricing' || path === '/service-areas') return true;
  return TOWN_PAGES.some((town) => townPath(town.slug) === path);
}

/** Staff tools keep the older chrome. Every public page uses the forest and cream shell. */
const CLASSIC_PATHS = new Set(['/admin', '/mybookings']);

export const SITE_ORIGIN = 'https://bareacrehauling.com';

/** Final URL Netlify serves. Pretty URLs add a trailing slash, and the host has no www. */
export function canonicalUrl(pathname: string): string {
  const raw = pathname.split('?')[0].split('#')[0];
  let path = raw;
  if (/^https?:\/\//i.test(raw)) {
    const parsed = new URL(raw);
    path = parsed.pathname;
  }
  path = path.replace(/\/+$/, '');
  if (!path) return `${SITE_ORIGIN}/`;
  if (!path.startsWith('/')) path = `/${path}`;
  return `${SITE_ORIGIN}${path}/`;
}

export function isPremiumPath(pathname: string): boolean {
  const path = pathname.replace(/\/+$/, '') || '/';
  return !CLASSIC_PATHS.has(path);
}

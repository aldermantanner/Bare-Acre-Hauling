import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { townSlugs } from './town-slugs.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const origin = 'https://bareacrehauling.com';
const towns = townSlugs(root);

const pages = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/pricing/', changefreq: 'weekly', priority: '0.8' },
  { path: '/booking/', changefreq: 'weekly', priority: '0.9' },
  { path: '/faq/', changefreq: 'monthly', priority: '0.6' },
  { path: '/about/', changefreq: 'monthly', priority: '0.7' },
  { path: '/reviews/', changefreq: 'monthly', priority: '0.7' },
  { path: '/service-areas/', changefreq: 'monthly', priority: '0.8' },
  { path: '/yard-debris/', changefreq: 'monthly', priority: '0.8' },
  { path: '/demolition/', changefreq: 'monthly', priority: '0.9' },
  { path: '/hot-tub-removal/', changefreq: 'monthly', priority: '0.8' },
  { path: '/cleanouts/', changefreq: 'monthly', priority: '0.8' },
  { path: '/carpet-removal/', changefreq: 'monthly', priority: '0.8' },
  { path: '/furniture-removal/', changefreq: 'monthly', priority: '0.8' },
  { path: '/appliance-removal/', changefreq: 'monthly', priority: '0.8' },
  { path: '/mattress-removal/', changefreq: 'monthly', priority: '0.8' },
  ...towns.map((slug) => ({ path: `/${slug}/`, changefreq: 'monthly', priority: '0.7' })),
  { path: '/privacypolicy/', changefreq: 'yearly', priority: '0.3' },
  { path: '/termsandconditions/', changefreq: 'yearly', priority: '0.3' },
];

const lastmod = new Date().toISOString().slice(0, 10);
const body = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...pages.map((page) => {
    const loc = page.path === '/' ? `${origin}/` : `${origin}${page.path}`;
    return [
      '  <url>',
      `    <loc>${loc}</loc>`,
      `    <lastmod>${lastmod}</lastmod>`,
      `    <changefreq>${page.changefreq}</changefreq>`,
      `    <priority>${page.priority}</priority>`,
      '  </url>',
    ].join('\n');
  }),
  '</urlset>',
  '',
].join('\n');

for (const file of ['public/sitemap.xml', 'sitemap.xml']) {
  fs.writeFileSync(path.join(root, file), body);
}

const servicePages = ['/faq/', '/demolition/', '/hot-tub-removal/', '/cleanouts/', '/carpet-removal/', '/furniture-removal/', '/appliance-removal/', '/mattress-removal/'];
for (const servicePath of servicePages) {
  if (!pages.some((page) => page.path === servicePath)) {
    console.error(`Sitemap is missing ${servicePath}`);
    process.exit(1);
  }
}
const expected = 15 + towns.length;
if (towns.length !== 63) {
  console.error(`Expected 63 town pages, found ${towns.length}`);
  process.exit(1);
}
if (!towns.includes('junk-removal-tigard') || !towns.includes('junk-removal-tualatin') || !towns.includes('junk-removal-newberg')) {
  console.error('Sitemap is missing Tigard, Tualatin, or Newberg');
  process.exit(1);
}
if (towns.some((slug) => /portland|gresham/i.test(slug))) {
  console.error('Sitemap must not include Portland or Gresham');
  process.exit(1);
}
console.log(`Wrote sitemap with ${expected + 2} URLs, lastmod ${lastmod}`);

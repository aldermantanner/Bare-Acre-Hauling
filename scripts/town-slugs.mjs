import fs from 'node:fs';
import path from 'node:path';

function slugify(city) {
  return (
    'junk-removal-' +
    city
      .toLowerCase()
      .replace(/\./g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
  );
}

/** Town page slugs from the core list and the generated catalog. */
export function townSlugs(root) {
  const townsTs = fs.readFileSync(path.join(root, 'src/data/towns.ts'), 'utf8');
  const catalog = fs.readFileSync(path.join(root, 'src/data/townCatalog.ts'), 'utf8');
  const core = [...townsTs.matchAll(/slug: '([^']+)'/g)].map((match) => match[1]);
  const extra = [];
  const blocks = catalog.split(/\n\s*\{/);
  for (const block of blocks) {
    const city = block.match(/"city": "([^"]+)"/);
    if (!city) continue;
    const explicit = block.match(/"slug": "([^"]+)"/);
    extra.push(explicit ? explicit[1] : slugify(city[1]));
  }
  const slugs = [...new Set([...core, ...extra])];
  if (slugs.some((slug) => /portland|gresham/i.test(slug))) {
    throw new Error('Town list must not include Portland or Gresham');
  }
  return slugs;
}

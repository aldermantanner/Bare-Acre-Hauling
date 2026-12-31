import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { townSlugs } from './town-slugs.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const port = 4173;
const origin = `http://127.0.0.1:${port}`;

const slugs = townSlugs(root);

const routes = [
  '/pricing',
  '/booking',
  '/faq',
  '/about',
  '/reviews',
  '/service-areas',
  ...slugs.map((slug) => `/${slug}`),
  '/privacypolicy',
  '/termsandconditions',
  '/ad-landing',
  '/carpet-removal-landing',
  '/hot-tub-shed-removal',
  '/yard-debris',
  '/demolition',
  '/hot-tub-removal',
  '/cleanouts',
  '/carpet-removal',
  '/furniture-removal',
  '/appliance-removal',
  '/mattress-removal',
  '/',
];

function chromePath() {
  const candidates = [
    process.env.CHROME_PATH,
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/local/bin/google-chrome',
  ].filter(Boolean);
  return candidates.find((candidate) => fs.existsSync(candidate));
}

function waitForServer() {
  const started = Date.now();
  return new Promise((resolve, reject) => {
    const tick = async () => {
      try {
        const response = await fetch(origin);
        if (response.ok) {
          resolve();
          return;
        }
      } catch {
        // Preview is still starting.
      }
      if (Date.now() - started > 30000) {
        reject(new Error('vite preview did not start'));
        return;
      }
      setTimeout(tick, 250);
    };
    tick();
  });
}

function outputFile(route) {
  if (route === '/') return path.join(dist, 'index.html');
  return path.join(dist, route.slice(1), 'index.html');
}

function routeChunkName(route, fileName) {
  const prefixes = {
    '/pricing': 'PricingPage-',
    '/booking': 'BookingPage-',
    '/faq': 'FaqPage-',
    '/about': 'AboutPage-',
    '/reviews': 'ReviewsPage-',
    '/ad-landing': 'AdLandingPage-',
    '/carpet-removal-landing': 'CarpetRemovalLandingPage-',
    '/hot-tub-shed-removal': 'HotTubShedRemovalLandingPage-',
    '/yard-debris': 'YardDebrisPage-',
    '/demolition': 'DemolitionPage-',
    '/hot-tub-removal': 'HotTubPage-',
    '/cleanouts': 'CleanoutPage-',
    '/carpet-removal': 'CarpetRemovalPage-',
    '/furniture-removal': 'FurnitureRemovalPage-',
    '/appliance-removal': 'ApplianceRemovalPage-',
    '/mattress-removal': 'MattressRemovalPage-',
    '/privacypolicy': 'PrivacyPolicyPage-',
    '/termsandconditions': 'TermsAndConditionsPage-',
  };
  const prefix = prefixes[route];
  return Boolean(prefix && fileName.startsWith(prefix));
}

const preview = spawn(
  'npx',
  ['vite', 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'],
  { cwd: root, detached: true, stdio: ['ignore', 'pipe', 'pipe'] },
);

let previewLog = '';
preview.stdout.on('data', (chunk) => {
  previewLog += chunk.toString();
});
preview.stderr.on('data', (chunk) => {
  previewLog += chunk.toString();
});

function stopPreview() {
  try {
    process.kill(-preview.pid, 'SIGTERM');
  } catch {
    preview.kill('SIGTERM');
  }
}

try {
  await waitForServer();
  const executablePath = chromePath();
  const browser = await chromium.launch({
    headless: true,
    executablePath,
    args: ['--no-sandbox', '--disable-dev-shm-usage'],
  });

  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
    await page.route('**/*', (route) => {
      const url = route.request().url();
      if (/google|gstatic|doubleclick|googlesyndication|facebook\.net|openstreetmap/.test(url)) {
        return route.abort();
      }
      return route.continue();
    });
    // Vite preview falls back to dist/index.html. Writing the homepage first
    // used to leak homepage image preloads into every later route.
    const shellPath = path.join(dist, 'index.html');
    const shellHtml = fs.readFileSync(shellPath, 'utf8');
    for (const route of routes) {
      fs.writeFileSync(shellPath, shellHtml);
      const response = await page.goto(`${origin}${route}`, { waitUntil: 'domcontentloaded', timeout: 20000 });
      if (!response || !response.ok()) {
        throw new Error(`Preview returned ${response?.status()} for ${route}`);
      }
      await page.waitForSelector('h1', { timeout: 15000 });
      await page.waitForSelector('link[rel="canonical"]', { state: 'attached', timeout: 15000 });
      await page.waitForSelector('script[type="application/ld+json"]', { state: 'attached', timeout: 15000 });
      // The call bar is portaled to document.body. Saving it would leave a
      // second bar behind when React mounts another one on load.
      await page.evaluate(() => {
        document.querySelectorAll('body > nav[aria-label="Call or text Bare Acre Hauling"]').forEach((el) => {
          el.remove();
        });
      });
      let html = await page.content();
      html = html.replaceAll(origin, '');
      html = html.replace(/<link rel="preload" as="image"[^>]*>/g, '');
      html = html.replace(/<link rel="modulepreload"[^>]*>/g, '');
      const heroPreload =
        '<link rel="preload" as="image" type="image/avif" href="/work/jobs/truck-sign-800.avif" imagesrcset="/work/jobs/truck-sign-640.avif 640w, /work/jobs/truck-sign-800.avif 800w, /work/jobs/truck-sign-1000.avif 1000w, /work/jobs/truck-sign-1500.avif 1500w" imagesizes="100vw" fetchpriority="high" />';
      // Homepage hero preload belongs on / only. Other routes inherit the shell.
      if (route === '/') {
        // Keep this after the viewport tag. A preload scanner that runs earlier
        // can assume a desktop width and fetch the 1500px hero on mobile.
        html = html.replace(/<meta name="viewport"[^>]*>/, (match) => `${match}\n    ${heroPreload}`);
        if (!html.includes('rel="preload" as="image"')) {
          html = html.replace('</title>', `</title>\n    ${heroPreload}`);
        }
      } else {
        const assetDir = path.join(dist, 'assets');
        const fonts = fs.readdirSync(assetDir).filter((name) => name.endsWith('.woff2'));
        const fontPreloads = fonts
          .filter((name) => /source-sans-3-latin-400|barlow-condensed-latin-700/.test(name))
          .map((name) => `<link rel="preload" as="font" type="font/woff2" href="/assets/${name}" crossorigin />`)
          .join('\n    ');
        if (fontPreloads) html = html.replace('</title>', `</title>\n    ${fontPreloads}`);
        const chunks = fs
          .readdirSync(assetDir)
          .filter((name) => name.endsWith('.js') && routeChunkName(route, name));
        const modulePreloads = chunks
          .map((name) => `<link rel="modulepreload" as="script" crossorigin href="/assets/${name}" />`)
          .join('\n    ');
        if (modulePreloads) html = html.replace('</title>', `</title>\n    ${modulePreloads}`);
      }
      const file = outputFile(route);
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, html);
      const title = await page.title();
      console.log(`prerendered ${route} -> ${path.relative(root, file)} (${title})`);
    }
  } finally {
    await browser.close();
  }
} catch (error) {
  console.error(previewLog);
  console.error(error);
  process.exitCode = 1;
} finally {
  stopPreview();
}

process.exit(process.exitCode || 0);

import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const port = 4178;
const origin = `http://127.0.0.1:${port}`;
const callSendTo = 'AW-18481474642/Iii_CKy_w9IdENLY0-xE';
const formatted = '503-555-0199';
const mobile = '+15035550199';
const tel = `tel:${mobile}`;
const smsDigits = '5035550199';
const paren = '(503) 555-0199';

function chromePath() {
  const candidates = [process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable'].filter(Boolean);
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
        // Vite is still starting.
      }
      if (Date.now() - started > 30000) {
        reject(new Error('vite did not start'));
        return;
      }
      setTimeout(tick, 250);
    };
    tick();
  });
}

function assert(condition, message, details) {
  if (condition) return;
  const extra = details === undefined ? '' : `\n${JSON.stringify(details, null, 2)}`;
  throw new Error(`${message}${extra}`);
}

async function readSurface(page) {
  return page.evaluate(() => {
    const textOf = (selector) => [...document.querySelectorAll(selector)].map((node) => node.textContent ?? '');
    return {
      tel: [...document.querySelectorAll('a[href^="tel:"], a[href^="TEL:"]')].map((node) => node.getAttribute('href')),
      sms: [...document.querySelectorAll('a[href^="sms:"], a[href^="SMS:"]')].map((node) => node.getAttribute('href')),
      text: document.body.innerText,
      placeholders: [...document.querySelectorAll('input[placeholder], textarea[placeholder]')].map((node) => node.getAttribute('placeholder')),
      alts: [...document.querySelectorAll('[alt]')].map((node) => node.getAttribute('alt')).filter((alt) => alt && /3705|874/.test(alt)),
      schema: [...document.querySelectorAll('script[type="application/ld+json"]')].map((node) => node.textContent ?? ''),
      hasGtag: Boolean(document.querySelector('script[src*="googletagmanager.com/gtag/js?id=AW-18481474642"]')),
      hasCallScript: Boolean(document.querySelector('script[src="/website-call-tracking.js"]')),
      dataLayer: (window.dataLayer || []).map((entry) => {
        const serialize = (value) => {
          if (typeof value === 'function') return '[function]';
          if (Array.isArray(value)) return value.map(serialize);
          if (value && typeof value === 'object') {
            const out = {};
            for (const [key, item] of Object.entries(value)) out[key] = serialize(item);
            return out;
          }
          return value;
        };
        const list = [];
        for (let i = 0; i < entry.length; i += 1) list.push(serialize(entry[i]));
        return list;
      }),
    };
  });
}

function assertCallSnippet(surface, label) {
  const blob = JSON.stringify(surface.dataLayer);
  assert(!blob.includes('PASTE_LABEL_HERE'), `${label}: placeholder label was sent to gtag`, surface.dataLayer);
  const config = surface.dataLayer.find((entry) => entry[0] === 'config' && entry[1] === callSendTo);
  assert(config, `${label}: website call config ${callSendTo} did not fire`, surface.dataLayer);
  assert(config[2]?.phone_conversion_number === '503-874-3705', `${label}: phone_conversion_number was not 503-874-3705`, config);
  assert(config[2]?.phone_conversion_callback === '[function]', `${label}: phone_conversion_callback was not passed`, config);
}

function assertSwapped(surface, label) {
  assert(surface.hasGtag, `${label}: Google tag is missing`);
  assert(surface.hasCallScript, `${label}: website call script is missing`);
  assertCallSnippet(surface, label);
  assert(surface.tel.length > 0, `${label}: no tel links`, surface.tel);
  assert(surface.sms.length > 0, `${label}: no sms links`, surface.sms);
  assert(surface.tel.every((href) => href === tel), `${label}: tel hrefs were not all swapped`, surface.tel);
  assert(
    surface.sms.every((href) => href.startsWith(`sms:${smsDigits}`) && !href.includes('874')),
    `${label}: sms hrefs were not swapped`,
    surface.sms,
  );
  assert(surface.sms.some((href) => href.includes('body=')), `${label}: sms body was dropped`, surface.sms);
  assert(!surface.text.includes('503-874-3705'), `${label}: dashed number still visible`);
  assert(!surface.text.includes('(503) 874-3705'), `${label}: parenthesized number still visible`);
  assert(!surface.text.includes('5038743705'), `${label}: digits-only number still visible`);
  assert(!surface.alts.some((alt) => alt.includes('874-3705') || alt.includes('8743705')), `${label}: alt text still has the real number`, surface.alts);
  const phoneSchemas = surface.schema.filter((schema) => schema.includes('telephone') || schema.includes('503'));
  assert(phoneSchemas.some((schema) => schema.includes('+15038743705')), `${label}: JSON-LD lost the real business number`, phoneSchemas);
  assert(
    surface.schema.every((schema) => !schema.includes('5035550199') && !schema.includes('503-555-0199')),
    `${label}: JSON-LD was swapped to the test number`,
  );
}

async function waitForText(page, label, predicate, arg) {
  try {
    await page.waitForFunction(predicate, arg, { timeout: 8000 });
  } catch (error) {
    const debug = await page.evaluate(() => ({
      url: location.href,
      token: window.__bahNavToken ?? null,
      hasReal: document.body.innerText.includes('503-874-3705'),
      hasSwap: document.body.innerText.includes('503-555-0199'),
      hasParen: document.body.innerText.includes('(503) 555-0199'),
      h1: document.querySelector('h1')?.innerText ?? null,
      tel: [...document.querySelectorAll('a[href^="tel:"]')].slice(0, 5).map((node) => node.getAttribute('href')),
    }));
    console.error(`TIMEOUT ${label}`, debug);
    throw error;
  }
}

async function simulate(page) {
  await page.evaluate(({ formattedNumber, mobileNumber }) => {
    window.__bahSimulateWebsiteCall(formattedNumber, mobileNumber);
  }, { formattedNumber: formatted, mobileNumber: mobile });
}

async function preventContactNavigation(page) {
  await page.evaluate(() => {
    document.addEventListener('click', (event) => {
      const anchor = event.target instanceof Element ? event.target.closest('a') : null;
      if (!anchor) return;
      const href = (anchor.getAttribute('href') || '').toLowerCase();
      if (href.startsWith('tel:') || href.startsWith('sms:')) event.preventDefault();
    }, true);
  });
}

function conversionCount(surface) {
  return surface.dataLayer.filter((entry) => {
    return entry[0] === 'event' && entry[1] === 'conversion' && entry[2]?.send_to === 'AW-18481474642/9kPMCOn41qgdENLY0-xE';
  }).length;
}

const vite = spawn('npx', ['vite', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], {
  cwd: root,
  detached: true,
  stdio: ['ignore', 'pipe', 'pipe'],
});
let viteLog = '';
vite.stdout.on('data', (chunk) => {
  viteLog += chunk.toString();
});
vite.stderr.on('data', (chunk) => {
  viteLog += chunk.toString();
});

function stopVite() {
  try {
    process.kill(-vite.pid, 'SIGTERM');
  } catch {
    vite.kill('SIGTERM');
  }
}

const report = {};

try {
  await waitForServer();
  const browser = await chromium.launch({
    headless: true,
    executablePath: chromePath(),
    args: ['--no-sandbox', '--disable-dev-shm-usage'],
  });
  try {
    const context = await browser.newContext({
      bypassCSP: true,
      viewport: { width: 1280, height: 900 },
    });
    await context.route('**/*', (route) => {
      const url = route.request().url();
      if (/googletagmanager\.com|google-analytics\.com|googleadservices\.com|gstatic\.com|doubleclick\.net|googlesyndication\.com|www\.google\.com/.test(url)) return route.abort();
      return route.continue();
    });
    const page = await context.newPage();
    await page.goto(`${origin}/`, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof window.__bahSimulateWebsiteCall === 'function');
    await page.waitForFunction(() => document.body.innerText.includes('503-874-3705'));
    await preventContactNavigation(page);

    const before = await readSurface(page);
    assert(before.hasGtag, 'homepage is missing the Google tag');
    assert(before.hasCallScript, 'homepage is missing the call-tracking script');
    assert(before.text.includes('503-874-3705'), 'homepage did not render the real number before the callback');
    assert(before.tel.some((href) => href.includes('503-874-3705')), 'homepage tel href was not the real number', before.tel);
    assert(before.sms.some((href) => href.includes('5038743705?body=')), 'homepage sms href was not the real number', before.sms);
    const smsBodiesBefore = before.sms.map((href) => href.slice(href.search(/[?&]/)));

    await page.locator('a[href^="tel:"]').first().click();
    const afterClick = await readSurface(page);
    assert(conversionCount(afterClick) >= 1, 'tap conversion did not fire on the original tel link', afterClick.dataLayer);

    await page.evaluate(() => {
      const input = document.createElement('input');
      input.id = 'placeholder-probe';
      input.placeholder = '503-874-3705';
      document.body.appendChild(input);
      const customer = document.createElement('a');
      customer.id = 'customer-probe';
      customer.href = 'tel:9715550100';
      customer.textContent = '971-555-0100';
      document.body.appendChild(customer);
    });
    await simulate(page);
    await page.waitForFunction((next) => document.body.innerText.includes(next), formatted);
    const probes = await page.evaluate(() => ({
      placeholder: document.querySelector('#placeholder-probe')?.getAttribute('placeholder'),
      customerHref: document.querySelector('#customer-probe')?.getAttribute('href'),
      customerText: document.querySelector('#customer-probe')?.textContent,
    }));
    assert(probes.placeholder === '503-874-3705', 'phone field placeholder was swapped', probes);
    assert(probes.customerHref === 'tel:9715550100', 'a different phone number was swapped', probes);
    assert(probes.customerText === '971-555-0100', 'a different phone number text was swapped', probes);
    await page.evaluate(() => {
      document.querySelector('#placeholder-probe')?.remove();
      document.querySelector('#customer-probe')?.remove();
    });
    const home = await readSurface(page);
    assertSwapped(home, 'homepage');
    assert(home.text.includes(formatted), 'homepage text was not the forwarding number');
    assert(
      home.sms.map((href) => href.slice(href.search(/[?&]/))).join('|') === smsBodiesBefore.join('|'),
      'homepage sms bodies changed',
      home.sms,
    );
    const clicksBeforeSecond = conversionCount(home);
    await page.locator('a[href^="tel:"]').first().click();
    const afterSecondClick = await readSurface(page);
    assert(
      conversionCount(afterSecondClick) > clicksBeforeSecond,
      'tap conversion did not fire on the swapped tel link',
      afterSecondClick.dataLayer,
    );

    await page.evaluate(() => {
      window.__bahNavToken = 'spa';
    });
    await page.locator('a[href="/privacypolicy"]').first().click();
    await waitForText(
      page,
      'privacy page',
      (next) => {
        const text = document.body.innerText.toLowerCase();
        return text.includes('privacy policy') && text.includes(next.toLowerCase());
      },
      paren,
    );
    const privacy = await readSurface(page);
    assert(await page.evaluate(() => window.__bahNavToken) === 'spa', 'privacy route did a full page load');
    assertSwapped(privacy, 'privacy after client navigation');
    assert(privacy.text.includes(paren), 'privacy page lost the parenthesized format');
    assert(privacy.text.includes(formatted), 'privacy header lost the dashed format');

    await page.goBack();
    await waitForText(
      page,
      'back to homepage',
      (next) => {
        const text = document.body.innerText.toLowerCase();
        return text.includes('we take it') && text.includes(next.toLowerCase());
      },
      formatted,
    );
    const homeAgain = await readSurface(page);
    assert(await page.evaluate(() => window.__bahNavToken) === 'spa', 'back navigation reloaded the page');
    assertSwapped(homeAgain, 'homepage after back');

    await page.evaluate(() => {
      window.history.pushState(window.history.state, '', '/ad-landing');
      window.dispatchEvent(new PopStateEvent('popstate'));
    });
    await waitForText(
      page,
      'ad-landing via client navigation',
      (next) => {
        const text = document.body.innerText.toLowerCase();
        return text.includes('you approve the price before we start') && text.includes(next.toLowerCase());
      },
      formatted,
    );
    const adFromSpa = await readSurface(page);
    assert(await page.evaluate(() => window.__bahNavToken) === 'spa', 'ad-landing navigation reloaded the page');
    assertSwapped(adFromSpa, 'ad-landing after client navigation');
    report.spa = {
      homeTel: home.tel.slice(0, 3),
      homeSms: home.sms.slice(0, 2),
      privacyHasParen: privacy.text.includes(paren),
      adLandingTel: adFromSpa.tel.slice(0, 3),
      stayedOnOneDocument: true,
    };

    await page.goto(`${origin}/ad-landing`, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof window.__bahSimulateWebsiteCall === 'function');
    await page.waitForFunction(() => document.body.innerText.includes('503-874-3705'));
    await preventContactNavigation(page);
    const adBefore = await readSurface(page);
    assert(adBefore.hasGtag, 'ad-landing full load is missing the Google tag');
    assert(adBefore.text.includes('503-874-3705'), 'ad-landing did not render the real number on first load');
    await simulate(page);
    await page.waitForFunction((next) => document.body.innerText.includes(next), formatted);
    const adFresh = await readSurface(page);
    assertSwapped(adFresh, 'ad-landing first load');
    await page.evaluate(() => {
      window.__bahNavToken = 'ad';
    });
    await page.getByRole('link', { name: 'Prefer a form? Request a quote' }).first().click();
    await waitForText(
      page,
      'booking via client navigation',
      (next) => {
        const text = document.body.innerText.toLowerCase();
        return text.includes('text a photo for a price') && text.includes(next.toLowerCase());
      },
      formatted,
    );
    const booking = await readSurface(page);
    assert(await page.evaluate(() => window.__bahNavToken) === 'ad', 'booking navigation reloaded the page');
    assertSwapped(booking, 'booking after client navigation');
    report.adLandingFirstLoad = {
      tel: adFresh.tel.slice(0, 3),
      sms: adFresh.sms.slice(0, 2),
      bookingPlaceholder: booking.placeholders,
    };

    await page.goto(`${origin}/carpet-removal-landing`, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof window.__bahSimulateWebsiteCall === 'function');
    await page.waitForFunction(() => document.body.innerText.includes('503-874-3705'));
    await preventContactNavigation(page);
    const carpetBefore = await readSurface(page);
    assert(carpetBefore.hasGtag, 'carpet-removal-landing full load is missing the Google tag');
    assert(carpetBefore.hasCallScript, 'carpet-removal-landing is missing /website-call-tracking.js');
    assert(carpetBefore.text.includes('503-874-3705'), 'carpet-removal-landing did not render the real number on first load');
    await simulate(page);
    await page.waitForFunction((next) => document.body.innerText.includes(next), formatted);
    const carpetFresh = await readSurface(page);
    assertSwapped(carpetFresh, 'carpet-removal-landing first load');
    report.carpetLandingFirstLoad = {
      tel: carpetFresh.tel.slice(0, 3),
      sms: carpetFresh.sms.slice(0, 2),
    };

    await page.goto(`${origin}/hot-tub-shed-removal`, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof window.__bahSimulateWebsiteCall === 'function');
    await page.waitForFunction(() => document.body.innerText.includes('503-874-3705'));
    await preventContactNavigation(page);
    const shedBefore = await readSurface(page);
    assert(shedBefore.hasGtag, 'hot-tub-shed-removal full load is missing the Google tag');
    assert(shedBefore.hasCallScript, 'hot-tub-shed-removal is missing /website-call-tracking.js');
    assert(shedBefore.text.includes('503-874-3705'), 'hot-tub-shed-removal did not render the real number on first load');
    await simulate(page);
    await page.waitForFunction((next) => document.body.innerText.includes(next), formatted);
    const shedFresh = await readSurface(page);
    assertSwapped(shedFresh, 'hot-tub-shed-removal first load');
    report.hotTubShedLandingFirstLoad = {
      tel: shedFresh.tel.slice(0, 3),
      sms: shedFresh.sms.slice(0, 2),
    };

    const mobileContext = await browser.newContext({
      bypassCSP: true,
      viewport: { width: 390, height: 844 },
    });
    await mobileContext.route('**/*', (route) => {
      const url = route.request().url();
      if (/googletagmanager\.com|google-analytics\.com|googleadservices\.com|gstatic\.com|doubleclick\.net|googlesyndication\.com|www\.google\.com/.test(url)) return route.abort();
      return route.continue();
    });
    const mobile = await mobileContext.newPage();
    await mobile.goto(`${origin}/`, { waitUntil: 'domcontentloaded' });
    await mobile.waitForFunction(() => typeof window.__bahSimulateWebsiteCall === 'function');
    await mobile.waitForFunction(() => document.body.innerText.includes('503-874-3705'));
    await simulate(mobile);
    await mobile.waitForFunction((next) => document.body.innerText.includes(next), formatted);
    await mobile.getByRole('button', { name: 'Open menu' }).click();
    await mobile.waitForFunction((nextTel) => {
      const link = document.querySelector('#mobile-nav a[href^="tel:"]');
      return link && link.getAttribute('href') === nextTel && (link.textContent || '').includes('503-555-0199');
    }, tel);
    const menu = await mobile.$eval('#mobile-nav a[href^="tel:"]', (node) => ({
      href: node.getAttribute('href'),
      text: node.textContent,
    }));
    report.menuOpenedAfterSwap = menu;

    const staticContext = await browser.newContext({ bypassCSP: true });
    await staticContext.route('**/*', (route) => {
      const url = route.request().url();
      if (/googletagmanager\.com|google-analytics\.com|googleadservices\.com|gstatic\.com|doubleclick\.net|googlesyndication\.com|www\.google\.com/.test(url)) return route.abort();
      return route.continue();
    });
    const missing = await staticContext.newPage();
    await missing.goto(`${origin}/404.html`, { waitUntil: 'domcontentloaded' });
    await missing.waitForFunction(() => typeof window.__bahSimulateWebsiteCall === 'function');
    await preventContactNavigation(missing);
    const staticBefore = await readSurface(missing);
    assert(staticBefore.hasGtag, '404 is missing the Google tag');
    assert(staticBefore.text.includes('503-874-3705'), '404 did not show the real number');
    await missing.locator('a[href^="tel:"]').first().click();
    assert(conversionCount(await readSurface(missing)) >= 1, '404 tap conversion did not fire');
    await simulate(missing);
    await missing.waitForFunction((next) => document.body.innerText.includes(next), formatted);
    const staticAfter = await readSurface(missing);
    assert(staticAfter.tel.every((href) => href === tel), '404 tel hrefs were not swapped', staticAfter.tel);
    assert(
      staticAfter.sms.every((href) => href.startsWith(`sms:${smsDigits}`) && href.includes('body=')),
      '404 sms hrefs were not swapped',
      staticAfter.sms,
    );
    assert(!staticAfter.text.includes('503-874-3705'), '404 still shows the real number');
    assertCallSnippet(staticAfter, '404');
    const footer = await missing.$eval('footer', (node) => getComputedStyle(node).backgroundColor);
    assert(footer === 'rgb(31, 61, 43)', '404 footer lost the dark green background', footer);
    report.static404 = { tel: staticAfter.tel, sms: staticAfter.sms, footer };

    const received = await staticContext.newPage();
    await received.goto(`${origin}/quote-received.html`, { waitUntil: 'domcontentloaded' });
    await received.waitForFunction(() => typeof window.__bahSimulateWebsiteCall === 'function');
    await simulate(received);
    await received.waitForFunction((next) => document.body.innerText.includes(next), formatted);
    const quote = await readSurface(received);
    assert(quote.hasGtag, 'quote-received is missing the Google tag');
    assert(quote.tel.every((href) => href === tel), 'quote-received tel hrefs were not swapped', quote.tel);
    assert(
      quote.sms.every((href) => href.startsWith(`sms:${smsDigits}`)),
      'quote-received sms hrefs were not swapped',
      quote.sms,
    );
    assert(!quote.text.includes('503-874-3705'), 'quote-received still shows the real number');
    assertCallSnippet(quote, 'quote-received');
    report.quoteReceived = { tel: quote.tel, sms: quote.sms };

    const town = await context.newPage();
    await town.goto(`${origin}/junk-removal-mulino`, { waitUntil: 'domcontentloaded' });
    await town.waitForFunction(() => typeof window.__bahSimulateWebsiteCall === 'function');
    await town.waitForFunction(() => document.body.innerText.includes('503-874-3705'));
    const townBefore = await readSurface(town);
    assert(townBefore.hasGtag, 'Mulino page is missing the Google tag');
    assertCallSnippet(townBefore, 'Mulino before swap');
    await simulate(town);
    await town.waitForFunction((next) => document.body.innerText.includes(next), formatted);
    const townAfter = await readSurface(town);
    assertSwapped(townAfter, 'Mulino town page');
    report.mulino = { tel: townAfter.tel.slice(0, 3), sms: townAfter.sms.slice(0, 2) };
  } finally {
    await browser.close();
  }
} catch (error) {
  console.error(viteLog);
  console.error(error);
  process.exitCode = 1;
} finally {
  stopVite();
}

if (!process.exitCode) {
  console.log(JSON.stringify(report, null, 2));
  console.log('website call swap verified');
}

process.exit(process.exitCode || 0);

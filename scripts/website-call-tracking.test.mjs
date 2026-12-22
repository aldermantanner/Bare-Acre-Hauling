import assert from 'node:assert/strict';
import { build } from 'esbuild';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const outfile = path.join(os.tmpdir(), `bah-website-call-tracking-${process.pid}.mjs`);
await build({
  absWorkingDir: path.resolve(path.dirname(new URL(import.meta.url).pathname), '..'),
  entryPoints: ['src/lib/websiteCallTracking.ts'],
  bundle: true,
  format: 'esm',
  platform: 'neutral',
  target: 'es2022',
  outfile,
  legalComments: 'none',
});

const tracking = await import(pathToFileURL(outfile).href);
const { googleAds } = await importGoogleAds();

const national = '5035550199';
const tel = '+15035550199';

assert.equal(tracking.forwardingNationalDigits('503-555-0199', '+15035550199'), national);
assert.equal(tracking.forwardingNationalDigits('503-555-0199', '15035550199'), national);
assert.equal(tracking.forwardingNationalDigits('503-555-0199', '5035550199'), national);
assert.equal(tracking.telValueFromCallback('+15035550199', national), tel);
assert.equal(tracking.telValueFromCallback('15035550199', national), tel);
assert.equal(tracking.telValueFromCallback('5035550199', national), tel);
assert.equal(tracking.telValueFromCallback('+1 503-555-0199', national), tel);

assert.equal(tracking.replaceBusinessNumberText('503-874-3705', national), '503-555-0199');
assert.equal(tracking.replaceBusinessNumberText('(503) 874-3705', national), '(503) 555-0199');
assert.equal(tracking.replaceBusinessNumberText('5038743705', national), '5035550199');
assert.equal(tracking.replaceBusinessNumberText('+15038743705', national), '+15035550199');
assert.equal(
  tracking.replaceBusinessNumberText('Call or text 503-874-3705 today.', national),
  'Call or text 503-555-0199 today.',
);
assert.equal(
  tracking.replaceBusinessNumberText('Molalla · 503-874-3705', national),
  'Molalla · 503-555-0199',
);
assert.equal(tracking.replaceBusinessNumberText('15038743705', national), '15038743705');
assert.equal(tracking.replaceBusinessNumberText('971-555-0100', national), '971-555-0100');
assert.equal(tracking.replaceBusinessNumberText('503-874-3705', '5038743705'), '503-874-3705');

assert.equal(tracking.replaceContactHref('tel:503-874-3705', national, tel), 'tel:+15035550199');
assert.equal(tracking.replaceContactHref('tel:5038743705', national, tel), 'tel:+15035550199');
assert.equal(tracking.replaceContactHref('tel:+15038743705', national, tel), 'tel:+15035550199');
assert.equal(tracking.replaceContactHref('tel:+1-503-874-3705', national, tel), 'tel:+15035550199');
assert.equal(tracking.replaceContactHref('tel:9715550100', national, tel), 'tel:9715550100');
assert.equal(
  tracking.replaceContactHref('sms:5038743705?body=Hi%20there', national, tel),
  'sms:5035550199?body=Hi%20there',
);
assert.equal(
  tracking.replaceContactHref('sms:5038743705&body=Hi%20there', national, tel),
  'sms:5035550199&body=Hi%20there',
);
assert.equal(tracking.replaceContactHref('sms:503-874-3705', national, tel), 'sms:5035550199');
assert.equal(tracking.replaceContactHref('https://example.com/5038743705', national, tel), 'https://example.com/5038743705');
assert.equal(tracking.replaceContactHref('mailto:bareacrehauling@outlook.com', national, tel), 'mailto:bareacrehauling@outlook.com');

assert.equal(googleAds.websiteCallSendTo(), 'AW-18481474642/Iii_CKy_w9IdENLY0-xE');
assert.equal(googleAds.websiteCallSendTo('PASTE_LABEL_HERE'), null);
assert.equal(googleAds.websiteCallSendTo('  '), null);
assert.equal(googleAds.websiteCallSendTo('AW-18481474642/PASTE_LABEL_HERE'), null);
assert.equal(googleAds.websiteCallSendTo('AbC123_xyz-'), 'AW-18481474642/AbC123_xyz-');
assert.equal(googleAds.websiteCallSendTo('AW-18481474642/AbC123_xyz-'), 'AW-18481474642/AbC123_xyz-');
assert.equal(googleAds.GOOGLE_CALL_CONVERSION_LABEL, 'Iii_CKy_w9IdENLY0-xE');
assert.notEqual(googleAds.GOOGLE_CALL_CONVERSION_LABEL, 'PASTE_LABEL_HERE');

const gtagCalls = [];
tracking.installWebsiteCallTracking({
  location: { hostname: 'bareacrehauling.com' },
  document: { readyState: 'complete', body: null, addEventListener() {} },
  history: { pushState() {}, replaceState() {} },
  addEventListener() {},
  gtag(...args) {
    gtagCalls.push(args);
  },
});
assert.equal(gtagCalls.length, 1);
assert.equal(gtagCalls[0][0], 'config');
assert.equal(gtagCalls[0][1], 'AW-18481474642/Iii_CKy_w9IdENLY0-xE');
assert.equal(gtagCalls[0][2].phone_conversion_number, '503-874-3705');
assert.equal(typeof gtagCalls[0][2].phone_conversion_callback, 'function');

fs.rmSync(outfile, { force: true });
console.log('website call tracking unit tests passed');

async function importGoogleAds() {
  const adsOut = path.join(os.tmpdir(), `bah-google-ads-${process.pid}.mjs`);
  await build({
    absWorkingDir: path.resolve(path.dirname(new URL(import.meta.url).pathname), '..'),
    entryPoints: ['src/lib/googleAds.ts'],
    bundle: true,
    format: 'esm',
    platform: 'neutral',
    target: 'es2022',
    outfile: adsOut,
    legalComments: 'none',
  });
  try {
    return { googleAds: await import(pathToFileURL(adsOut).href) };
  } finally {
    fs.rmSync(adsOut, { force: true });
  }
}

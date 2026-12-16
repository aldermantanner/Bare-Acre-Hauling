import { PHONE_DISPLAY } from './contact';
import { websiteCallSendTo } from './googleAds';

/**
 * Google's website-call callback runs once per full page load and only
 * rewrites the exact phone_conversion_number string. This site is a SPA, and
 * 503-874-3705 is also rendered as (503) 874-3705, 5038743705, and
 * +15038743705, including inside tel: and sms: hrefs. The callback stores the
 * forwarding number. This module rewrites every format, then does it again
 * when a client-side route or a late render puts the real number back.
 *
 * Script tags are left alone, so JSON-LD keeps the real business number.
 */

const BUSINESS_NATIONAL = nationalDigits(PHONE_DISPLAY);
const BUSINESS_AREA = BUSINESS_NATIONAL.slice(0, 3);
const BUSINESS_EXCHANGE = BUSINESS_NATIONAL.slice(3, 6);
const BUSINESS_LINE = BUSINESS_NATIONAL.slice(6);
function businessNumberPattern(): RegExp {
  return new RegExp(
    `(?:\\+1[\\s.\\-]*)?\\(?${BUSINESS_AREA}\\)?[\\s.\\-]*${BUSINESS_EXCHANGE}[\\s.\\-]*${BUSINESS_LINE}\\b`,
    'g',
  );
}

type StoredNumber = { national10: string; telValue: string };

let activeWindow: Window | null = null;
let stored: StoredNumber | null = null;
let gtagConfigured = false;
let historyWrapped = false;
let observer: MutationObserver | null = null;
let applying = false;
let pending = false;
let frame = 0;

function nationalDigits(value: string): string {
  const digits = value.replace(/\D/g, '');
  if (digits.length === 11 && digits.startsWith('1')) return digits.slice(1);
  return digits;
}

export function forwardingNationalDigits(formatted: string, mobile: string): string | null {
  for (const raw of [mobile, formatted]) {
    if (typeof raw !== 'string' || !raw.trim()) continue;
    const digits = nationalDigits(raw);
    if (digits.length === 10) return digits;
  }
  return null;
}

/** tel: href value. Google passes either +15035550199 or 15035550199. */
export function telValueFromCallback(mobile: string, national10: string): string {
  const compact = mobile.replace(/[^\d+]/g, '');
  if (/^\+\d{11,15}$/.test(compact)) return compact;
  const digits = compact.replace(/\D/g, '');
  if (digits.length === 11 && digits.startsWith('1')) return `+${digits}`;
  if (digits.length === 10) return `+1${digits}`;
  return `+1${national10}`;
}

function formatLikeOriginal(original: string, national10: string): string {
  const trimmed = original.trim();
  const area = national10.slice(0, 3);
  const exchange = national10.slice(3, 6);
  const line = national10.slice(6);
  if (trimmed.startsWith('+')) return `+1${national10}`;
  if (trimmed.includes('(')) return `(${area}) ${exchange}-${line}`;
  const digits = trimmed.replace(/\D/g, '');
  if (!/[\s.-]/.test(trimmed)) {
    return digits.length === 11 && digits.startsWith('1') ? `1${national10}` : national10;
  }
  const sep = trimmed.includes('.') ? '.' : trimmed.includes('-') ? '-' : ' ';
  const national = `${area}${sep}${exchange}${sep}${line}`;
  if (digits.length === 11 && digits.startsWith('1')) {
    const leadSep = /\D/.test(trimmed[1] ?? '') ? trimmed[1] : sep;
    return `1${leadSep}${national}`;
  }
  return national;
}

function previousCharIsDigit(text: string, offset: number): boolean {
  return offset > 0 && /\d/.test(text[offset - 1] ?? '');
}

export function replaceBusinessNumberText(text: string, national10: string): string {
  if (!text || !/^\d{10}$/.test(national10) || national10 === BUSINESS_NATIONAL) return text;
  return text.replace(businessNumberPattern(), (match, offset) => {
    if (previousCharIsDigit(text, offset)) return match;
    return formatLikeOriginal(match, national10);
  });
}

function textHasBusinessNumber(text: string): boolean {
  const match = businessNumberPattern().exec(text);
  return Boolean(match) && !previousCharIsDigit(text, match?.index ?? 0);
}

/** Keeps the sms body. Only the number portion of tel: and sms: hrefs changes. */
export function replaceContactHref(href: string, national10: string, telValue: string): string {
  if (!/^\d{10}$/.test(national10) || national10 === BUSINESS_NATIONAL || !telValue) return href;
  const schemeMatch = /^([a-z][a-z0-9+.-]*):/i.exec(href);
  if (!schemeMatch) return href;
  const scheme = schemeMatch[1].toLowerCase();
  if (scheme !== 'tel' && scheme !== 'sms') return href;
  const rest = href.slice(schemeMatch[0].length);
  if (scheme === 'tel') return textHasBusinessNumber(rest) ? `tel:${telValue}` : href;
  const splitAt = rest.search(/[?&]/);
  const numberPart = splitAt === -1 ? rest : rest.slice(0, splitAt);
  if (!textHasBusinessNumber(numberPart)) return href;
  const suffix = splitAt === -1 ? '' : rest.slice(splitAt);
  return `sms:${national10}${suffix}`;
}

function isSkipped(node: Node): boolean {
  const el = node.nodeType === Node.ELEMENT_NODE ? (node as Element) : node.parentElement;
  return Boolean(el?.closest('script, style, noscript, textarea, input, select, option'));
}

export function applyForwardingNumber(root: ParentNode, national10: string, telValue: string): void {
  if (!/^\d{10}$/.test(national10) || national10 === BUSINESS_NATIONAL) return;
  const doc = root.ownerDocument ?? (root instanceof Document ? root : document);
  const walker = doc.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const textNodes: Text[] = [];
  let current = walker.nextNode();
  while (current) {
    textNodes.push(current as Text);
    current = walker.nextNode();
  }
  for (const node of textNodes) {
    if (isSkipped(node)) continue;
    const next = replaceBusinessNumberText(node.nodeValue ?? '', national10);
    if (next !== node.nodeValue) node.nodeValue = next;
  }

  const elements = root.querySelectorAll<Element>('[href], [alt], [aria-label], [title]');
  elements.forEach((el) => {
    if (isSkipped(el)) return;
    const href = el.getAttribute('href');
    if (href) {
      const nextHref = replaceContactHref(href, national10, telValue);
      if (nextHref !== href) el.setAttribute('href', nextHref);
    }
    for (const attr of ['alt', 'aria-label', 'title'] as const) {
      const value = el.getAttribute(attr);
      if (!value) continue;
      const next = replaceBusinessNumberText(value, national10);
      if (next !== value) el.setAttribute(attr, next);
    }
  });
}

function scheduleApply(): void {
  const target = activeWindow;
  if (!stored || !target) return;
  target.cancelAnimationFrame(frame);
  frame = target.requestAnimationFrame(() => {
    frame = 0;
    applyNow();
  });
}

function applyNow(): void {
  const target = activeWindow;
  if (!stored || !target?.document.body) return;
  applying = true;
  pending = false;
  try {
    applyForwardingNumber(target.document.body, stored.national10, stored.telValue);
  } finally {
    applying = false;
  }
  if (pending) scheduleApply();
}

function nodeHasBusinessNumber(node: Node): boolean {
  if (node.nodeType === Node.TEXT_NODE) return (node.nodeValue ?? '').includes('3705');
  if (node.nodeType !== Node.ELEMENT_NODE) return false;
  const el = node as Element;
  if ((el.textContent ?? '').includes('3705')) return true;
  const selector = 'a[href*="3705"], [alt*="3705"], [aria-label*="3705"], [title*="3705"]';
  if (el.matches(selector)) return true;
  return Boolean(el.querySelector(selector));
}

function mightContainBusinessNumber(mutations: MutationRecord[]): boolean {
  for (const mutation of mutations) {
    if (mutation.type === 'characterData') {
      if ((mutation.target.nodeValue ?? '').includes('3705')) return true;
      continue;
    }
    if (mutation.type === 'attributes') {
      const el = mutation.target;
      if (!(el instanceof Element)) continue;
      const value = el.getAttribute(mutation.attributeName ?? '') ?? '';
      if (value.includes('3705')) return true;
      continue;
    }
    for (const node of mutation.addedNodes) {
      if (nodeHasBusinessNumber(node)) return true;
    }
  }
  return false;
}

function ensureObserver(target: Window): void {
  if (observer || !target.document.body) return;
  const next = new MutationObserver((mutations: MutationRecord[]) => {
    if (!stored) return;
    if (applying) {
      pending = true;
      return;
    }
    if (!mightContainBusinessNumber(mutations)) return;
    scheduleApply();
  });
  next.observe(target.document.body, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: ['href', 'alt', 'aria-label', 'title'],
  });
  observer = next;
}

function watchHistory(target: Window): void {
  if (historyWrapped) return;
  historyWrapped = true;
  const { history } = target;
  const pushState = history.pushState.bind(history);
  const replaceState = history.replaceState.bind(history);
  history.pushState = (...args) => {
    pushState(...args);
    scheduleApply();
  };
  history.replaceState = (...args) => {
    replaceState(...args);
    scheduleApply();
  };
  target.addEventListener('popstate', () => scheduleApply());
  target.addEventListener('pageshow', () => scheduleApply());
}

function rememberForwardingNumber(formatted: string, mobile: string): void {
  const national10 = forwardingNationalDigits(formatted, mobile);
  if (!national10 || national10 === BUSINESS_NATIONAL) return;
  const target = activeWindow;
  stored = { national10, telValue: telValueFromCallback(mobile, national10) };
  if (!target) return;
  watchHistory(target);
  ensureObserver(target);
  scheduleApply();
}

function isLocalHost(hostname: string): boolean {
  return hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '[::1]';
}

function exposeSimulator(target: Window): void {
  if (!isLocalHost(target.location.hostname)) return;
  target.__bahSimulateWebsiteCall = (formattedNumber, mobileNumber) => {
    activeWindow = target;
    rememberForwardingNumber(formattedNumber, mobileNumber);
  };
}

function configureGtag(target: Window, sendTo: string): void {
  if (gtagConfigured) return;
  const gtag = target.gtag;
  if (typeof gtag !== 'function') return;
  gtagConfigured = true;
  gtag('config', sendTo, {
    phone_conversion_number: PHONE_DISPLAY,
    phone_conversion_callback: (formatted: unknown, mobile: unknown) => {
      if (typeof formatted !== 'string' || typeof mobile !== 'string') return;
      rememberForwardingNumber(formatted, mobile);
    },
  });
}

/** Safe to call more than once. Does nothing until the conversion label is real. */
export function installWebsiteCallTracking(target: Window = window): void {
  activeWindow = target;
  exposeSimulator(target);
  const sendTo = websiteCallSendTo();
  if (!sendTo) return;

  const start = () => {
    watchHistory(target);
    ensureObserver(target);
    configureGtag(target, sendTo);
  };

  if (target.document.readyState === 'loading') {
    target.document.addEventListener('DOMContentLoaded', start, { once: true });
    return;
  }
  start();
}

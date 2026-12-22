import { SINGLE_ITEM_FROM } from './pricing';

export const PHONE_DISPLAY = '503-874-3705';
export const PHONE_TEL_HREF = 'tel:503-874-3705';

export const SMS_QUOTE_BODY = "Hi, I'd like a junk removal quote. Here's a photo:";
/** Digits only. The href uses ?body= (Android and the SMS URI). iOS is rewritten to &body= on click. */
const SMS_NUMBER = '5038743705';

/** Android, desktop, and RFC 5724. iOS Messages gets &body= from the click rewriter. */
export function smsHref(body: string, number = SMS_NUMBER): string {
  return `sms:${number}?body=${encodeURIComponent(body)}`;
}

/**
 * Pick the separator at the moment of use. iPhone and iPad want &body= with no question mark.
 * Anchors should stay on smsHref() so prerendered HTML does not hydrate to a different href.
 */
export function smsHrefForDevice(body: string, number = SMS_NUMBER): string {
  const digits = number.replace(/\D/g, '') || SMS_NUMBER;
  const encoded = encodeURIComponent(body);
  const applePhone =
    typeof navigator !== 'undefined' &&
    (/iPhone|iPad|iPod/.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));
  return applePhone ? `sms:${digits}&body=${encoded}` : `sms:${digits}?body=${encoded}`;
}

export const PHONE_SMS_HREF = smsHref(SMS_QUOTE_BODY);

export const ESTIMATE_DISCOUNT_NOTE =
  'Veterans, first responders, police, and first-time customers get 10% off.';

export const ESTIMATE_APPROVAL_NOTE = 'You approve the price before we load.';

export const ONSITE_QUOTE_NOTE = 'For bigger projects we can come out and give an onsite quote.';

/** Prefills the town, material, and load size. Heavy debris asks for a custom quote. */
export function photoQuoteSmsHref(town: string, loadPhrase: string, materialPhrase?: string): string {
  const material = materialPhrase ? ` of ${materialPhrase}` : '';
  const ask = materialPhrase === 'heavy debris' ? 'a custom quote' : 'a junk removal quote';
  const body = `Hi, I'd like ${ask} for ${loadPhrase}${material} in ${town}. Here's a photo:`;
  return smsHref(body);
}

export const JOBBER_REQUEST_URL =
  'https://clienthub.getjobber.com/hubs/935796ca-8da1-401b-a3dd-604659dcbf70/public/requests/2258657/new';

export const JOBBER_CLIENT_LOGIN_URL =
  'https://clienthub.getjobber.com/client_hubs/935796ca-8da1-401b-a3dd-604659dcbf70/login/new?source=share_login';

export const GOOGLE_REVIEW_URL = 'https://g.page/r/CSEQQJyBYM0QEBE/review';
/** Profile behind the review link already used in the footer. */
export const GOOGLE_PROFILE_URL = 'https://g.page/r/CSEQQJyBYM0QEBE';
export const FACEBOOK_URL = 'https://www.facebook.com/bareacrehauling';
export const TIKTOK_URL = 'https://www.tiktok.com/@bareacrehauling';
export const YOUTUBE_URL = 'https://www.youtube.com/@bareacrehauling-v6b';

export const MINIMUM_PRICE_NOTE = `Jobs start at $${SINGLE_ITEM_FROM}. You approve the price before we load.`;

export const DISCOUNT_NOTE =
  '10% off for veterans, first responders, police, and first-time customers.';

export const REPLY_TIME = 'We usually reply within a few hours during business hours.';

export const HEAVY_MATERIAL_NOTE =
  'Concrete, dirt, rock, brick, tile, sod, shingles and roofing, and heavy remodel debris get a custom quote by text. You approve the price before we load.';

export const DISTANCE_PRICE_NOTE =
  "Price depends on the load, what's in it, and where you are. Text a photo and your town for your exact price.";

export const BALLPARK_NOTE = 'Ballpark only. Text a photo for a real price.';

export const HOURS_LINE = '7:00 AM to 7:00 PM, every day';
/** Same hours on the ads pages. Kept so older imports still compile. */
export const AD_HOURS_LINE = HOURS_LINE;
/** Schema close time. 7:00 PM. */
export const AD_HOURS_CLOSES = '19:00';
export const AFTER_HOURS_NOTE = 'Urgent after-hours pickup available by phone at a higher rate.';
export const QUOTE_REQUESTS_ANYTIME = 'You can send a quote request online anytime.';

export const BUSINESS_DAYS = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
] as const;

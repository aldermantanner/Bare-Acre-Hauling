import { useEffect } from 'react';
import { handleContactLinkClick } from '../lib/googleAds';

/**
 * iOS Messages ignores ?body= and accepts &body=. Android accepts ?body=.
 * Rewrite in the capture phase so the href is right before navigation, without preventDefault.
 */
function useIosSmsBody() {
  useEffect(() => {
    const adapt = (event: MouseEvent) => {
      const apple =
        /iPhone|iPad|iPod/.test(navigator.userAgent) ||
        (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
      if (!apple) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest('a[href^="sms:"]');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href?.includes('?body=')) return;
      anchor.setAttribute('href', href.replace('?body=', '&body='));
    };
    document.addEventListener('click', adapt, true);
    return () => document.removeEventListener('click', adapt, true);
  }, []);
}

/**
 * Tap conversions for every tel: and sms: link, on every route.
 * Website call forwarding (the number swap) is /website-call-tracking.js.
 * Its label is GOOGLE_CALL_CONVERSION_LABEL in src/lib/googleAds.ts.
 */
export function GoogleAdsCallTracking() {
  useIosSmsBody();
  useEffect(() => {
    document.addEventListener('click', handleContactLinkClick);
    return () => document.removeEventListener('click', handleContactLinkClick);
  }, []);

  return null;
}

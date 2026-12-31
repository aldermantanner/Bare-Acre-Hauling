import { useEffect, useRef, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import { useLocation } from 'react-router-dom';
import { MessageSquare, Phone } from 'lucide-react';
import { PHONE_SMS_HREF, PHONE_TEL_HREF } from '../lib/contact';

/**
 * Lift the bar above iOS Safari's toolbar. bottom: 0 sits on the layout
 * viewport, which the toolbar covers while scrolling. The visual viewport
 * gap is that white browser chrome.
 */
function useAboveMobileChrome(navRef: RefObject<HTMLElement | null>, active: boolean) {
  useEffect(() => {
    const nav = navRef.current;
    const viewport = window.visualViewport;
    if (!active || !nav || !viewport) return;

    let frame = 0;
    const sync = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const covered = window.innerHeight - viewport.height - viewport.offsetTop;
        // Deploy previews inject a Netlify drawer at the bottom with the
        // maximum z-index. Sit the quote bar above that drawer so Text stays visible.
        const drawer = document.querySelector('iframe[title="Netlify Drawer"]')?.parentElement;
        const drawerHeight = drawer ? Math.round(drawer.getBoundingClientRect().height) : 0;
        nav.style.bottom = `${Math.max(0, Math.round(covered) + drawerHeight)}px`;
      });
    };

    sync();
    viewport.addEventListener('resize', sync);
    viewport.addEventListener('scroll', sync);
    const observer = new MutationObserver(sync);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => {
      cancelAnimationFrame(frame);
      viewport.removeEventListener('resize', sync);
      viewport.removeEventListener('scroll', sync);
      observer.disconnect();
      nav.style.bottom = '';
    };
  }, [navRef, active]);
}

/**
 * Sticky Text + Call bar under 768px. Hidden on desktop and in the admin portal.
 * Clicks are tracked by the document listener in GoogleAdsCallTracking
 * (AW-18481474642), the same handler as every other tel: and sms: link.
 * The spacer keeps the footer from sitting under the bar.
 */
export function MobileQuoteBar() {
  const { pathname } = useLocation();
  const navRef = useRef<HTMLElement>(null);
  const hidden = pathname.startsWith('/admin');
  useAboveMobileChrome(navRef, !hidden);
  if (hidden) return null;

  const bar = (
    <nav
      ref={navRef}
      className="fixed inset-x-0 bottom-0 z-[2147483646] isolate border-t border-forest/15 bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_rgba(0,0,0,0.08)] md:hidden"
      aria-label="Call or text Bare Acre Hauling"
    >
      <div className="grid grid-cols-2 gap-2 p-2">
        <a
          href={PHONE_SMS_HREF}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-ember px-3 py-3 text-base font-bold text-white"
          style={{ backgroundColor: '#B84312', color: '#ffffff' }}
        >
          <MessageSquare className="h-5 w-5 shrink-0" color="#ffffff" aria-hidden="true" />
          Text
        </a>
        <a
          href={PHONE_TEL_HREF}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-forest px-3 py-3 text-base font-bold text-cream"
          style={{ backgroundColor: '#1F3D2B', color: '#F5F1E8' }}
        >
          <Phone className="h-5 w-5 shrink-0" color="#F5F1E8" aria-hidden="true" />
          Call
        </a>
      </div>
    </nav>
  );

  return (
    <>
      <div className="h-[calc(4.5rem+env(safe-area-inset-bottom))] md:hidden" aria-hidden="true" />
      {createPortal(bar, document.body)}
    </>
  );
}

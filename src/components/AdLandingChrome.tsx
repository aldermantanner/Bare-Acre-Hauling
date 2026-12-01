import { useEffect, type ReactNode } from 'react';
import { MessageSquare, Phone } from 'lucide-react';
import { Logo } from './Logo';
import { QuoteActions } from './QuoteActions';
import { LocalBusinessSchema } from './LocalBusinessSchema';
import { TESTIMONIALS } from '../data/testimonials';
import {
  AD_HOURS_CLOSES,
  AD_HOURS_LINE,
  DISCOUNT_NOTE,
  GOOGLE_REVIEW_URL,
  JOBBER_REQUEST_URL,
  PHONE_DISPLAY,
  PHONE_SMS_HREF,
  PHONE_TEL_HREF,
} from '../lib/contact';

function useAdLandingNoIndex() {
  useEffect(() => {
    // Prerender serves the homepage shell to later routes, so homepage JSON-LD
    // can sit in <head> until this page mounts. Drop it so this page does not inherit it.
    for (const id of ['faq-schema', 'service-schema', 'review-schema']) {
      document.getElementById(id)?.remove();
    }

    const existing = document.querySelector('meta[name="robots"]');
    const created = !existing;
    const meta = existing ?? document.createElement('meta');
    if (!existing) {
      meta.setAttribute('name', 'robots');
      document.head.appendChild(meta);
    }
    const previous = existing?.getAttribute('content');
    meta.setAttribute('content', 'noindex, nofollow');

    return () => {
      if (created) {
        meta.remove();
      } else if (previous == null) {
        meta.removeAttribute('content');
      } else {
        meta.setAttribute('content', previous);
      }
    };
  }, []);
}

function DiscountLine({ tone }: { tone: 'on-dark' | 'on-light' }) {
  return (
    <p
      className={`text-pretty text-center text-sm font-semibold leading-snug sm:text-base ${
        tone === 'on-dark' ? 'text-cream' : 'text-ink'
      }`}
    >
      {DISCOUNT_NOTE}
    </p>
  );
}

export function GoogleReviewsLink({ tone }: { tone: 'on-dark' | 'on-light' }) {
  return (
    <a
      href={GOOGLE_REVIEW_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-11 items-center justify-center text-center text-sm font-bold underline underline-offset-4 ${
        tone === 'on-dark' ? 'text-cream hover:text-white' : 'text-ink hover:text-ember-deep'
      }`}
    >
      See our Google reviews
    </a>
  );
}

function RequestFormLink({ tone }: { tone: 'on-dark' | 'on-light' }) {
  const tertiary =
    tone === 'on-dark' ? 'text-slate-200 hover:text-white' : 'text-slate-600 hover:text-slate-900';
  return (
    <a
      href={JOBBER_REQUEST_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-11 items-center justify-center text-center text-sm font-medium underline underline-offset-2 ${tertiary}`}
    >
      Or send a request form
    </a>
  );
}

/** One large Call / Text control. Call and Text stay separate tel: and sms: links. */
export function HeroCallText() {
  return (
    <div className="mx-auto w-full max-w-xl">
      <div
        className="flex w-full items-stretch overflow-hidden bg-ember text-white"
        role="group"
        aria-label="Call or text Bare Acre Hauling"
      >
        <a
          href={PHONE_TEL_HREF}
          className="inline-flex min-h-[5.25rem] flex-1 flex-col items-center justify-center gap-0.5 px-3 py-3 hover:bg-ember-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <span className="inline-flex items-center gap-2 text-xl font-extrabold leading-none sm:text-2xl">
            <Phone className="h-6 w-6 shrink-0 sm:h-7 sm:w-7" aria-hidden="true" />
            Call
          </span>
          <span className="text-xs font-bold sm:text-sm">{PHONE_DISPLAY}</span>
        </a>
        <span className="flex items-center text-3xl font-bold text-white/80" aria-hidden="true">
          /
        </span>
        <a
          href={PHONE_SMS_HREF}
          className="inline-flex min-h-[5.25rem] flex-1 flex-col items-center justify-center gap-0.5 px-3 py-3 hover:bg-ember-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <span className="inline-flex items-center gap-2 text-xl font-extrabold leading-none sm:text-2xl">
            <MessageSquare className="h-6 w-6 shrink-0 sm:h-7 sm:w-7" aria-hidden="true" />
            Text
          </span>
          <span className="text-xs font-bold sm:text-sm">a photo</span>
        </a>
      </div>
    </div>
  );
}

export function CustomerReviews({ heading, children }: { heading: string; children?: ReactNode }) {
  return (
    <section className="bg-cream px-4 py-12" aria-labelledby="review-heading">
      <div className="mx-auto max-w-3xl">
        <h2 id="review-heading" className="text-4xl text-forest sm:text-5xl">
          {heading}
        </h2>
        {TESTIMONIALS.length > 0 ? (
          <ul className="mt-6">
            {TESTIMONIALS.map((review) => (
              <li key={review.id}>
                <figure className="border-l-4 border-forest py-1 pl-5">
                  <blockquote className="text-2xl leading-snug text-ink">
                    “{review.review_text}”
                  </blockquote>
                  <figcaption className="mt-3 text-sm font-semibold text-[#5C564C]">
                    {review.customer_name}
                    {review.service_label ? ` · ${review.service_label}` : ''}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        ) : null}
        <div className="mt-3 text-center">
          <GoogleReviewsLink tone="on-light" />
        </div>
        {children ? <div className="mt-4">{children}</div> : null}
      </div>
    </section>
  );
}

export function AdLandingActions({
  tone,
  showDiscount = false,
  showReviews = false,
  showRequestForm = false,
  hero = false,
}: {
  tone: 'on-dark' | 'on-light';
  showDiscount?: boolean;
  showReviews?: boolean;
  showRequestForm?: boolean;
  /** Hero uses one large Call / Text control. Other spots keep the paired buttons. */
  hero?: boolean;
}) {
  if (hero) {
    return (
      <div className="flex w-full flex-col items-center gap-3">
        <HeroCallText />
        {showDiscount ? <DiscountLine tone={tone} /> : null}
        {showReviews ? <GoogleReviewsLink tone={tone} /> : null}
        {showRequestForm ? <RequestFormLink tone={tone} /> : null}
      </div>
    );
  }

  let afterPrimary: ReactNode;
  if (showDiscount || showReviews) {
    afterPrimary = (
      <div className="flex flex-col items-center gap-1">
        {showDiscount ? <DiscountLine tone={tone} /> : null}
        {showReviews ? <GoogleReviewsLink tone={tone} /> : null}
      </div>
    );
  }

  return (
    <QuoteActions
      tone={tone}
      align="center"
      equalActions
      appearance="premium"
      showRequestForm={showRequestForm}
      afterPrimary={afterPrimary}
    />
  );
}

function AdLandingHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-forest-mid bg-forest pt-[env(safe-area-inset-top)] text-cream">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2">
        <div className="flex min-w-0 items-center gap-2">
          <Logo className="h-8 w-8 flex-shrink-0 object-contain" alt="" />
          <span className="font-display truncate text-2xl uppercase leading-none">Bare Acre</span>
        </div>
        <div className="hidden items-center gap-2 lg:flex">
          <a
            href={PHONE_SMS_HREF}
            className="inline-flex min-h-11 min-w-[11.5rem] items-center justify-center gap-2 bg-ember px-4 text-sm font-bold text-white hover:bg-ember-deep"
          >
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
            Text a photo
          </a>
          <a
            href={PHONE_TEL_HREF}
            className="inline-flex min-h-11 min-w-[11.5rem] items-center justify-center gap-2 bg-cream px-4 text-sm font-bold text-ink hover:bg-white"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call {PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </header>
  );
}

function AdLandingFooter() {
  return (
    <footer className="bg-forest px-4 py-8 text-center text-sm text-[#E7E1D4]">
      <p className="font-semibold text-cream">Bare Acre Hauling</p>
      <p className="mt-1">Molalla, OR</p>
      <p className="mt-2">
        <a href={PHONE_TEL_HREF} className="text-lg font-bold text-cream">
          {PHONE_DISPLAY}
        </a>
      </p>
      <p className="mt-2">Hours: {AD_HOURS_LINE}</p>
      <p className="mt-4">
        <a href="/privacypolicy" className="underline underline-offset-2 hover:text-white">
          Privacy Policy
        </a>
        <span className="mx-2 text-slate-500">|</span>
        <a href="/termsandconditions" className="underline underline-offset-2 hover:text-white">
          Terms & Conditions
        </a>
      </p>
    </footer>
  );
}

export function AdLandingShell({ seo, children }: { seo: ReactNode; children: ReactNode }) {
  useAdLandingNoIndex();

  return (
    <div className="premium-shell min-h-screen bg-cream text-ink">
      <LocalBusinessSchema closes={AD_HOURS_CLOSES} />
      {seo}
      <AdLandingHeader />
      <main>{children}</main>
      <AdLandingFooter />
    </div>
  );
}

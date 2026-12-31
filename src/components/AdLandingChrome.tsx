import { useEffect, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, Phone, Youtube } from 'lucide-react';
import { GoogleRatingBadge } from './GoogleRatingBadge';
import { ReviewCard, ReviewQuotes } from './ReviewQuotes';
import { reviewsByIds } from '../data/testimonials';
import { GOOGLE_RATING } from '../lib/googleRating';
import { Logo } from './Logo';
import { QuoteActions } from './QuoteActions';
import { LocalBusinessSchema } from './LocalBusinessSchema';
import {
  AD_HOURS_CLOSES,
  AD_HOURS_LINE,
  DISCOUNT_NOTE,
  GOOGLE_PROFILE_URL,
  PHONE_DISPLAY,
  PHONE_SMS_HREF,
  PHONE_TEL_HREF,
  YOUTUBE_URL,
} from '../lib/contact';
import { HolidayFooterDecor, HolidayHeaderDecor, HolidaySnow } from './holiday/HolidayTheme';

function useAdLandingNoIndex(indexable = false) {
  useEffect(() => {
    // Prerender serves the homepage shell to later routes, so homepage JSON-LD
    // can sit in <head> until this page mounts. Drop it so this page does not inherit it.
    for (const id of ['faq-schema', 'service-schema', 'review-schema']) {
      document.getElementById(id)?.remove();
    }

    if (indexable) return;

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
  }, [indexable]);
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
      href={GOOGLE_PROFILE_URL}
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
    <Link
      to="/booking/"
      className={`inline-flex min-h-11 items-center justify-center text-center text-sm font-medium underline underline-offset-2 ${tertiary}`}
    >
      Prefer a form? Request a quote
    </Link>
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

/** Solid review block: one card, then Call/Text, then the rest. */
export function AdLandingReviewCta({ ids }: { ids: readonly string[] }) {
  const reviews = reviewsByIds(ids);
  const [first, ...rest] = reviews;
  return (
    <section className="bg-cream px-4 py-8 text-ink" aria-label="Google reviews">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-3xl text-forest sm:text-4xl">Google reviews</h2>
        <p className="mt-1 text-sm font-semibold text-[#3c3832]">
          {GOOGLE_RATING.rating} stars / {GOOGLE_RATING.count} Google reviews
        </p>
        {first ? (
          <ul className="mt-4">
            <ReviewCard review={first} excerpt />
          </ul>
        ) : null}
        <div className="mt-5">
          <AdLandingActions tone="on-light" hero showReviews showRequestForm />
        </div>
        {rest.length > 0 ? (
          <ul className="mt-5 grid gap-4">
            {rest.map((review) => (
              <ReviewCard key={review.id} review={review} excerpt />
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}

export function CustomerReviews({
  children,
  reviewIds,
}: {
  children?: ReactNode;
  reviewIds?: readonly string[];
}) {
  return (
    <section className="bg-cream px-4 py-8" aria-label="Google reviews">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-4">
        {reviewIds ? (
          <div className="w-full">
            <ReviewQuotes ids={reviewIds} heading="What customers said" compact />
          </div>
        ) : (
          <GoogleReviewsLink tone="on-light" />
        )}
        {children}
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
      <HolidayHeaderDecor />
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2">
        <div className="flex min-w-0 items-center gap-2">
          <Logo className="h-8 w-8 flex-shrink-0 object-contain" alt="" />
          <span className="font-display whitespace-nowrap text-xl uppercase leading-none sm:text-2xl">
            Bare Acre Hauling
          </span>
        </div>
        <div className="hidden items-center gap-2 lg:flex">
          <a
            href={PHONE_SMS_HREF}
            className="inline-flex min-h-11 items-center justify-center gap-2 bg-ember px-4 text-sm font-bold text-white hover:bg-ember-deep"
          >
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
            Text a photo for a price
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
    <footer className="relative bg-forest px-4 py-8 text-center text-sm text-[#E7E1D4]">
      <HolidayFooterDecor />
      <p className="font-semibold text-cream">Bare Acre Hauling</p>
      <p className="mt-1">Molalla, OR</p>
      <p className="mt-2">
        <a href={PHONE_TEL_HREF} className="text-lg font-bold text-cream">
          {PHONE_DISPLAY}
        </a>
      </p>
      <div className="mt-1 flex justify-center">
        <GoogleRatingBadge tone="on-dark" />
      </div>
      <p className="mt-2">Hours: {AD_HOURS_LINE}</p>
      <p className="mt-4 flex justify-center">
        <a
          href={YOUTUBE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 hover:text-white"
          aria-label="Visit our YouTube channel"
        >
          <Youtube className="h-5 w-5" aria-hidden="true" />
          YouTube
        </a>
      </p>
      <p className="mt-4">
        <a href="/privacypolicy/" className="underline underline-offset-2 hover:text-white">
          Privacy Policy
        </a>
        <span className="mx-2 text-slate-500">|</span>
        <a href="/termsandconditions/" className="underline underline-offset-2 hover:text-white">
          Terms & Conditions
        </a>
      </p>
    </footer>
  );
}

export function AdLandingShell({
  seo,
  children,
  indexable = false,
  includeMinimumPrice = true,
}: {
  seo: ReactNode;
  children: ReactNode;
  indexable?: boolean;
  /** Off on /ad-landing, which does not publish a price. */
  includeMinimumPrice?: boolean;
}) {
  useAdLandingNoIndex(indexable);

  return (
    <div className="premium-shell min-h-screen bg-cream text-ink">
      <HolidaySnow />
      <LocalBusinessSchema closes={AD_HOURS_CLOSES} includeMinimumPrice={includeMinimumPrice} />
      {seo}
      <AdLandingHeader />
      <main>{children}</main>
      <AdLandingFooter />
    </div>
  );
}

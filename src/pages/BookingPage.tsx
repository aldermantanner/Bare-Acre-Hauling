import { Link } from 'react-router-dom';
import { GoogleRatingBadge } from '../components/GoogleRatingBadge';
import { QuoteActions } from '../components/QuoteActions';
import { QuoteRequestForm } from '../components/QuoteRequestForm';
import { SEOHead } from '../components/SEOHead';
import { HoursNote } from '../components/HoursNote';
import { DISCOUNT_NOTE, MINIMUM_PRICE_NOTE, ONSITE_QUOTE_NOTE, REPLY_TIME } from '../lib/contact';
import { canonicalUrl } from '../lib/paths';
import { SINGLE_ITEM_FROM } from '../lib/pricing';

const STEPS = [
  'Text a photo, or send the form.',
  'Tanner texts back with a price. Bigger projects get an onsite quote.',
  'You approve the price before anything is loaded or torn down.',
];

export function BookingPage() {
  return (
    <>
      <SEOHead
        title="Get a Junk Removal Quote | Bare Acre Hauling"
        description={`Text a photo for a junk removal, cleanout, or light demolition quote in Molalla and nearby towns. Jobs start at $${SINGLE_ITEM_FROM} for junk loads. You approve the price before we load. Call 503-874-3705.`}
        keywords="junk removal quote Molalla, demolition quote Canby, hot tub removal quote, garage cleanout quote, Bare Acre Hauling"
        canonical={canonicalUrl('/booking')}
      />
      <div className="bg-forest px-4 py-14 text-cream sm:px-6 sm:py-20">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-sm font-semibold text-[#E7E1D4]">Veteran-owned · Molalla, OR</p>
          <h1 className="mt-2 text-5xl text-cream sm:text-6xl">Text a photo for a price</h1>
          <p className="mt-4 text-lg leading-relaxed text-[#E7E1D4]">
            A picture is the fastest way to get a price on junk, a cleanout, a hot tub, or a tear-down. {REPLY_TIME} You approve the price before we load or start any work.
          </p>
          <div className="mt-4 flex justify-center">
            <GoogleRatingBadge tone="on-dark" />
          </div>
          <div className="mt-4 flex justify-center">
            <HoursNote tone="on-dark" />
          </div>
          <p className="mt-4 text-lg font-semibold text-cream">{MINIMUM_PRICE_NOTE}</p>
          <p className="mt-2 text-sm font-semibold text-[#F3E2C4]">{DISCOUNT_NOTE}</p>
          <div className="mt-8 text-left">
            <QuoteActions tone="on-dark" align="center" appearance="premium" showRequestForm={false} />
          </div>
        </div>
      </div>

      <section className="bg-cream px-4 py-12 sm:px-6 lg:py-16" aria-labelledby="booking-form-heading">
        <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <h2 id="booking-form-heading" className="text-4xl text-forest sm:text-5xl">Or send the details here</h2>
            <p className="mt-4 text-lg leading-relaxed text-[#3c3832]">
              Texting a photo is still the best way. This form is here if you are at a computer. Tanner will text you back with a price to approve. Nothing is scheduled from this form.
            </p>
            <ol className="mt-6 border-t border-forest/15">
              {STEPS.map((step, index) => (
                <li key={step} className="grid grid-cols-[auto_1fr] gap-3 border-b border-forest/15 py-3">
                  <span className="font-display text-3xl text-ember">{index + 1}</span>
                  <p className="pt-1 text-[#3c3832]">{step}</p>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-sm text-[#3c3832]">{ONSITE_QUOTE_NOTE}</p>
            <p className="mt-4 text-sm text-[#3c3832]">
              Junk and cleanout loads use the <Link to="/pricing/" className="font-semibold text-ember-deep">trailer prices</Link>, from ${SINGLE_ITEM_FROM}. <Link to="/demolition/" className="font-semibold text-ember-deep">Light demolition</Link> and <Link to="/hot-tub-removal/" className="font-semibold text-ember-deep">hot tub</Link> tear-downs are priced from photos or an onsite quote.
            </p>
          </div>
          <QuoteRequestForm />
        </div>
      </section>
    </>
  );
}

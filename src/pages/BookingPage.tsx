import { SEOHead } from '../components/SEOHead';
import { QuoteActions } from '../components/QuoteActions';
import { HoursNote } from '../components/HoursNote';
import { BookingForm } from '../components/BookingForm';
import { MINIMUM_PRICE_NOTE, REPLY_TIME } from '../lib/contact';
import { SINGLE_ITEM_FROM } from '../lib/pricing';

export function BookingPage() {
  return (
    <>
      <SEOHead
        title="Get a Junk Removal Quote | Bare Acre Hauling"
        description={`Text a photo for a junk removal quote in Molalla and Clackamas County. Jobs start at $${SINGLE_ITEM_FROM}. You approve the price before we load. Call 503-874-3705.`}
        canonical="https://bareacrehauling.com/booking/"
      />
      <div className="bg-forest px-4 py-14 text-cream sm:py-20">
        <div className="mx-auto max-w-xl text-center">
          <h1 className="text-4xl text-cream sm:text-5xl">Text a photo for a quote</h1>
          <p className="mt-4 text-lg leading-relaxed text-[#E7E1D4]">
            Send a picture of what you need hauled. {REPLY_TIME} You approve the price before we load.
          </p>
          <div className="mt-4 flex justify-center">
            <HoursNote tone="on-dark" />
          </div>
          <p className="mt-4 text-lg font-semibold text-cream">{MINIMUM_PRICE_NOTE}</p>
          <div className="mt-8">
            <QuoteActions tone="on-dark" align="center" appearance="premium" />
          </div>
        </div>
      </div>
      <section className="bg-cream px-4 py-12 sm:px-6 lg:py-16" aria-labelledby="booking-form-heading">
        <div className="mx-auto max-w-5xl">
          <h2 id="booking-form-heading" className="text-center text-4xl text-forest sm:text-5xl">Send a load size</h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-lg text-[#3c3832]">
            Pick the tier that fits. You approve the price before we load.
          </p>
          <div className="mt-8">
            <BookingForm />
          </div>
        </div>
      </section>
    </>
  );
}

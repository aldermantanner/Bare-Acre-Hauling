import { SEOHead } from '../components/SEOHead';
import { QuoteActions } from '../components/QuoteActions';
import { HoursNote } from '../components/HoursNote';
import { MINIMUM_PRICE_NOTE, REPLY_TIME } from '../lib/contact';

export function BookingPage() {
  return (
    <>
      <SEOHead
        title="Get a Junk Removal Quote | Bare Acre Hauling"
        description="Text a photo for a junk removal quote in Molalla and Clackamas County. Jobs start at $155. You approve the price before we load. Call 503-874-3705."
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
    </>
  );
}

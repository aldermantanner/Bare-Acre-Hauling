import { Link } from 'react-router-dom';
import { GoogleRatingBadge } from '../components/GoogleRatingBadge';
import { ArrowLeft } from 'lucide-react';
import { JunkRemovalPricing } from '../components/JunkRemovalPricing';
import { SEOHead } from '../components/SEOHead';
import { ESTIMATE_APPROVAL_NOTE, ESTIMATE_DISCOUNT_NOTE } from '../lib/contact';
import { SINGLE_ITEM_FROM } from '../lib/pricing';

export function PricingPage() {
  return (
    <>
      <SEOHead
        title="Junk Removal Pricing | Bare Acre Hauling | Molalla, OR"
        description={`Junk removal pricing for Molalla, Clackamas County, and Marion County, OR. Single items from $${SINGLE_ITEM_FROM}. Text a photo for your exact price. You approve the price before we load.`}
        canonical="https://bareacrehauling.com/pricing/"
        keywords="junk removal pricing Molalla, junk removal cost Oregon, haul away pricing Clackamas County, estate cleanout cost, debris removal estimate"
      />

      <div>
        <div className="bg-forest px-4 py-12 text-cream sm:px-6">
          <div className="mx-auto max-w-3xl">
            <Link to="/" className="inline-flex min-h-11 items-center gap-2 text-cream hover:text-white">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
            <h1 className="mt-6 text-5xl text-cream sm:text-6xl">Junk Removal Pricing</h1>
            <p className="mt-4 text-lg text-[#E7E1D4]">Single items from ${SINGLE_ITEM_FROM}. Household junk and yard debris use the posted load prices. Heavy debris gets a custom quote by text. Pricing is confirmed by text and photo.</p>
            <p className="mt-3 text-sm font-semibold text-cream">{ESTIMATE_APPROVAL_NOTE}</p>
            <p className="mt-3 max-w-xl text-base text-[#E7E1D4]">
              These prices are for junk loads. Carpet, shed, deck, fence, and hot tub tear-downs are priced from photos or an onsite quote.{' '}
              <Link to="/demolition/" className="font-semibold text-cream underline underline-offset-4">Light demolition</Link>
              {' · '}
              <Link to="/carpet-removal/" className="font-semibold text-cream underline underline-offset-4">Carpet removal</Link>
            </p>
            <GoogleRatingBadge tone="on-dark" className="mt-3" />
            <p className="mt-3 max-w-xl text-base font-semibold text-[#F3E2C4]">{ESTIMATE_DISCOUNT_NOTE}</p>
          </div>
        </div>
        <JunkRemovalPricing />
      </div>
    </>
  );
}

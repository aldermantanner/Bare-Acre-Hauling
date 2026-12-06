import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { JunkRemovalPricing } from '../components/JunkRemovalPricing';
import { SEOHead } from '../components/SEOHead';
import { ESTIMATE_APPROVAL_NOTE, ESTIMATE_DISCOUNT_NOTE, PHONE_DISPLAY, PHONE_TEL_HREF } from '../lib/contact';
import { SINGLE_ITEM_FROM } from '../lib/pricing';

export function JunkRemovalPricingPage() {
  return (
    <>
      <SEOHead
        title="Junk Removal Pricing | Bare Acre Hauling | Molalla, OR"
        description={`Junk removal pricing for Molalla and Clackamas County, OR. Single items from $${SINGLE_ITEM_FROM}. Text a photo for your exact price. You approve the price before we load.`}
        canonical="https://bareacrehauling.com/pricing"
        keywords="junk removal pricing Molalla, junk removal cost Oregon, haul away pricing Clackamas County, estate cleanout cost, debris removal estimate"
      />

      <div className="min-h-screen bg-gray-50">
        <div className="bg-gradient-to-br from-slate-700 via-slate-600 to-slate-800 py-8 px-4">
          <div className="max-w-7xl mx-auto">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-white hover:text-gray-200 transition-colors mb-6"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
            <h1 className="text-4xl font-bold text-white mb-2">Junk Removal Pricing</h1>
            <p className="text-gray-200 text-lg mb-3">
              Single items from ${SINGLE_ITEM_FROM}. Text a photo for your exact price.
            </p>
            <p className="mb-3 text-sm font-semibold text-white">{ESTIMATE_APPROVAL_NOTE}</p>
            <div className="bg-red-600 text-white px-4 py-2 rounded-lg inline-flex items-center gap-2 font-semibold text-sm shadow-lg">
              <span>{ESTIMATE_DISCOUNT_NOTE}</span>
            </div>
            <a
              href={PHONE_TEL_HREF}
              className="mt-4 inline-flex min-h-12 items-center font-semibold text-white underline underline-offset-4"
            >
              Call {PHONE_DISPLAY}
            </a>
          </div>
        </div>

        <JunkRemovalPricing />
      </div>
    </>
  );
}

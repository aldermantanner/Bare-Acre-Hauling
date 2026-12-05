import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { trackJobberRequestSubmitted } from '../lib/googleAds';
import { PHONE_DISPLAY, PHONE_SMS_HREF, PHONE_TEL_HREF } from '../lib/contact';

export function ThankYouPage() {
  useEffect(() => {
    trackJobberRequestSubmitted();
  }, []);

  return (
    <div className="bg-cream text-ink">
      <SEOHead
        title="Request received | Bare Acre Hauling"
        description="We received your request and will reach out shortly to confirm."
        keywords="Bare Acre Hauling"
        robots="noindex, nofollow"
        canonical="https://bareacrehauling.com/thank-you/"
      />
      <div className="bg-forest px-4 py-16 text-cream">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl text-cream sm:text-5xl">Request received</h1>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 py-16">
        <p className="text-lg leading-relaxed text-[#3c3832]">
          We'll reach out shortly to confirm. Questions?{' '}
          <a href={PHONE_TEL_HREF} className="font-medium text-ember-deep hover:text-forest">
            Call
          </a>{' '}
          or{' '}
          <a href={PHONE_SMS_HREF} className="font-medium text-ember-deep hover:text-forest">
            text
          </a>{' '}
          <a href={PHONE_TEL_HREF} className="font-medium text-ember-deep hover:text-forest">
            {PHONE_DISPLAY}
          </a>
          .
        </p>
        <Link
          to="/"
          className="mt-10 inline-flex items-center gap-2 font-semibold text-forest hover:text-ember-deep"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </div>
    </div>
  );
}

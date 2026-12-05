import { CheckCircle } from 'lucide-react';
import { SEOHead } from './SEOHead';

export function PaymentSuccess() {
  return (
    <div className="bg-cream px-4 py-16 text-ink sm:py-24">
      <SEOHead
        title="Booking confirmed | Bare Acre Hauling"
        description="Your booking request is in. We'll reach out to confirm the details."
        robots="noindex, follow"
        canonical="https://bareacrehauling.com/success/"
      />
      <div className="mx-auto max-w-xl border border-forest/20 bg-cream-deep px-6 py-10 text-center">
        <CheckCircle className="mx-auto h-14 w-14 text-forest" aria-hidden="true" />
        <h1 className="mt-4 text-4xl text-forest">Booking confirmed</h1>
        <p className="mt-4 text-lg text-[#3c3832]">
          You're all set. We'll reach out to confirm the details.
        </p>
        <a
          href="/"
          className="mt-8 inline-flex min-h-12 items-center justify-center bg-ember px-6 py-3 font-bold text-white hover:bg-ember-deep"
        >
          Return to Home
        </a>
      </div>
    </div>
  );
}

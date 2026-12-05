import { Link } from 'react-router-dom';
import { SEOHead } from '../components/SEOHead';
import { PHONE_DISPLAY, PHONE_TEL_HREF } from '../lib/contact';

export function NotFoundPage() {
  return (
    <div className="bg-cream px-4 py-16 text-ink sm:py-24">
      <SEOHead
        title="Page not found | Bare Acre Hauling"
        description="That page is not on the Bare Acre Hauling site. Call or text 503-874-3705 for junk removal in Molalla, OR."
        robots="noindex, follow"
        canonical="https://bareacrehauling.com/404/"
      />
      <div className="mx-auto max-w-xl text-center">
        <h1 className="text-4xl text-forest sm:text-5xl">Page not found</h1>
        <p className="mt-4 text-lg text-[#3c3832]">
          That address is not a page on this site. Head home, or call us in Molalla.
        </p>
        <p className="mt-6">
          <a href={PHONE_TEL_HREF} className="text-xl font-bold text-forest">
            {PHONE_DISPLAY}
          </a>
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex min-h-11 items-center bg-ember px-6 py-3 font-bold text-white hover:bg-ember-deep"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}

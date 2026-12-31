import { Link } from 'react-router-dom';
import { SEOHead } from '../components/SEOHead';
import { ReviewCard } from '../components/ReviewQuotes';
import { ReviewSchema } from '../components/ReviewSchema';
import { TESTIMONIALS } from '../data/testimonials';
import { GOOGLE_PROFILE_URL, GOOGLE_REVIEW_URL } from '../lib/contact';
import { GOOGLE_RATING } from '../lib/googleRating';
import { canonicalUrl } from '../lib/paths';

export function ReviewsPage() {
  return (
    <>
      <SEOHead
        title="Google Reviews | Bare Acre Hauling | Molalla, OR"
        description={`Bare Acre Hauling has ${GOOGLE_RATING.rating} stars from ${GOOGLE_RATING.count} Google reviews. Read what customers said about junk removal and light demolition in Molalla.`}
        canonical={canonicalUrl('/reviews')}
        keywords="Bare Acre Hauling reviews, junk removal Molalla reviews, Google reviews"
      />
      <ReviewSchema />
      <article className="bg-cream px-4 py-12 text-ink sm:px-6 sm:py-16">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm font-semibold text-[#5C564C]">Veteran-owned · Molalla, OR</p>
          <h1 className="mt-2 text-5xl text-forest sm:text-6xl">Google reviews</h1>
          <p className="mt-4 text-lg text-[#3c3832]">
            {GOOGLE_RATING.rating} stars / {GOOGLE_RATING.count} Google reviews. These quotes are copied word for word from Google.
          </p>
          <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
            <a
              href={GOOGLE_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center font-semibold text-ember-deep underline decoration-ember/40 underline-offset-4"
            >
              See our Google reviews
            </a>
            <a
              href={GOOGLE_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center font-semibold text-forest underline underline-offset-4"
            >
              Leave us a Google review
            </a>
          </p>
          <ul className="mt-8 grid gap-4">
            {TESTIMONIALS.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </ul>
          <p className="mt-8">
            <Link to="/about/" className="font-semibold text-ember-deep underline decoration-ember/40 underline-offset-4">
              About Tanner and Bare Acre Hauling
            </Link>
          </p>
        </div>
      </article>
    </>
  );
}

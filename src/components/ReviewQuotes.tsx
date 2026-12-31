import { Link } from 'react-router-dom';
import { REVIEW_EXCERPTS, reviewsByIds, type Testimonial } from '../data/testimonials';
import { GOOGLE_PROFILE_URL } from '../lib/contact';
import { GOOGLE_RATING } from '../lib/googleRating';

type ReviewQuotesProps = {
  ids: readonly string[];
  tone?: 'on-dark' | 'on-light';
  heading?: string;
  showAllLink?: boolean;
  compact?: boolean;
  /** Use the shortened verbatim excerpt when one exists. */
  excerpt?: boolean;
};

function Stars() {
  return (
    <span className="text-[#E0B15A]" aria-hidden="true">
      ★★★★★
    </span>
  );
}

export function ReviewQuotes({
  ids,
  tone = 'on-light',
  heading = 'Google reviews',
  showAllLink = true,
  compact = false,
  excerpt = false,
}: ReviewQuotesProps) {
  const reviews = reviewsByIds(ids);
  const dark = tone === 'on-dark';
  const headingClass = dark ? 'text-cream' : 'text-forest';
  const bodyClass = dark ? 'text-[#E7E1D4]' : 'text-[#3c3832]';
  const linkClass = dark
    ? 'text-cream underline decoration-cream/50 underline-offset-4 hover:text-white'
    : 'text-ember-deep underline decoration-ember/40 underline-offset-4 hover:text-forest';

  return (
    <section className={compact ? 'mt-5' : 'px-4 py-12 sm:px-6'} aria-label={heading}>
      <div className={compact ? '' : 'mx-auto max-w-6xl'}>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className={`text-3xl sm:text-4xl ${headingClass}`}>{heading}</h2>
            <p className={`mt-1 text-sm font-semibold ${bodyClass}`}>
              {GOOGLE_RATING.rating} stars / {GOOGLE_RATING.count} Google reviews
            </p>
          </div>
          {showAllLink ? (
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold">
              <Link to="/reviews/" className={linkClass}>
                Read all reviews
              </Link>
              <a href={GOOGLE_PROFILE_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
                See our Google reviews
              </a>
            </div>
          ) : null}
        </div>
        <ul className={`mt-5 grid gap-4 ${compact ? '' : 'md:grid-cols-2 lg:grid-cols-3'}`}>
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} tone={tone} excerpt={excerpt} />
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ReviewCard({
  review,
  tone = 'on-light',
  excerpt = false,
}: {
  review: Testimonial;
  tone?: 'on-dark' | 'on-light';
  excerpt?: boolean;
}) {
  const dark = tone === 'on-dark';
  const text = excerpt ? (REVIEW_EXCERPTS[review.id] ?? review.review_text) : review.review_text;
  return (
    <li className={`border px-4 py-4 ${dark ? 'border-cream/25 bg-forest' : 'border-forest/15 bg-[#EFEADF]'}`}>
      <p className="text-sm">
        <Stars />
        <span className="sr-only">{review.rating} out of 5 stars</span>
      </p>
      <blockquote className={`mt-2 text-base leading-relaxed ${dark ? 'text-cream' : 'text-ink'}`}>
        “{text}”
      </blockquote>
      <p className={`mt-3 text-sm font-semibold ${dark ? 'text-[#E7E1D4]' : 'text-[#3c3832]'}`}>{review.customer_name}</p>
    </li>
  );
}

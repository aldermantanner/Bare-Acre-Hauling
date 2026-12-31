import { useEffect } from 'react';
import { TESTIMONIALS } from '../data/testimonials';
import { GOOGLE_RATING } from '../lib/googleRating';

/** AggregateRating plus the published Google review quotes. */
export function ReviewSchema() {
  useEffect(() => {
    if (GOOGLE_RATING.rating == null || GOOGLE_RATING.count == null) return;

    const schema = {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      '@id': 'https://bareacrehauling.com',
      name: 'Bare Acre Hauling',
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: String(GOOGLE_RATING.rating),
        reviewCount: String(GOOGLE_RATING.count),
        bestRating: '5',
        worstRating: '1',
      },
      review: TESTIMONIALS.map((item) => ({
        '@type': 'Review',
        author: { '@type': 'Person', name: item.customer_name },
        reviewRating: {
          '@type': 'Rating',
          ratingValue: String(item.rating),
          bestRating: '5',
          worstRating: '1',
        },
        reviewBody: item.review_text,
      })),
    };

    const id = 'review-schema';
    document.getElementById(id)?.remove();
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = id;
    script.text = JSON.stringify(schema);
    document.head.appendChild(script);

    return () => {
      document.getElementById(id)?.remove();
    };
  }, []);

  return null;
}

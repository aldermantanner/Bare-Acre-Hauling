import { GOOGLE_REVIEW_URL } from './contact';

/**
 * Google Business Profile numbers for the rating badge.
 * The badge renders only when rating and count are both set.
 * Set either one to null to hide it. Do not add review quotes.
 * reviewUrl may stay filled while the badge is hidden.
 */
export const GOOGLE_RATING: {
  rating: number | null;
  count: number | null;
  reviewUrl: string;
} = {
  rating: 4.9,
  count: 16,
  reviewUrl: GOOGLE_REVIEW_URL,
};

export function isGoogleRatingVisible(
  config: { rating: number | null; count: number | null; reviewUrl: string } = GOOGLE_RATING,
): config is { rating: number; count: number; reviewUrl: string } {
  return (
    typeof config.rating === 'number' &&
    Number.isFinite(config.rating) &&
    config.rating > 0 &&
    typeof config.count === 'number' &&
    Number.isFinite(config.count) &&
    config.count > 0 &&
    config.reviewUrl.length > 0
  );
}

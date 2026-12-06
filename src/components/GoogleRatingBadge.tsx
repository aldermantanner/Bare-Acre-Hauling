import { GOOGLE_RATING, isGoogleRatingVisible } from '../lib/googleRating';

type GoogleRatingBadgeProps = {
  tone?: 'on-dark' | 'on-light';
  className?: string;
  /** Smaller hit area for a tight header row. */
  compact?: boolean;
};

function Stars({ rating, tone }: { rating: number; tone: 'on-dark' | 'on-light' }) {
  const width = `${Math.max(0, Math.min(100, (rating / 5) * 100))}%`;
  const empty = tone === 'on-dark' ? 'text-cream/35' : 'text-forest/25';
  return (
    <span className="relative inline-block text-[0.95rem] leading-none tracking-tight" aria-hidden="true">
      <span className={empty}>★★★★★</span>
      <span className="absolute inset-y-0 left-0 overflow-hidden text-[#E0B15A]" style={{ width }}>
        ★★★★★
      </span>
    </span>
  );
}

/** Compact Google rating. Renders nothing until rating and count are both set. */
export function GoogleRatingBadge({ tone = 'on-dark', className = '', compact = false }: GoogleRatingBadgeProps) {
  if (!isGoogleRatingVisible(GOOGLE_RATING)) return null;
  const { rating, count, reviewUrl } = GOOGLE_RATING;
  const quiet = tone === 'on-dark' ? 'text-[#E7E1D4] hover:text-white' : 'text-[#3c3832] hover:text-forest';

  return (
    <a
      href={reviewUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${rating} out of 5 stars from ${count} Google reviews`}
      className={`inline-flex items-center gap-1.5 ${compact ? 'min-h-6' : 'min-h-11'} ${quiet} ${className}`}
    >
      <Stars rating={rating} tone={tone} />
      <span className={`text-sm font-bold ${tone === 'on-dark' ? 'text-cream' : 'text-ink'}`}>{rating}</span>
      <span className="text-xs font-semibold">{count} Google reviews</span>
    </a>
  );
}

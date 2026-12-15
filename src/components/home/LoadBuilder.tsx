import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { MessageSquare } from 'lucide-react';
import {
  BALLPARK_NOTE,
  DISCOUNT_NOTE,
  ESTIMATE_APPROVAL_NOTE,
  ONSITE_QUOTE_NOTE,
  PHONE_SMS_HREF,
  photoQuoteSmsHref,
} from '../../lib/contact';
import { SINGLE_ITEM_FROM, TRAILER_CUBIC_YARDS, displayedYards, estimateForYards, formatPriceRange } from '../../lib/pricing';
import { ALL_LOAD_ITEMS, LOAD_CATEGORIES, MAX_PER_ITEM, MAX_PIECES, cubicYards, packLoad } from './loadItems';
import { TrailerStage } from './TrailerStage';

const TrailerCanvas = lazy(() => import('./TrailerCanvas').then((module) => ({ default: module.TrailerCanvas })));

export function LoadBuilder() {
  const [categoryId, setCategoryId] = useState(LOAD_CATEGORIES[0].id);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [show3d, setShow3d] = useState(false);
  const [canvasReady, setCanvasReady] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wide = window.matchMedia('(min-width: 1024px)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (!wide || reduce || connection?.saveData) return;
    const node = stageRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        setShow3d(true);
      },
      { rootMargin: '240px' },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const category = LOAD_CATEGORIES.find((item) => item.id === categoryId) ?? LOAD_CATEGORIES[0];
  const placements = useMemo(() => packLoad(counts), [counts]);
  const yards = useMemo(
    () => ALL_LOAD_ITEMS.reduce((sum, item) => sum + cubicYards(item) * (counts[item.id] ?? 0), 0),
    [counts],
  );
  const shownYards = displayedYards(yards);
  const estimate = estimateForYards(yards);
  const percent = shownYards <= 0 ? 0 : (shownYards / TRAILER_CUBIC_YARDS) * 100;
  const overTrailer = shownYards > TRAILER_CUBIC_YARDS;

  const phrase = ALL_LOAD_ITEMS.filter((item) => (counts[item.id] ?? 0) > 0)
    .map((item) => `${counts[item.id]} ${item.name.toLowerCase()}`)
    .join(', ');
  const smsHref = phrase ? photoQuoteSmsHref('Molalla', phrase) : PHONE_SMS_HREF;

  const estimateLabel = estimate ? formatPriceRange(estimate) : '';
  const summary = shownYards <= 0
    ? `Empty trailer. Jobs start at $${SINGLE_ITEM_FROM}.`
    : estimate
      ? `${shownYards.toFixed(1)} cubic yards, about ${Math.round(percent)} percent of a load. Price ${estimateLabel}.`
      : `${shownYards.toFixed(1)} cubic yards. ${ONSITE_QUOTE_NOTE}`;

  const setCount = (id: string, delta: number) => {
    setCounts((prev) => {
      const current = prev[id] ?? 0;
      const nextCount = Math.max(0, Math.min(MAX_PER_ITEM, current + delta));
      if (nextCount === current) return prev;
      const total = Object.entries(prev).reduce((sum, [key, value]) => sum + (key === id ? nextCount : value), 0);
      if (delta > 0 && total > MAX_PIECES) return prev;
      return { ...prev, [id]: nextCount };
    });
  };

  return (
    <section id="load-builder" className="bg-cream px-4 py-16 text-ink sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div>
          <p className="text-sm font-semibold text-ember-deep">Tanner’s 7×14 dump trailer</p>
          <h2 className="mt-2 max-w-xl text-5xl text-forest sm:text-6xl">Build a load</h2>
          <p className="mt-4 max-w-xl text-lg leading-snug text-[#3c3832]">
            Add what you’ve got. A full trailer with the 4 ft sides is {TRAILER_CUBIC_YARDS} cubic yards. The price uses the same tiers as the booking form.
          </p>
          <div ref={stageRef} className="relative mt-8" aria-hidden="true">
            {show3d && (
              <Suspense fallback={null}>
                <TrailerCanvas placements={placements} onReady={() => setCanvasReady(true)} />
              </Suspense>
            )}
            <div className={canvasReady ? 'invisible' : undefined}>
              <TrailerStage placements={placements} />
            </div>
          </div>
          <div className="mx-auto mt-6 max-w-xl">
            <div className="flex items-baseline justify-between gap-4 text-sm font-semibold">
              <span>{shownYards.toFixed(1)} cubic yards</span>
              <span>{shownYards <= 0 ? 'Empty' : overTrailer ? 'Over a full load' : `${Math.round(percent)}% of a full load`}</span>
            </div>
            <div
              className="mt-2 h-3 bg-cream-deep"
              role="meter"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.min(100, Math.round(percent))}
              aria-label="Trailer fill"
            >
              <div className="gauge-fill h-full bg-forest" style={{ width: `${Math.min(percent, 100)}%` }} />
            </div>
          </div>
        </div>

        <div>
          <div role="tablist" aria-label="What are we hauling" className="flex flex-wrap gap-x-5 gap-y-1 border-b border-forest/20">
            {LOAD_CATEGORIES.map((item) => {
              const selected = item.id === category.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className={`min-h-11 border-b-2 px-0.5 text-sm font-semibold ${selected ? 'border-ember text-forest' : 'border-transparent text-[#5C564C]'}`}
                  onClick={() => setCategoryId(item.id)}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <ul className="mt-4 divide-y divide-forest/15">
            {category.items.map((item) => {
              const count = counts[item.id] ?? 0;
              return (
                <li key={item.id} className="flex items-center justify-between gap-3 py-3">
                  <div>
                    <p className="font-semibold text-ink">{item.name}</p>
                    <p className="text-sm text-[#5C564C]">{cubicYards(item).toFixed(1)} yd each</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      className="inline-flex h-11 w-11 items-center justify-center border border-forest text-xl leading-none text-forest disabled:opacity-30"
                      aria-label={`Remove one ${item.name}`}
                      disabled={count === 0}
                      onClick={() => setCount(item.id, -1)}
                    >
                      −
                    </button>
                    <span className="w-6 text-center text-lg font-semibold tabular-nums" aria-live="polite">
                      {count}
                    </span>
                    <button
                      type="button"
                      className="inline-flex h-11 w-11 items-center justify-center border border-forest text-xl leading-none text-forest disabled:opacity-30"
                      aria-label={`Add one ${item.name}`}
                      disabled={count >= MAX_PER_ITEM}
                      onClick={() => setCount(item.id, 1)}
                    >
                      +
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>

          <p className="sr-only" aria-live="polite">{summary}</p>

          <div className="mt-6 border-t border-forest/20 pt-5">
            {overTrailer ? (
              <p className="text-xl font-semibold leading-snug text-forest">{ONSITE_QUOTE_NOTE}</p>
            ) : (
              <>
                <p className="text-sm font-semibold uppercase text-[#5C564C]">
                  {estimate ? estimate.detail : `Jobs start at $${SINGLE_ITEM_FROM}`}
                </p>
                <p className="font-display mt-1 text-5xl text-forest">{estimate ? estimateLabel : `$${SINGLE_ITEM_FROM}`}</p>
                {estimate && <p className="mt-1 text-sm text-[#5C564C]">{estimate.label}</p>}
                <p className="mt-3 text-sm leading-relaxed text-[#3c3832]">{BALLPARK_NOTE}</p>
              </>
            )}
            <p className="mt-1 text-sm font-semibold leading-relaxed text-ink">{ESTIMATE_APPROVAL_NOTE}</p>
            <p className="mt-1 text-sm font-semibold leading-relaxed text-ink">{DISCOUNT_NOTE}</p>
            <a
              href={smsHref}
              className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 bg-ember px-5 text-lg font-bold text-white hover:bg-ember-deep"
            >
              <MessageSquare className="h-5 w-5" aria-hidden="true" />
              Text a photo for a price
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

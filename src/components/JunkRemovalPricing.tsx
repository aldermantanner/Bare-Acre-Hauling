import { useId, useMemo, useState } from 'react';
import { Check, MessageSquare, Phone } from 'lucide-react';
import { Photo } from './Photo';
import { TESTIMONIALS } from '../data/testimonials';
import {
  ESTIMATE_APPROVAL_NOTE,
  ESTIMATE_DISCOUNT_NOTE,
  GOOGLE_REVIEW_URL,
  ONSITE_QUOTE_NOTE,
  PHONE_DISPLAY,
  PHONE_TEL_HREF,
  photoQuoteSmsHref,
} from '../lib/contact';

type LoadChoice = {
  id: string;
  label: string;
  /** Spoken in the text message, after "quote for". */
  phrase: string;
  detail: string;
};

const LOAD_CHOICES: LoadChoice[] = [
  { id: 'one', label: '1 item', phrase: '1 item', detail: 'A couch, mattress, or appliance' },
  { id: 'few', label: '2–3 items', phrase: '2–3 items', detail: 'A few pieces, not a trailer load' },
  { id: 'quarter', label: '1/4 trailer', phrase: 'a quarter trailer', detail: 'A small pile' },
  { id: 'half', label: '1/2 trailer', phrase: 'a half trailer', detail: 'About half the trailer' },
  { id: 'threeQuarter', label: '3/4 trailer', phrase: 'a three-quarter trailer', detail: 'Most of the trailer' },
  { id: 'full', label: 'Full trailer', phrase: 'a full trailer', detail: 'The 7×14 trailer with 4 ft sides' },
  { id: 'two', label: 'More than 1 trailer', phrase: 'more than one trailer', detail: 'A bigger project' },
];

/** Counties are where the community sits. Wilsonville and Lake Oswego are listed with Clackamas. */
const TOWN_GROUPS: { county: string; towns: string[] }[] = [
  {
    county: 'Clackamas County',
    towns: [
      'Barlow',
      'Beavercreek',
      'Boring',
      'Canby',
      'Clackamas',
      'Colton',
      'Damascus',
      'Estacada',
      'Gladstone',
      'Happy Valley',
      'Johnson City',
      'Lake Oswego',
      'Milwaukie',
      'Molalla',
      'Mulino',
      'Oregon City',
      'Redland',
      'Sandy',
      'Welches',
      'West Linn',
      'Wilsonville',
    ],
  },
  {
    county: 'Marion County',
    towns: [
      'Aumsville',
      'Aurora',
      'Donald',
      'Gervais',
      'Hubbard',
      'Jefferson',
      'Keizer',
      'Monitor',
      'Mt. Angel',
      'Salem',
      'Scotts Mills',
      'Silverton',
      'St. Paul',
      'Stayton',
      'Sublimity',
      'Turner',
      'Woodburn',
    ],
  },
  {
    county: 'Yamhill and Washington',
    towns: ['Newberg', 'Tigard', 'Tualatin'],
  },
];

const HAUL_ITEMS = [
  'Furniture and appliances',
  'Garage and house cleanouts',
  'Yard debris',
  'Hot tubs and mattresses',
];

export function JunkRemovalPricing({ compact = false }: { compact?: boolean }) {
  const townFieldId = useId();
  const townSearchId = useId();
  const headingId = useId();
  const [town, setTown] = useState('Molalla');
  const [townQuery, setTownQuery] = useState('');
  const [loadId, setLoadId] = useState(LOAD_CHOICES[0].id);

  const load = LOAD_CHOICES.find((item) => item.id === loadId) ?? LOAD_CHOICES[0];
  const smsHref = photoQuoteSmsHref(town, load.phrase);

  const townSearch = townQuery.trim().toLowerCase();
  const visibleTownGroups = useMemo(
    () =>
      TOWN_GROUPS.map((group) => ({
        county: group.county,
        towns: group.towns.filter((city) => !townSearch || city.toLowerCase().includes(townSearch)),
      })).filter((group) => group.towns.length > 0),
    [townSearch],
  );
  const searchHasMatch = visibleTownGroups.length > 0;
  const selectedStillListed = visibleTownGroups.some((group) => group.towns.includes(town));

  return (
    <div className={compact ? 'mx-auto max-w-xl' : 'mx-auto max-w-3xl px-4 py-8 sm:py-10'}>
      <div className={compact ? 'rounded-3xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6' : ''}>
        <h2 id={headingId} className="text-2xl font-bold text-slate-900 sm:text-3xl">
          See your estimate
        </h2>
        <p className="mt-2 text-lg font-bold text-slate-900">Single items from $150</p>
        <p className="mt-1 text-base text-slate-700">Text a photo for your exact price.</p>

        <div className="mt-5">
          {!compact && (
            <>
              <label htmlFor={townSearchId} className="block text-base font-bold text-slate-900">
                Where is the junk?
              </label>
              <input
                id={townSearchId}
                type="search"
                value={townQuery}
                onChange={(event) => setTownQuery(event.target.value)}
                placeholder="Search towns"
                autoComplete="off"
                className="mt-2 min-h-12 w-full rounded-2xl border-2 border-slate-200 bg-white px-4 font-semibold text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700"
              />
            </>
          )}
          <label htmlFor={townFieldId} className={compact ? 'block text-base font-bold text-slate-900' : 'sr-only'}>
            Where is the junk?
          </label>
          <select
            id={townFieldId}
            value={town}
            onChange={(event) => {
              setTown(event.target.value);
              setTownQuery('');
            }}
            className="mt-2 min-h-12 w-full rounded-2xl border-2 border-slate-200 bg-white px-4 font-semibold text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700"
          >
            {!selectedStillListed && <option value={town}>{town}</option>}
            {visibleTownGroups.map((group) => (
              <optgroup key={group.county} label={group.county}>
                {group.towns.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
          {!compact && townSearch && !searchHasMatch && (
            <p className="mt-2 text-sm text-slate-600">No town matches. Text a photo and say where you are.</p>
          )}
        </div>

        <fieldset className="mt-5">
          <legend className="text-base font-bold text-slate-900">How much are we hauling?</legend>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {LOAD_CHOICES.map((item) => {
              const active = loadId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setLoadId(item.id)}
                  className={`min-h-14 rounded-2xl border-2 px-3 py-2 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700 ${
                    active ? 'border-green-700 bg-green-50' : 'border-slate-200 bg-white'
                  }`}
                >
                  <span className="flex items-center justify-between gap-2">
                    <span className={`text-sm font-bold sm:text-base ${active ? 'text-green-800' : 'text-slate-900'}`}>
                      {item.label}
                    </span>
                    {active && <Check className="h-4 w-4 shrink-0 text-green-700" aria-hidden="true" />}
                  </span>
                  {!compact && <span className="mt-0.5 block text-xs text-slate-600">{item.detail}</span>}
                </button>
              );
            })}
          </div>
        </fieldset>

        <p className="sr-only" aria-live="polite">
          {`Text a photo for your exact price. ${load.label} in ${town}. ${ESTIMATE_APPROVAL_NOTE} ${ONSITE_QUOTE_NOTE}`}
        </p>

        <div className="mt-5 grid grid-cols-1 gap-3">
          <a
            href={smsHref}
            className="inline-flex min-h-16 items-center justify-center gap-2 rounded-2xl bg-green-800 px-4 py-4 text-center text-xl font-extrabold text-white shadow-md hover:bg-green-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700"
          >
            <MessageSquare className="h-6 w-6 shrink-0" aria-hidden="true" />
            Text a photo
          </a>
          <a
            href={PHONE_TEL_HREF}
            className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-slate-800 px-4 py-3 text-center text-lg font-bold text-white shadow-md hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-800"
          >
            <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
            Call {PHONE_DISPLAY}
          </a>
        </div>

        <p className="mt-4 text-sm font-semibold leading-relaxed text-slate-800">{ESTIMATE_DISCOUNT_NOTE}</p>
        <p className="mt-2 text-sm font-semibold leading-relaxed text-slate-800">{ESTIMATE_APPROVAL_NOTE}</p>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">{ONSITE_QUOTE_NOTE}</p>
      </div>

      {!compact && (
        <>
          <figure className="mt-8">
            <Photo
              webp="/work/yard-cleanup-before-600.webp"
              jpg="/work/yard-cleanup-before-600.jpg"
              webpSrcSet="/work/yard-cleanup-before-600.webp 600w, /work/yard-cleanup-before-1200.webp 1200w"
              jpgSrcSet="/work/yard-cleanup-before-600.jpg 600w, /work/yard-cleanup-before-1200.jpg 1200w"
              sizes="(min-width: 768px) 720px, 100vw"
              alt="Pile of yard debris and scrap wood in front of a white truck and dump trailer"
              width={1200}
              height={1600}
              pictureClassName="block overflow-hidden rounded-2xl"
              className="aspect-[4/3] w-full object-cover object-[center_62%]"
            />
            <figcaption className="mt-2 text-sm text-slate-600">Yard debris and scrap wood cleanup</figcaption>
          </figure>

          {TESTIMONIALS.map((review) => (
            <figure key={review.id} className="mt-4 rounded-2xl border border-slate-200 bg-white p-4">
              <blockquote className="text-sm leading-relaxed text-slate-800">“{review.review_text}”</blockquote>
              <figcaption className="mt-2 text-sm font-semibold text-slate-600">{review.customer_name}</figcaption>
              <a
                href={GOOGLE_REVIEW_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex min-h-11 items-center text-sm font-bold text-slate-800 underline underline-offset-4 hover:text-green-800"
              >
                See our Google reviews
              </a>
            </figure>
          ))}

          <div className="mt-8">
            <h3 className="text-lg font-bold text-slate-900">What we haul</h3>
            <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {HAUL_ITEMS.map((item) => (
                <li key={item} className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </div>
  );
}

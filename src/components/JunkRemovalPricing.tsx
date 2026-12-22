import { useId, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, MessageSquare, Phone } from 'lucide-react';
import { PRICING_TOWN_GROUPS } from '../data/serviceArea';
import { DUMP_TRAILER_UNLOADING } from '../data/jobPhotos';
import { Photo } from './Photo';
import {
  DISTANCE_PRICE_NOTE,
  ESTIMATE_APPROVAL_NOTE,
  ESTIMATE_DISCOUNT_NOTE,
  GOOGLE_REVIEW_URL,
  HEAVY_MATERIAL_NOTE,
  ONSITE_QUOTE_NOTE,
  PHONE_DISPLAY,
  PHONE_TEL_HREF,
  photoQuoteSmsHref,
} from '../lib/contact';
import { formatPriceRange, SINGLE_ITEM_FROM, TRAILER_CUBIC_YARDS, VOLUME_ORDER, VOLUME_PRICING } from '../lib/pricing';

type LoadChoice = {
  id: string;
  label: string;
  /** Spoken in the text message, after "quote for". */
  phrase: string;
  detail: string;
};

type MaterialChoice = {
  id: string;
  label: string;
  phrase: string;
  customQuote: boolean;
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

const MATERIAL_CHOICES: MaterialChoice[] = [
  { id: 'household', label: 'Household junk', phrase: 'household junk', customQuote: false },
  { id: 'yard', label: 'Yard debris', phrase: 'yard debris', customQuote: false },
  { id: 'heavy', label: 'Heavy debris — custom quote', phrase: 'heavy debris', customQuote: true },
];

const TOWN_GROUPS = PRICING_TOWN_GROUPS;

const HAUL_ITEMS = [
  'Furniture and appliances',
  'Garage and house cleanouts',
  'Yard debris',
  'Mattresses',
];

export function JunkRemovalPricing({ compact = false }: { compact?: boolean }) {
  const townFieldId = useId();
  const townSearchId = useId();
  const headingId = useId();
  const [town, setTown] = useState('Molalla');
  const [townQuery, setTownQuery] = useState('');
  const [loadId, setLoadId] = useState(LOAD_CHOICES[0].id);
  const [materialId, setMaterialId] = useState(MATERIAL_CHOICES[0].id);

  const load = LOAD_CHOICES.find((item) => item.id === loadId) ?? LOAD_CHOICES[0];
  const material = MATERIAL_CHOICES.find((item) => item.id === materialId) ?? MATERIAL_CHOICES[0];
  const smsHref = photoQuoteSmsHref(town, load.phrase, material.phrase);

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
    <div className={compact ? 'mx-auto max-w-xl' : 'mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16'}>
      <div>
        <h2 id={headingId} className="text-4xl text-forest sm:text-5xl">
          See pricing
        </h2>
        <p className="mt-3 text-2xl font-semibold text-ink">Single items from ${SINGLE_ITEM_FROM}</p>
        <p className="mt-1 text-base text-[#5C564C]">
          These posted prices are for household junk and yard debris. Pricing is confirmed by text and photo.
        </p>
        <table className="mt-6 w-full border-collapse text-left">
          <caption className="sr-only">Junk removal prices for household junk and yard debris</caption>
          <thead>
            <tr className="border-b-2 border-forest text-sm font-semibold text-forest">
              <th scope="col" className="py-3 pr-4 font-semibold">Load</th>
              <th scope="col" className="py-3 font-semibold">Price</th>
            </tr>
          </thead>
          <tbody>
            {VOLUME_ORDER.map((key) => {
              const row = VOLUME_PRICING[key];
              return (
                <tr key={key} className="border-b border-forest/15">
                  <th scope="row" className="py-3 pr-4 font-semibold">
                    {row.label}
                    <span className="mt-0.5 block text-sm font-normal text-[#5C564C]">{row.detail}</span>
                  </th>
                  <td className="py-3 align-top">{formatPriceRange(row)}</td>
                </tr>
              );
            })}
            <tr>
              <th scope="row" className="py-3 pr-4 font-semibold">
                Over {TRAILER_CUBIC_YARDS} yd
                <span className="mt-0.5 block text-sm font-normal text-[#5C564C]">More than a full trailer</span>
              </th>
              <td className="py-3 align-top">Onsite quote</td>
            </tr>
          </tbody>
        </table>

        <div className="mt-6 border border-forest/20 bg-[#EFEADF] px-4 py-4">
          <h3 className="text-2xl text-forest">Household junk and yard debris vs. heavy debris</h3>
          <p className="mt-2 text-base leading-relaxed text-[#3c3832]">
            Household junk and yard debris use the volume prices above. Heavy debris is different: concrete, dirt, rock, brick, tile, sod, shingles and roofing, and heavy remodel debris. Those loads get a custom quote by text, not the standard volume tiers.
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[#3c3832]">{HEAVY_MATERIAL_NOTE}</p>
          <p className="mt-2 text-sm leading-relaxed text-[#3c3832]">{DISTANCE_PRICE_NOTE}</p>
        </div>

        <div className="mt-5">
          {!compact && (
            <>
              <label htmlFor={townSearchId} className="block text-base font-bold text-ink">
                Where is the junk?
              </label>
              <input
                id={townSearchId}
                type="search"
                value={townQuery}
                onChange={(event) => setTownQuery(event.target.value)}
                placeholder="Search towns"
                autoComplete="off"
                className="mt-2 min-h-12 w-full border border-forest/30 bg-cream px-4 font-semibold text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember"
              />
            </>
          )}
          <label htmlFor={townFieldId} className={compact ? 'block text-base font-bold text-ink' : 'sr-only'}>
            Where is the junk?
          </label>
          <select
            id={townFieldId}
            value={town}
            onChange={(event) => {
              setTown(event.target.value);
              setTownQuery('');
            }}
            className="mt-2 min-h-12 w-full border border-forest/30 bg-cream px-4 font-semibold text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember"
          >
            {!selectedStillListed && <option value={town}>{town}</option>}
            {visibleTownGroups.map((group) => (
              <optgroup key={group.county} label={group.county}>
                {group.towns.map((city) => (
                  <option key={`${group.county}-${city}`} value={city}>
                    {city}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
          {!compact && townSearch && !searchHasMatch && (
            <p className="mt-2 text-sm text-[#5C564C]">No town matches. Text a photo and say where you are.</p>
          )}
        </div>

        <fieldset className="mt-5">
          <legend className="text-base font-bold text-ink">What is in the load?</legend>
          <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
            {MATERIAL_CHOICES.map((item) => {
              const active = materialId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setMaterialId(item.id)}
                  className={`min-h-14 border px-3 py-2 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember ${
                    active ? 'border-forest bg-forest' : 'border-forest/25 bg-transparent'
                  }`}
                >
                  <span className="flex items-center justify-between gap-2">
                    <span className={`text-sm font-bold sm:text-base ${active ? 'text-cream' : 'text-ink'}`}>
                      {item.label}
                    </span>
                    {active && <Check className="h-4 w-4 shrink-0 text-cream" aria-hidden="true" />}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="mt-5">
          <legend className="text-base font-bold text-ink">How much are we hauling?</legend>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {LOAD_CHOICES.map((item) => {
              const active = loadId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setLoadId(item.id)}
                  className={`min-h-14 border px-3 py-2 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember ${
                    active ? 'border-forest bg-forest' : 'border-forest/25 bg-transparent'
                  }`}
                >
                  <span className="flex items-center justify-between gap-2">
                    <span className={`text-sm font-bold sm:text-base ${active ? 'text-cream' : 'text-ink'}`}>
                      {item.label}
                    </span>
                    {active && <Check className="h-4 w-4 shrink-0 text-cream" aria-hidden="true" />}
                  </span>
                  {!compact && <span className={`mt-0.5 block text-xs ${active ? 'text-[#E7E1D4]' : 'text-[#5C564C]'}`}>{item.detail}</span>}
                </button>
              );
            })}
          </div>
        </fieldset>

        <p className="mt-4 text-sm leading-relaxed text-[#3c3832]">
          {material.customQuote
            ? 'Heavy debris is priced by custom quote. The text below asks for that quote. Tanner confirms the price from your photo and town.'
            : 'Pick a town, material, and load size to pre-fill the text. Tanner confirms the price from your photo. The posted table is a starting point, not a final quote.'}
        </p>

        <p className="sr-only" aria-live="polite">
          {`Text a photo for your exact price. ${load.label} of ${material.label} in ${town}. ${ESTIMATE_APPROVAL_NOTE} ${ONSITE_QUOTE_NOTE}`}
        </p>

        <div className="mt-5 grid grid-cols-1 gap-3">
          <a
            href={smsHref}
            className="inline-flex min-h-16 items-center justify-center gap-2 bg-ember px-4 py-4 text-center text-xl font-extrabold text-white hover:bg-ember-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember"
          >
            <MessageSquare className="h-6 w-6 shrink-0" aria-hidden="true" />
            Text a photo
          </a>
          <a
            href={PHONE_TEL_HREF}
            className="inline-flex min-h-14 items-center justify-center gap-2 bg-forest px-4 py-3 text-center text-lg font-bold text-cream hover:bg-forest-mid focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
          >
            <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
            Call {PHONE_DISPLAY}
          </a>
        </div>

        <p className="mt-4 text-sm font-semibold leading-relaxed text-ink">{ESTIMATE_DISCOUNT_NOTE}</p>
        <p className="mt-2 text-sm font-semibold leading-relaxed text-ink">{ESTIMATE_APPROVAL_NOTE}</p>
        <p className="mt-2 text-sm leading-relaxed text-[#3c3832]">{ONSITE_QUOTE_NOTE}</p>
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
              pictureClassName="block overflow-hidden"
              className="aspect-[4/3] w-full object-cover object-[center_62%]"
            />
            <figcaption className="mt-2 text-sm text-[#5C564C]">Yard debris and scrap wood cleanup</figcaption>
          </figure>

          <figure className="mt-8">
            <Photo
              {...DUMP_TRAILER_UNLOADING}
              width={800}
              height={600}
              sizes="(min-width: 768px) 28rem, 100vw"
              pictureClassName="mx-auto block w-full max-w-md"
              className="aspect-[4/3] w-full object-cover"
              objectPosition="center bottom"
            />
            <figcaption className="mt-2 text-sm text-[#5C564C]">
              Dump trailer tipped up while the bed is rinsed out.
            </figcaption>
          </figure>

          <p className="mt-6">
            <a
              href={GOOGLE_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center text-sm font-bold text-ink underline underline-offset-4 hover:text-ember-deep"
            >
              See our Google reviews
            </a>
          </p>

          <div className="mt-8">
            <h3 className="font-display text-3xl uppercase text-forest">What we haul</h3>
            <ul className="mt-3 border-t border-forest/15 sm:columns-2">
              {HAUL_ITEMS.map((item) => (
                <li key={item} className="border-b border-forest/15 py-3 text-sm font-semibold text-ink">
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-[#3c3832]">
              Furniture, appliances, and mattresses use these trailer prices.{' '}
              <Link to="/furniture-removal" className="font-semibold text-ember-deep">Furniture removal</Link>
              {' · '}
              <Link to="/appliance-removal" className="font-semibold text-ember-deep">Appliance removal</Link>
              {' · '}
              <Link to="/mattress-removal" className="font-semibold text-ember-deep">Mattress removal</Link>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#3c3832]">
              Light demolition is separate from these prices. Carpet, sheds, decks, fences, interior tear-outs, and hot tubs are priced from photos or an onsite quote.{' '}
              <Link to="/demolition" className="font-semibold text-ember-deep">Light demolition</Link>
              {' · '}
              <Link to="/carpet-removal" className="font-semibold text-ember-deep">Carpet removal</Link>
              {' · '}
              <Link to="/hot-tub-removal" className="font-semibold text-ember-deep">Hot tub removal</Link>
              {' · '}
              <Link to="/cleanouts" className="font-semibold text-ember-deep">Garage and estate cleanouts</Link>
            </p>
          </div>
        </>
      )}
    </div>
  );
}

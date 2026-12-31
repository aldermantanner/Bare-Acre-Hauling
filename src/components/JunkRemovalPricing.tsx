import { Link } from 'react-router-dom';
import { MessageSquare, Phone } from 'lucide-react';
import { Photo } from './Photo';
import {
  LOAD_1_2_GRILL,
  LOAD_3_4_SIDE_YARD,
  LOAD_5_7_LUMBER,
  LOAD_8_11_TRAILER,
  LOAD_FULL_TRAILER,
} from '../data/jobPhotos';
import {
  DISTANCE_PRICE_NOTE,
  ESTIMATE_APPROVAL_NOTE,
  ESTIMATE_DISCOUNT_NOTE,
  GOOGLE_PROFILE_URL,
  HEAVY_MATERIAL_NOTE,
  ONSITE_QUOTE_NOTE,
  PHONE_DISPLAY,
  PHONE_SMS_HREF,
  PHONE_TEL_HREF,
} from '../lib/contact';
import { formatPriceRange, SINGLE_ITEM_FROM, TRAILER_CUBIC_YARDS, VOLUME_ORDER, VOLUME_PRICING, type JunkVolume } from '../lib/pricing';

const LOAD_EXAMPLES: Record<JunkVolume, { photo: typeof LOAD_1_2_GRILL; caption: string; explain: string }> = {
  '1-2': {
    photo: LOAD_1_2_GRILL,
    caption: 'A grill and a few yard tools. About 1–2 yards.',
    explain: 'A single item, or a small handful of items that would fit in a pickup bed with room to spare.',
  },
  '3-4': {
    photo: LOAD_3_4_SIDE_YARD,
    caption: 'A wheelbarrow, sawhorses, boards, and a small grill. About 3–4 yards.',
    explain: 'A small pile along a wall or in a side yard. More than one or two items, still well short of a half trailer.',
  },
  '5-7': {
    photo: LOAD_5_7_LUMBER,
    caption: 'Split wood, rounds, and scrap boards. About 5–7 yards.',
    explain: 'About half a trailer. A shed cleanout pile, a stack of firewood and scrap, or a garage corner that filled up.',
  },
  '8-11': {
    photo: LOAD_8_11_TRAILER,
    caption: 'Trailer partly loaded with lumber and debris. About 8–11 yards.',
    explain: 'About three-quarters of the trailer. A larger garage, a yard cleanout, or mixed household junk and lumber.',
  },
  '12-full': {
    photo: LOAD_FULL_TRAILER,
    caption: 'Trailer filled with lumber, logs, and household debris. A full load.',
    explain: 'The 7×14 trailer with 4 ft sides, filled. More than that is an onsite quote.',
  },
};

const HAUL_ITEMS = [
  'Furniture and appliances',
  'Garage and house cleanouts',
  'Yard debris',
  'Mattresses',
];

export function JunkRemovalPricing({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? 'mx-auto max-w-xl' : 'mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16'}>
      <div>
        <h2 className="text-4xl text-forest sm:text-5xl">See pricing</h2>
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
      </div>

      {!compact && (
        <section className="mt-12" aria-labelledby="load-examples-heading">
          <h2 id="load-examples-heading" className="text-4xl text-forest">Past jobs by load size</h2>
          <p className="mt-3 text-base leading-relaxed text-[#3c3832]">
            These photos are real hauls. Use them to judge volume. The price for your job still comes from a photo of your pile. {ESTIMATE_APPROVAL_NOTE}
          </p>
          <div className="mt-8 space-y-10">
            {VOLUME_ORDER.map((key) => {
              const row = VOLUME_PRICING[key];
              const example = LOAD_EXAMPLES[key];
              return (
                <figure key={key} className="border-t border-forest/15 pt-6">
                  <Photo
                    {...example.photo}
                    sizes="(min-width: 768px) 42rem, 100vw"
                    pictureClassName="block overflow-hidden"
                    className="aspect-[4/3] w-full object-cover"
                    loading="lazy"
                    fetchPriority="low"
                  />
                  <figcaption className="mt-3">
                    <p className="text-lg font-semibold text-ink">
                      {row.label} · {formatPriceRange(row)}
                    </p>
                    <p className="mt-1 text-sm text-[#5C564C]">{example.caption}</p>
                    <p className="mt-2 text-base text-[#3c3832]">{example.explain}</p>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </section>
      )}

      <div className="mt-8 grid grid-cols-1 gap-3">
        <a
          href={PHONE_SMS_HREF}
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

      {!compact && (
        <>
          <p className="mt-6">
            <a
              href={GOOGLE_PROFILE_URL}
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
              <Link to="/furniture-removal/" className="font-semibold text-ember-deep">Furniture removal</Link>
              {' · '}
              <Link to="/appliance-removal/" className="font-semibold text-ember-deep">Appliance removal</Link>
              {' · '}
              <Link to="/mattress-removal/" className="font-semibold text-ember-deep">Mattress removal</Link>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#3c3832]">
              Light demolition is separate from these prices. Carpet, sheds, decks, fences, interior tear-outs, and hot tubs are priced from photos or an onsite quote.{' '}
              <Link to="/demolition/" className="font-semibold text-ember-deep">Light demolition</Link>
              {' · '}
              <Link to="/carpet-removal/" className="font-semibold text-ember-deep">Carpet removal</Link>
              {' · '}
              <Link to="/hot-tub-removal/" className="font-semibold text-ember-deep">Hot tub removal</Link>
              {' · '}
              <Link to="/cleanouts/" className="font-semibold text-ember-deep">Garage and estate cleanouts</Link>
            </p>
          </div>
        </>
      )}
    </div>
  );
}

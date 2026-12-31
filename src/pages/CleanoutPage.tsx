import { Link } from 'react-router-dom';
import { BeforeAfterSlider } from '../components/home/BeforeAfterSlider';
import { GoogleRatingBadge } from '../components/GoogleRatingBadge';
import { JsonLd } from '../components/JsonLd';
import { Photo } from '../components/Photo';
import { QuoteActions } from '../components/QuoteActions';
import { SEOHead } from '../components/SEOHead';
import { TownLinks } from '../components/TownLinks';
import {
  BARN_CLEANOUT_MOLALLA,
  BARN_CLEANOUT_WIDE_MOLALLA,
  CLEANOUT_BAGGED_AURORA,
  CLEANOUT_BAGS,
  CLEANOUT_TARPED_WILSONVILLE,
  CLEANOUT_TRAILER_WILSONVILLE,
  DRIVEWAY_AFTER,
  DRIVEWAY_BEFORE,
  SIDE_YARD_AFTER,
  SIDE_YARD_BEFORE,
  SIDE_YARD_CARRY_OUT,
  SIDE_YARD_LOADING,
  type JobPhoto,
} from '../data/jobPhotos';
import { areaServedPlaces } from '../data/serviceArea';
import { DISCOUNT_NOTE, ESTIMATE_APPROVAL_NOTE, ONSITE_QUOTE_NOTE } from '../lib/contact';
import { canonicalUrl } from '../lib/paths';
import { FULL_LOAD_PRICE, SINGLE_ITEM_FROM, TRAILER_CUBIC_YARDS } from '../lib/pricing';

const RECENT_CLEANOUTS: { photo: JobPhoto; caption: string }[] = [
  { photo: CLEANOUT_BAGS, caption: 'Bagged junk and household items along a house, before the cleanout.' },
  { photo: CLEANOUT_TARPED_WILSONVILLE, caption: 'Tarped junk pile in a Wilsonville side yard.' },
  { photo: CLEANOUT_TRAILER_WILSONVILLE, caption: 'That Wilsonville cleanout, loaded in the trailer.' },
  { photo: BARN_CLEANOUT_MOLALLA, caption: 'Barn cleanout in Molalla. The stalls are cleared.' },
  { photo: BARN_CLEANOUT_WIDE_MOLALLA, caption: 'Same Molalla barn. A pile of old wire is still in the foreground.' },
  { photo: CLEANOUT_BAGGED_AURORA, caption: 'Bagged junk beside a manufactured home in Aurora.' },
];

const KINDS = [
  { title: 'Garage cleanouts', text: 'Boxes, shelves, tools, and the pile that filled the stalls.' },
  { title: 'Estate cleanouts', text: 'A house that needs to be emptied. One trip or several, depending on the volume.' },
  { title: 'Move-outs', text: 'Furniture, appliances, and what got left when someone moved.' },
  { title: 'Basements and spare rooms', text: 'The rooms that became storage. Text a photo of each one if you can.' },
];

export function CleanoutPage() {
  return (
    <>
      <SEOHead
        title="Garage and Estate Cleanouts in Molalla, OR | Bare Acre Hauling"
        description={`Garage and estate cleanouts in Molalla and nearby towns. Jobs start at $${SINGLE_ITEM_FROM}. A whole house often needs an onsite quote. Text a photo.`}
        keywords="garage cleanout Molalla, estate cleanout Clackamas County, house cleanout Oregon City, move out cleanout Canby, Bare Acre Hauling"
        canonical={canonicalUrl('/cleanouts')}
      />
      <JsonLd
        id="cleanout-service-schema"
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Garage and estate cleanouts',
          serviceType: 'Cleanout',
          url: canonicalUrl('/cleanouts'),
          description: `Garage, estate, and move-out cleanouts. Jobs start at $${SINGLE_ITEM_FROM}. You approve the price before we load.`,
          areaServed: areaServedPlaces(),
          provider: { '@id': 'https://bareacrehauling.com' },
          offers: {
            '@type': 'AggregateOffer',
            lowPrice: String(SINGLE_ITEM_FROM),
            highPrice: String(FULL_LOAD_PRICE),
            priceCurrency: 'USD',
          },
        }}
      />

      <article>
        <header className="bg-forest px-4 py-14 text-cream sm:px-6 lg:py-20">
          <div className="mx-auto max-w-3xl">
            <p className="text-sm font-semibold text-[#E7E1D4]">Veteran-owned · Molalla, OR</p>
            <h1 className="mt-2 text-5xl text-cream sm:text-6xl">Garage and estate cleanouts</h1>
            <p className="mt-4 text-lg leading-relaxed text-[#E7E1D4]">
              Garages, basements, move-outs, and estate cleanouts. Jobs start at ${SINGLE_ITEM_FROM}. You approve the price before we load. A whole house is often more than one trailer, and that gets an onsite quote.
            </p>
            <GoogleRatingBadge tone="on-dark" className="mt-3" />
            <div className="mt-6">
              <QuoteActions tone="on-dark" appearance="premium" showRequestForm={false} />
            </div>
            <p className="mt-4">
              <Link to="/booking/" className="font-semibold text-cream underline underline-offset-4">
                Or send a request on this site
              </Link>
            </p>
          </div>
        </header>

        <section className="bg-cream px-4 py-14 sm:px-6 lg:py-20" aria-labelledby="cleanout-kinds-heading">
          <div className="mx-auto max-w-3xl">
            <h2 id="cleanout-kinds-heading" className="text-5xl text-forest">What a cleanout covers</h2>
            <ul className="mt-6 border-t border-forest/15">
              {KINDS.map((item) => (
                <li key={item.title} className="border-b border-forest/15 py-4">
                  <h3 className="font-display text-2xl uppercase text-forest">{item.title}</h3>
                  <p className="mt-1 text-[#3c3832]">{item.text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[#3c3832]">
              The trailer is 7 by 14 with 4 ft sides, about {TRAILER_CUBIC_YARDS} cubic yards. A full load is ${FULL_LOAD_PRICE}. Over that is an onsite quote. See the <Link to="/pricing/" className="font-semibold text-ember-deep">pricing tiers</Link>.
            </p>
            <p className="mt-3 text-sm font-semibold text-ink">{DISCOUNT_NOTE}</p>
            <p className="mt-2 text-sm text-[#3c3832]">{ESTIMATE_APPROVAL_NOTE} {ONSITE_QUOTE_NOTE}</p>
            <p className="mt-4 text-[#3c3832]">
              If the cleanout includes a shed, deck, cabinets, or a hot tub that has to be torn out, that is <Link to="/demolition/" className="font-semibold text-ember-deep">light demolition</Link>. Text photos. Those jobs are priced from the pictures or an onsite quote, not from the trailer tiers.
            </p>
          </div>
        </section>

        <section className="bg-[#EFEADF] px-4 py-14 sm:px-6 lg:py-20" aria-labelledby="cleanout-photos-heading">
          <div className="mx-auto max-w-6xl">
            <h2 id="cleanout-photos-heading" className="text-5xl text-forest">Recent cleanout photos</h2>
            <p className="mt-3 max-w-xl text-[#3c3832]">
              Real junk hauls and cleanouts.
            </p>
            <div className="mt-8 grid gap-10 lg:grid-cols-2">
              <BeforeAfterSlider
                caption="Driveway pile, before and after. Bags, a pop-up canopy, a mattress pad, and a scooter."
                aspectClassName="aspect-[3/4]"
                before={DRIVEWAY_BEFORE}
                after={DRIVEWAY_AFTER}
              />
              <BeforeAfterSlider
                caption="Same side-yard job, before and after. A box spring, headboard, grill, wheelbarrow, and boards. The angles differ a bit."
                aspectClassName="aspect-[3/4]"
                before={SIDE_YARD_BEFORE}
                after={SIDE_YARD_AFTER}
              />
            </div>
            <div className="mx-auto mt-10 grid max-w-3xl gap-8 sm:grid-cols-2">
              <figure>
                <Photo
                  {...SIDE_YARD_LOADING}
                  sizes="(min-width: 640px) 22rem, 100vw"
                  pictureClassName="block"
                  className="aspect-[3/4] w-full object-cover"
                />
                <figcaption className="mt-2 text-sm text-[#5C564C]">
                  Mid-job. The grill is by the gate, and the trailer is loaded in the driveway.
                </figcaption>
              </figure>
              <figure>
                <Photo
                  {...SIDE_YARD_CARRY_OUT}
                  sizes="(min-width: 640px) 22rem, 100vw"
                  pictureClassName="block"
                  className="aspect-[3/4] w-full object-cover"
                />
                <figcaption className="mt-2 text-sm text-[#5C564C]">
                  Same side yard. A mattress carried out through the gate to the trailer.
                </figcaption>
              </figure>
            </div>
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {RECENT_CLEANOUTS.map((item) => (
                <figure key={item.caption}>
                  <Photo
                    {...item.photo}
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                    pictureClassName="block"
                    className="aspect-[3/4] w-full object-cover"
                  />
                  <figcaption className="mt-2 text-sm text-[#5C564C]">{item.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-cream px-4 py-14 sm:px-6" aria-labelledby="cleanout-towns-heading">
          <div className="mx-auto max-w-6xl">
            <h2 id="cleanout-towns-heading" className="text-5xl text-forest">Towns</h2>
            <TownLinks />
          </div>
        </section>
      </article>
    </>
  );
}

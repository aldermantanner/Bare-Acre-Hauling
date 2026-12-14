import { Link } from 'react-router-dom';
import { GoogleRatingBadge } from '../components/GoogleRatingBadge';
import { JsonLd } from '../components/JsonLd';
import { Photo } from '../components/Photo';
import { QuoteActions } from '../components/QuoteActions';
import { SEOHead } from '../components/SEOHead';
import { TownLinks } from '../components/TownLinks';
import { areaServedPlaces } from '../data/serviceArea';
import { DISCOUNT_NOTE, HOURS_LINE, ONSITE_QUOTE_NOTE } from '../lib/contact';
import { canonicalUrl } from '../lib/paths';
import { FULL_LOAD_PRICE, SINGLE_ITEM_FROM } from '../lib/pricing';

const LOAD_PHOTO = {
  webp: '/crew-loading.webp',
  jpg: '/crew-loading.jpg',
  avif: '/crew-loading.avif',
  webpSrcSet: '/crew-loading-640.webp 640w, /crew-loading.webp 1280w',
  avifSrcSet: '/crew-loading-640.avif 640w, /crew-loading.avif 1280w',
  alt: 'Bare Acre Hauling crew loading a refrigerator onto the trailer, with an armchair and a mattress already on board',
  width: 1280,
  height: 853,
};

const ITEMS = [
  { title: 'Refrigerators', text: 'Fridges from the kitchen, the garage, or the side of the house.' },
  { title: 'Washers and dryers', text: 'Laundry pairs, or just one of the two.' },
  { title: 'Stoves', text: 'Ranges and ovens that are ready to leave.' },
  { title: 'Dishwashers', text: 'Dishwashers that are out and ready to leave.' },
  { title: 'Water heaters', text: 'Water heaters that are disconnected and ready to leave.' },
  { title: 'Freezers', text: 'Chest freezers and upright freezers. Empty them before we arrive.' },
];

const STEPS = [
  {
    title: 'Text a picture',
    text: 'Send photos of the appliance and say which town you are in. Texting a picture is the easiest way to get a price.',
  },
  {
    title: 'Get a price, or an onsite quote',
    text: 'Tanner texts a price when the photos are enough. Several appliances, or a tight carry, gets an onsite quote.',
  },
  {
    title: 'You approve before we load',
    text: 'Nothing goes on the trailer until you approve the price.',
  },
  {
    title: 'We load it and haul it',
    text: 'We load the appliance and haul it away for disposal, recycling, or donation where that is possible.',
  },
];

export function ApplianceRemovalPage() {
  return (
    <>
      <SEOHead
        title="Appliance Removal in Molalla, Oregon City, Canby, and Salem | Bare Acre Hauling"
        description="Appliance removal in Molalla, Oregon City, Canby, Salem, and Clackamas County. Fridges, washers, dryers, stoves, dishwashers, water heaters, and freezers. Text a photo for a price. You approve the price before we load."
        keywords="appliance removal Molalla, refrigerator removal Oregon City, washer removal Canby, stove removal Salem, appliance removal Clackamas County, Bare Acre Hauling"
        canonical={canonicalUrl('/appliance-removal')}
      />
      <JsonLd
        id="appliance-removal-service-schema"
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Appliance removal',
          serviceType: 'Appliance removal',
          url: canonicalUrl('/appliance-removal'),
          description:
            'Refrigerator, washer, dryer, stove, dishwasher, water heater, and freezer removal in Molalla, Oregon City, Canby, Salem, and Clackamas County. Hauled away for disposal, recycling, or donation where possible. You approve the price before we load.',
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
        <header className="bg-forest text-cream">
          <div className="mx-auto grid max-w-6xl lg:grid-cols-[1.05fr_0.95fr]">
            <div className="relative h-56 sm:h-80 lg:h-auto lg:min-h-[36rem]">
              <Photo
                {...LOAD_PHOTO}
                sizes="(min-width: 1024px) 48vw, 100vw"
                pictureClassName="absolute inset-0"
                className="h-full w-full object-cover"
                objectPosition="left center"
                loading="eager"
                fetchPriority="high"
              />
            </div>
            <div className="flex flex-col justify-center px-4 py-10 sm:px-8 lg:py-14">
              <p className="text-sm font-semibold text-[#E7E1D4]">Veteran-owned · Molalla, OR</p>
              <h1 className="mt-2 text-5xl text-cream sm:text-6xl">Appliance removal</h1>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#E7E1D4]">
                Fridges, washers, dryers, stoves, dishwashers, water heaters, and freezers. Text a picture for a price. That is the easiest way to get one. A pile of appliances gets an onsite quote.
              </p>
              <p className="mt-3 font-semibold text-cream">You approve the price before we load.</p>
              <p className="mt-3 text-[#E7E1D4]">Hours are {HOURS_LINE}.</p>
              <p className="mt-3 text-[#E7E1D4]">
                Jobs start at ${SINGLE_ITEM_FROM}. See the <Link to="/pricing" className="font-semibold text-cream underline underline-offset-4">trailer prices</Link>.
              </p>
              <GoogleRatingBadge tone="on-dark" className="mt-3" />
              <div className="mt-6">
                <QuoteActions tone="on-dark" appearance="premium" showRequestForm={false} />
              </div>
              <p className="mt-4">
                <Link to="/booking" className="font-semibold text-cream underline underline-offset-4">
                  Or send a request on this site
                </Link>
              </p>
            </div>
          </div>
        </header>

        <section className="bg-cream px-4 py-14 sm:px-6 lg:py-20" aria-labelledby="appliance-items-heading">
          <div className="mx-auto max-w-3xl">
            <h2 id="appliance-items-heading" className="text-5xl text-forest">Appliances we take</h2>
            <p className="mt-3 text-lg text-[#3c3832]">
              Appliance removal in Molalla, Oregon City, Canby, Salem, and the rest of Clackamas County.
            </p>
            <ul className="mt-6 border-t border-forest/15">
              {ITEMS.map((item) => (
                <li key={item.title} className="border-b border-forest/15 py-4">
                  <h3 className="font-display text-2xl uppercase text-forest">{item.title}</h3>
                  <p className="mt-1 text-[#3c3832]">{item.text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[#3c3832]">
              We haul it away for disposal, recycling, or donation where that is possible.
            </p>
          </div>
        </section>

        <section className="bg-[#EFEADF] px-4 py-14 sm:px-6 lg:py-20" aria-labelledby="appliance-photo-heading">
          <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[1fr_20rem]">
            <div>
              <h2 id="appliance-photo-heading" className="text-5xl text-forest">One appliance, or a few</h2>
              <p className="mt-4 text-lg text-[#3c3832]">
                A fridge or a washer is a normal junk load. Say if it is still hooked up, and if there are stairs. A kitchen full of appliances is a bigger project, so that gets an onsite quote.
              </p>
              <p className="mt-3 text-[#3c3832]">
                <Link to="/furniture-removal" className="font-semibold text-ember-deep">Furniture removal</Link>
                {' · '}
                <Link to="/mattress-removal" className="font-semibold text-ember-deep">Mattress removal</Link>
              </p>
            </div>
            <figure>
              <Photo
                {...LOAD_PHOTO}
                sizes="20rem"
                pictureClassName="block"
                className="aspect-[3/2] w-full object-cover"
                objectPosition="left center"
              />
              <figcaption className="mt-2 text-sm text-[#5C564C]">
                A refrigerator going onto the trailer on a junk haul.
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="bg-cream px-4 py-14 sm:px-6 lg:py-20" aria-labelledby="appliance-steps-heading">
          <div className="mx-auto max-w-3xl">
            <h2 id="appliance-steps-heading" className="text-5xl text-forest">How an appliance job goes</h2>
            <ol className="mt-6 border-t border-forest/15">
              {STEPS.map((step, index) => (
                <li key={step.title} className="grid grid-cols-[auto_1fr] gap-4 border-b border-forest/15 py-5">
                  <span className="font-display text-4xl text-ember">{index + 1}</span>
                  <div>
                    <h3 className="font-display text-2xl uppercase text-forest">{step.title}</h3>
                    <p className="mt-1 text-[#3c3832]">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-sm font-semibold text-ink">{DISCOUNT_NOTE}</p>
            <p className="mt-3 text-[#3c3832]">
              {ONSITE_QUOTE_NOTE} You approve the price before we load. The posted prices are on the <Link to="/pricing" className="font-semibold text-ember-deep">pricing page</Link>.
            </p>
            <div className="mt-6">
              <QuoteActions tone="on-light" appearance="premium" showRequestForm={false} />
            </div>
          </div>
        </section>

        <section className="border-t border-forest/15 bg-cream px-4 py-14 sm:px-6" aria-labelledby="appliance-towns-heading">
          <div className="mx-auto max-w-6xl">
            <h2 id="appliance-towns-heading" className="text-5xl text-forest">Where we haul appliances</h2>
            <p className="mt-3 max-w-xl text-[#3c3832]">
              Based in Molalla. Appliance removal in <Link to="/junk-removal-oregon-city" className="font-semibold text-ember-deep">Oregon City</Link>, <Link to="/junk-removal-canby" className="font-semibold text-ember-deep">Canby</Link>, <Link to="/junk-removal-salem" className="font-semibold text-ember-deep">Salem</Link>, and the rest of Clackamas County works the same way.
            </p>
            <TownLinks />
          </div>
        </section>
      </article>
    </>
  );
}

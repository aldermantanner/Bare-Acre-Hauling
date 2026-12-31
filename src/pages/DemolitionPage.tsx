import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { GoogleRatingBadge } from '../components/GoogleRatingBadge';
import { JsonLd } from '../components/JsonLd';
import { Photo } from '../components/Photo';
import { QuoteActions } from '../components/QuoteActions';
import { SEOHead } from '../components/SEOHead';
import { TownLinks } from '../components/TownLinks';
import { DEMO_METAL_SIDING_AURORA, TRUCK_SIGN } from '../data/jobPhotos';
import { areaServedPlaces } from '../data/serviceArea';
import { DISCOUNT_NOTE, HEAVY_MATERIAL_NOTE, ONSITE_QUOTE_NOTE } from '../lib/contact';
import { canonicalUrl } from '../lib/paths';

const JOBS = [
  {
    id: 'carpet-removal',
    title: 'Carpet removal',
    text: 'Carpet, pad, and tack strip. Rooms, whole houses, rentals, and remodels. This has its own page.',
    href: '/carpet-removal/',
  },
  {
    id: 'shed-removal',
    title: 'Shed removal',
    text: 'Wood and metal sheds. We take them apart, load the trailer, and haul the pile.',
  },
  {
    id: 'light-structure-removal',
    title: 'Light structure removal',
    text: 'Decks, stairs, railings, wood fence runs and posts, playsets, and gazebos. Text photos of the whole structure and how we get to it. Say how many feet of fence, or just send pictures along the line.',
  },
  {
    id: 'interior-demolition',
    title: 'Interior demolition',
    text: 'Kitchen and bath cabinets, drywall, and flooring. We load it and haul it out. Carpet, pad, and tack strip are on the carpet removal page.',
    href: '/carpet-removal/',
    linkLabel: 'Carpet removal',
  },
  {
    id: 'hot-tub-removal',
    title: 'Hot tub tear-down and removal',
    text: 'We break the tub down and haul it. This has its own page if that is the whole job.',
    href: '/hot-tub-removal/',
  },
];

const STEPS = [
  {
    title: 'Text photos',
    text: 'Send pictures of the carpet, shed, deck, fence, room, or tub, and say which town you are in.',
  },
  {
    title: 'Get a price, or an onsite quote',
    text: 'Tanner texts a price when photos are enough. Bigger projects get an onsite quote.',
  },
  {
    title: 'You approve before work starts',
    text: 'Nothing comes down until you approve the price.',
  },
  {
    title: 'We tear it down, load it, haul it, and sweep up',
    text: 'We take it apart, load the trailer, haul it away, and sweep the work area.',
  },
];

export function DemolitionPage() {
  useEffect(() => {
    const id = window.location.hash.replace(/^#/, '');
    if (!id) return;
    document.getElementById(id)?.scrollIntoView({ block: 'start' });
  }, []);

  return (
    <>
      <SEOHead
        title="Shed Removal and Deck Removal | Light Demolition | Bare Acre Hauling"
        description="Light demolition in Canby, Oregon City, Molalla, and nearby towns. Carpet removal, shed tear-down, deck and fence removal, and interior demolition. Text photos for a price."
        keywords="shed removal Canby, carpet removal Molalla, deck removal Oregon City, fence removal Molalla, light demolition Clackamas County, hot tub removal, interior demolition, Bare Acre Hauling"
        canonical={canonicalUrl('/demolition')}
      />
      <JsonLd
        id="demolition-service-schema"
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Light demolition',
          serviceType: 'Light demolition',
          url: canonicalUrl('/demolition'),
          description:
            'Carpet removal, shed tear-down and removal, deck and fence removal, interior demolition, playsets, gazebos, and hot tub tear-down. Priced from photos or an onsite quote. You approve the price before work starts.',
          areaServed: areaServedPlaces(),
          provider: { '@id': 'https://bareacrehauling.com' },
        }}
      />

      <article>
        <header className="bg-forest text-cream">
          <div className="mx-auto grid max-w-6xl lg:grid-cols-[1.05fr_0.95fr]">
            <div className="relative h-48 sm:h-72 lg:h-auto lg:min-h-[36rem]">
              <Photo
                {...TRUCK_SIGN}
                sizes="(min-width: 1024px) 48vw, 100vw"
                pictureClassName="absolute inset-0"
                className="h-full w-full object-cover"
                loading="eager"
                fetchPriority="high"
              />
            </div>
            <div className="flex flex-col justify-center px-4 py-10 sm:px-8 lg:py-14">
              <p className="text-sm font-semibold text-[#E7E1D4]">Veteran-owned · Molalla, OR</p>
              <h1 className="mt-2 text-5xl text-cream sm:text-6xl">Light demolition, hauled away.</h1>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#E7E1D4]">
                Carpet, sheds, decks, fences, interior demolition, playsets, gazebos, and hot tubs. Text photos for a price. Bigger projects get an onsite quote.
              </p>
              <p className="mt-3 font-semibold text-cream">You approve the price before we start.</p>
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
          </div>
        </header>

        <section className="bg-cream px-4 py-14 sm:px-6 lg:py-20" aria-labelledby="demo-jobs-heading">
          <div className="mx-auto max-w-3xl">
            <h2 id="demo-jobs-heading" className="text-5xl text-forest">What we tear down</h2>
            <p className="mt-3 text-lg text-[#3c3832]">
              Light demolition out of Molalla. We do not publish a price list for tear-downs. Every one is different.
            </p>
            <div className="mt-6 border-t border-forest/15">
              {JOBS.map((job) => (
                <section key={job.id} id={job.id} className="border-b border-forest/15 py-5" aria-labelledby={`${job.id}-heading`}>
                  <h3 id={`${job.id}-heading`} className="font-display text-2xl uppercase text-forest">
                    {job.href && !job.linkLabel ? (
                      <Link to={job.href} className="hover:text-ember-deep">
                        {job.title}
                      </Link>
                    ) : (
                      job.title
                    )}
                  </h3>
                  <p className="mt-1 text-[#3c3832]">{job.text}</p>
                  {job.linkLabel && job.href ? (
                    <p className="mt-2">
                      <Link to={job.href} className="font-semibold text-ember-deep underline underline-offset-4">
                        {job.linkLabel}
                      </Link>
                    </p>
                  ) : null}
                </section>
              ))}
            </div>
            <p className="mt-4 text-sm font-semibold text-ink">{DISCOUNT_NOTE}</p>
          </div>
        </section>

        <section className="bg-[#EFEADF] px-4 py-14 sm:px-6 lg:py-20" aria-labelledby="demo-steps-heading">
          <div className="mx-auto max-w-3xl">
            <h2 id="demo-steps-heading" className="text-5xl text-forest">How a tear-down goes</h2>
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
            <p className="mt-4 text-[#3c3832]">{ONSITE_QUOTE_NOTE} You approve the price before we start.</p>
          </div>
        </section>

        <section className="bg-cream px-4 py-14 sm:px-6 lg:py-20" aria-labelledby="demo-price-heading">
          <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[1fr_18rem]">
            <div>
              <h2 id="demo-price-heading" className="text-5xl text-forest">Photo price, or we come look</h2>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#3c3832]">
                Junk loads have posted trailer prices. Tear-downs do not. Text photos of the project. If it is too big to price from pictures, we come out and quote it on site. {HEAVY_MATERIAL_NOTE}
              </p>
              <p className="mt-3 text-[#3c3832]">
                Shed removal in <Link to="/junk-removal-canby/" className="font-semibold text-ember-deep">Canby</Link> and deck removal in <Link to="/junk-removal-oregon-city/" className="font-semibold text-ember-deep">Oregon City</Link> work the same way as a job in <Link to="/junk-removal-molalla/" className="font-semibold text-ember-deep">Molalla</Link>.
              </p>
              <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                <Link to="/carpet-removal/" className="font-semibold text-forest underline underline-offset-4">Carpet removal</Link>
                <Link to="/hot-tub-removal/" className="font-semibold text-forest underline underline-offset-4">Hot tub removal</Link>
                <Link to="/cleanouts/" className="font-semibold text-forest underline underline-offset-4">Garage and estate cleanouts</Link>
                <Link to="/pricing/" className="font-semibold text-forest underline underline-offset-4">Junk load pricing</Link>
              </p>
            </div>
            <figure>
              <Photo
                {...DEMO_METAL_SIDING_AURORA}
                sizes="18rem"
                pictureClassName="block"
                className="aspect-[3/4] w-full object-cover"
              />
              <figcaption className="mt-2 text-sm text-[#5C564C]">
                Torn-off metal siding and skirting on a lawn in Aurora.
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="border-t border-forest/15 bg-cream px-4 py-14 sm:px-6" aria-labelledby="demo-towns-heading">
          <div className="mx-auto max-w-6xl">
            <h2 id="demo-towns-heading" className="text-5xl text-forest">Towns we cover</h2>
            <p className="mt-3 max-w-xl text-[#3c3832]">Based in Molalla. Text photos and the town.</p>
            <TownLinks />
            <p className="mt-4">
              <Link to="/service-areas/" className="font-semibold text-forest underline underline-offset-4">
                All service areas
              </Link>
            </p>
          </div>
        </section>
      </article>
    </>
  );
}

import { Link } from 'react-router-dom';
import { GoogleRatingBadge } from '../components/GoogleRatingBadge';
import { JsonLd } from '../components/JsonLd';
import { Photo } from '../components/Photo';
import { QuoteActions } from '../components/QuoteActions';
import { SEOHead } from '../components/SEOHead';
import { TownLinks } from '../components/TownLinks';
import { TRUCK_SIGN } from '../data/jobPhotos';
import { areaServedPlaces } from '../data/serviceArea';
import { DISCOUNT_NOTE } from '../lib/contact';
import { canonicalUrl } from '../lib/paths';

const STEPS = [
  {
    title: 'Text photos of the tub',
    text: 'Show the tub, the path to the driveway, and any gates or stairs. Tell us if it still has water in it, and if it is still hooked up.',
  },
  {
    title: 'Get a price, or an onsite quote',
    text: 'Tanner texts a price when the photos are enough. A tight fit or a bigger project gets an onsite quote.',
  },
  {
    title: 'You approve before we start',
    text: 'Nothing is cut or loaded until you approve the price.',
  },
  {
    title: 'We tear it down, load it, and haul it',
    text: 'We break the tub down so it can leave, load the trailer, haul it, and sweep up.',
  },
];

export function HotTubPage() {
  return (
    <>
      <SEOHead
        title="Hot Tub Removal in Molalla and Clackamas County | Bare Acre Hauling"
        description="Hot tub tear-down and removal in Molalla, Canby, Oregon City, and nearby towns. Text photos for a price. Bigger jobs get an onsite quote."
        keywords="hot tub removal Molalla, hot tub removal Canby, hot tub removal Oregon City, hot tub haul away Clackamas County, Bare Acre Hauling"
        canonical={canonicalUrl('/hot-tub-removal')}
      />
      <JsonLd
        id="hot-tub-service-schema"
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Hot tub removal',
          serviceType: 'Hot tub removal',
          url: canonicalUrl('/hot-tub-removal'),
          description:
            'Hot tub tear-down and haul-away. Priced from photos or an onsite quote. You approve the price before work starts.',
          areaServed: areaServedPlaces(),
          provider: { '@id': 'https://bareacrehauling.com' },
        }}
      />

      <article>
        <header className="bg-forest px-4 py-14 text-cream sm:px-6 lg:py-20">
          <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
            <figure className="lg:order-last">
              <Photo
                {...TRUCK_SIGN}
                sizes="(min-width: 1024px) 28rem, 100vw"
                pictureClassName="block"
                className="aspect-[16/10] w-full object-cover lg:aspect-[3/4]"
                loading="eager"
                fetchPriority="high"
              />
              <figcaption className="mt-2 text-sm text-[#E7E1D4]">
                The truck and trailer that show up. This photo is a junk haul, not a hot tub.
              </figcaption>
            </figure>
            <div className="lg:order-first">
              <p className="text-sm font-semibold text-[#E7E1D4]">Veteran-owned · Molalla, OR</p>
              <h1 className="mt-2 text-5xl text-cream sm:text-6xl">Hot tub removal</h1>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#E7E1D4]">
                We tear the tub down and haul it off. Text photos of the tub and the path to the driveway. A tight fit or a bigger project gets an onsite quote.
              </p>
              <p className="mt-3 font-semibold text-cream">You approve the price before we start.</p>
              <p className="mt-3 text-[#E7E1D4]">
                Hot tub tear-down is part of our <Link to="/demolition" className="font-semibold text-cream underline underline-offset-4">light demolition</Link> work.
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

        <section className="bg-cream px-4 py-14 sm:px-6 lg:py-20" aria-labelledby="tub-steps-heading">
          <div className="mx-auto max-w-3xl">
            <h2 id="tub-steps-heading" className="text-5xl text-forest">How a hot tub job goes</h2>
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
              We do not publish a hot tub price. Text photos, or ask for an onsite quote. Junk loads that are not a tear-down use the <Link to="/pricing" className="font-semibold text-ember-deep">trailer prices</Link>.
            </p>
          </div>
        </section>

        <section className="border-t border-forest/15 bg-cream px-4 py-14 sm:px-6" aria-labelledby="tub-towns-heading">
          <div className="mx-auto max-w-6xl">
            <h2 id="tub-towns-heading" className="text-5xl text-forest">Where we haul tubs</h2>
            <p className="mt-3 max-w-xl text-[#3c3832]">
              Molalla, <Link to="/junk-removal-canby" className="font-semibold text-ember-deep">Canby</Link>, <Link to="/junk-removal-oregon-city" className="font-semibold text-ember-deep">Oregon City</Link>, and the rest of the towns below.
            </p>
            <TownLinks />
          </div>
        </section>
      </article>
    </>
  );
}

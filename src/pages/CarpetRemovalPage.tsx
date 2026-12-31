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

const CARPET_PHOTO = {
  webp: '/carpet-removal.webp',
  jpg: '/carpet-removal.jpg',
  avif: '/carpet-removal.avif',
  webpSrcSet: '/carpet-removal-640.webp 640w, /carpet-removal.webp 1280w',
  avifSrcSet: '/carpet-removal-640.avif 640w, /carpet-removal.avif 1280w',
  jpgSrcSet: '/carpet-removal-640.jpg 640w, /carpet-removal.jpg 1280w',
  alt: 'Bare Acre Hauling owner ripping up old carpet and pad during a carpet removal job',
  width: 1280,
  height: 720,
};

const TAKES = [
  { title: 'Carpet', text: 'Wall-to-wall carpet in one room, several rooms, or a whole house.' },
  { title: 'Carpet pad', text: 'The pad under the carpet comes up with it.' },
  { title: 'Tack strip', text: 'The tack strip along the walls comes up so the floor is clear.' },
  { title: 'Haul-away', text: 'We load the carpet, pad, and tack strip and haul them away for disposal.' },
];

const JOBS = [
  { title: 'One room, or a few rooms', text: 'A bedroom, a hallway, or the rooms that are getting new flooring.' },
  { title: 'Whole houses', text: 'Every room. A whole house is a bigger project, so it gets an onsite quote.' },
  { title: 'Rentals', text: 'Turnovers where the carpet has to come out before the next tenant.' },
  { title: 'Remodels', text: 'Carpet that has to leave before the new floor goes in.' },
];

const STEPS = [
  {
    title: 'Text a picture',
    text: 'Send photos of the rooms and say which town you are in. Say if it is one room, a rental, or a whole house. Texting a picture is the easiest way to get a price.',
  },
  {
    title: 'Get a price, or an onsite quote',
    text: 'Tanner texts a price when the photos are enough. A whole house, a rental turnover, or a remodel gets an onsite quote.',
  },
  {
    title: 'You approve before we load',
    text: 'Nothing is pulled up until you approve the price.',
  },
  {
    title: 'We pull it up and haul it',
    text: 'Carpet, pad, and tack strip come up. We haul them away and sweep the work area.',
  },
];

export function CarpetRemovalPage() {
  return (
    <>
      <SEOHead
        title="Carpet Removal in Molalla, Oregon City, Canby, and Salem | Bare Acre Hauling"
        description="Carpet removal in Molalla, Oregon City, Canby, Salem, and Clackamas County. We pull carpet, pad, and tack strip, then haul it away. Text a photo for a price. You approve the price before we load."
        keywords="carpet removal Molalla, carpet removal Oregon City, carpet removal Canby, carpet removal Salem, carpet removal Clackamas County, carpet pad removal, tack strip removal, Bare Acre Hauling"
        canonical={canonicalUrl('/carpet-removal')}
      />
      <JsonLd
        id="carpet-removal-service-schema"
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Carpet removal',
          serviceType: 'Carpet removal',
          url: canonicalUrl('/carpet-removal'),
          description:
            'Carpet, pad, and tack strip removal for rooms, whole houses, rentals, and remodels in Molalla, Oregon City, Canby, Salem, and Clackamas County. Hauled away for disposal. Priced from photos or an onsite quote. You approve the price before we load.',
          areaServed: areaServedPlaces(),
          provider: { '@id': 'https://bareacrehauling.com' },
        }}
      />

      <article>
        <header className="bg-forest text-cream">
          <div className="mx-auto grid max-w-6xl lg:grid-cols-[1.05fr_0.95fr]">
            <div className="relative h-56 sm:h-80 lg:h-auto lg:min-h-[36rem]">
              <Photo
                {...CARPET_PHOTO}
                sizes="(min-width: 1024px) 48vw, 100vw"
                pictureClassName="absolute inset-0"
                className="h-full w-full object-cover"
                objectPosition="center 22%"
                loading="eager"
                fetchPriority="high"
              />
            </div>
            <div className="flex flex-col justify-center px-4 py-10 sm:px-8 lg:py-14">
              <p className="text-sm font-semibold text-[#E7E1D4]">Veteran-owned · Molalla, OR</p>
              <h1 className="mt-2 text-5xl text-cream sm:text-6xl">Carpet removal</h1>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#E7E1D4]">
                We pull the carpet, the pad, and the tack strip, then haul it away. One room, a whole house, a rental, or a remodel. Text a picture for a price. Bigger projects get an onsite quote.
              </p>
              <p className="mt-3 font-semibold text-cream">You approve the price before we load.</p>
              <p className="mt-3 text-[#E7E1D4]">Hours are {HOURS_LINE}.</p>
              <p className="mt-3 text-[#E7E1D4]">
                Carpet removal is part of our <Link to="/demolition/" className="font-semibold text-cream underline underline-offset-4">light demolition</Link> work.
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
          </div>
        </header>

        <section className="bg-cream px-4 py-14 sm:px-6 lg:py-20" aria-labelledby="carpet-takes-heading">
          <div className="mx-auto max-w-3xl">
            <h2 id="carpet-takes-heading" className="text-5xl text-forest">What comes up</h2>
            <p className="mt-3 text-lg text-[#3c3832]">
              Carpet removal in Molalla, Oregon City, Canby, Salem, and the rest of Clackamas County. We do not publish a carpet price. Every floor is different.
            </p>
            <ul className="mt-6 border-t border-forest/15">
              {TAKES.map((item) => (
                <li key={item.title} className="border-b border-forest/15 py-4">
                  <h3 className="font-display text-2xl uppercase text-forest">{item.title}</h3>
                  <p className="mt-1 text-[#3c3832]">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-[#EFEADF] px-4 py-14 sm:px-6 lg:py-20" aria-labelledby="carpet-jobs-heading">
          <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[1fr_20rem]">
            <div>
              <h2 id="carpet-jobs-heading" className="text-5xl text-forest">Rooms, houses, rentals, remodels</h2>
              <ul className="mt-6 border-t border-forest/15">
                {JOBS.map((item) => (
                  <li key={item.title} className="border-b border-forest/15 py-4">
                    <h3 className="font-display text-2xl uppercase text-forest">{item.title}</h3>
                    <p className="mt-1 text-[#3c3832]">{item.text}</p>
                  </li>
                ))}
              </ul>
            </div>
            <figure>
              <Photo
                {...CARPET_PHOTO}
                sizes="20rem"
                pictureClassName="block"
                className="aspect-video w-full object-cover"
              />
              <figcaption className="mt-2 text-sm text-[#5C564C]">
                Carpet and pad pulled up, with the tack strip still along the wall.
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="bg-cream px-4 py-14 sm:px-6 lg:py-20" aria-labelledby="carpet-steps-heading">
          <div className="mx-auto max-w-3xl">
            <h2 id="carpet-steps-heading" className="text-5xl text-forest">How a carpet job goes</h2>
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
              {ONSITE_QUOTE_NOTE} You approve the price before we load. Junk loads that are not a tear-out use the <Link to="/pricing/" className="font-semibold text-ember-deep">trailer prices</Link>.
            </p>
            <div className="mt-6">
              <QuoteActions tone="on-light" appearance="premium" showRequestForm={false} />
            </div>
          </div>
        </section>

        <section className="border-t border-forest/15 bg-cream px-4 py-14 sm:px-6" aria-labelledby="carpet-towns-heading">
          <div className="mx-auto max-w-6xl">
            <h2 id="carpet-towns-heading" className="text-5xl text-forest">Where we pull carpet</h2>
            <p className="mt-3 max-w-xl text-[#3c3832]">
              Based in Molalla. Carpet removal in <Link to="/junk-removal-oregon-city/" className="font-semibold text-ember-deep">Oregon City</Link>, <Link to="/junk-removal-canby/" className="font-semibold text-ember-deep">Canby</Link>, <Link to="/junk-removal-salem/" className="font-semibold text-ember-deep">Salem</Link>, and the rest of Clackamas County works the same way.
            </p>
            <TownLinks />
            <p className="mt-4">
              <Link to="/demolition/" className="font-semibold text-forest underline underline-offset-4">
                See light demolition
              </Link>
            </p>
          </div>
        </section>
      </article>
    </>
  );
}

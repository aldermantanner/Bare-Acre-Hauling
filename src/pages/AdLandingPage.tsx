import { Link } from 'react-router-dom';
import { SEOHead } from '../components/SEOHead';
import { AdLandingActions, AdLandingShell, CustomerReviews } from '../components/AdLandingChrome';
import { JunkRemovalPricing } from '../components/JunkRemovalPricing';
import { BeforeAfterSlider } from '../components/home/BeforeAfterSlider';
import { Photo } from '../components/Photo';
import { AD_HOURS_LINE, AFTER_HOURS_NOTE, MINIMUM_PRICE_NOTE, PHONE_DISPLAY } from '../lib/contact';
import { SINGLE_ITEM_FROM } from '../lib/pricing';

const HAUL_ITEMS = [
  'Furniture',
  'Appliances',
  'Mattresses',
  'Yard debris',
  'Garage and estate cleanouts',
  'Light demolition',
];

const CITIES = [
  'Molalla',
  'Oregon City',
  'Canby',
  'Wilsonville',
  'West Linn',
  'Lake Oswego',
  'Happy Valley',
  'Tigard',
  'Tualatin',
  'Newberg',
  'Salem',
  'Woodburn',
  'Silverton',
  'Mt. Angel',
  'Aurora',
  'Hubbard',
];

const TRUST = ['Veteran-owned', 'You approve the price', 'Local Molalla', AD_HOURS_LINE];

const STEPS = [
  {
    title: 'Text a photo or call',
    text: 'Send a picture of the load, or tell us what needs to go and where you are.',
  },
  {
    title: 'You approve the price',
    text: 'You approve the price before we load.',
  },
  {
    title: 'We load it and haul it',
    text: 'The crew takes it away and leaves the space clear.',
  },
];

export function AdLandingPage() {
  return (
    <AdLandingShell
      seo={
        <SEOHead
          title="Junk removal in Clackamas County | Bare Acre Hauling"
          description={`Veteran-owned junk removal based in Molalla. Starting at $${SINGLE_ITEM_FROM}. Text a photo for a quote, or call ${PHONE_DISPLAY}. You approve the price before we load.`}
          keywords="junk removal Clackamas County, junk removal Molalla, Bare Acre Hauling"
          canonical="https://bareacrehauling.com/ad-landing"
        />
      }
    >
      <section className="relative min-h-[100svh] bg-forest text-cream">
        <Photo
          webp="/crew-loading.webp"
          jpg="/crew-loading.jpg"
          webpSrcSet="/crew-loading-640.webp 640w, /crew-loading.webp 1280w"
          sizes="100vw"
          alt="Loading a refrigerator, mattress, and furniture onto the trailer"
          width={1280}
          height={853}
          pictureClassName="absolute inset-0"
          className="h-full w-full object-cover object-[center_30%]"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/60 to-forest/25" />
        <div className="relative z-10 flex min-h-[100svh] flex-col justify-end px-4 pb-36 pt-24 sm:px-8 lg:pb-16">
          <div className="mx-auto w-full max-w-3xl">
            <p className="text-sm font-semibold text-cream">Veteran-owned · Molalla, OR</p>
            <h1 className="mt-2 max-w-3xl text-5xl text-cream sm:text-7xl">
              You approve the price before we start.
            </h1>
            <p className="mt-3 text-xl font-semibold text-cream">Junk removal in Clackamas County.</p>
            <div className="mt-5">
              <AdLandingActions tone="on-dark" hero showDiscount showReviews showRequestForm />
            </div>
            <p className="mt-3 text-sm text-[#E7E1D4]">Veteran-owned and based in Molalla. Jobs start at ${SINGLE_ITEM_FROM}.</p>
          </div>
        </div>
      </section>

      <section className="border-b border-forest/15 bg-cream px-4 py-8" aria-label="See your estimate">
        <JunkRemovalPricing compact />
      </section>

      <section className="border-b border-forest/15 bg-cream px-4 py-6" aria-label="Why people call Bare Acre Hauling">
        <p className="mx-auto max-w-4xl text-center text-base font-semibold text-ink">{TRUST.join(' · ')}</p>
        <p className="mx-auto mt-2 max-w-3xl text-center text-sm text-[#5C564C]">{AFTER_HOURS_NOTE}</p>
      </section>

      <CustomerReviews>
        <AdLandingActions tone="on-light" />
      </CustomerReviews>

      <section className="bg-[#EFEADF] px-4 py-12" aria-labelledby="results-heading">
        <div className="mx-auto max-w-5xl">
          <h2 id="results-heading" className="text-4xl text-forest sm:text-5xl">A driveway we cleared</h2>
          <p className="mt-2 max-w-xl text-[#3c3832]">You approve the price before we load.</p>
          <div className="mt-6">
            <BeforeAfterSlider
              caption="Driveway cleanout"
              before={{
                webp: '/before-real.webp',
                jpg: '/before-real.jpg',
                alt: 'Driveway covered in junk and debris before removal',
                width: 1200,
                height: 900,
                objectPosition: 'center 35%',
              }}
              after={{
                webp: '/after.webp',
                jpg: '/after.jpg',
                alt: 'Clean cleared driveway after junk removal',
                width: 1050,
                height: 1400,
                objectPosition: 'center 55%',
              }}
            />
          </div>
          <div className="mt-6">
            <AdLandingActions tone="on-light" />
          </div>
        </div>
      </section>

      <section className="bg-forest px-4 py-12 text-cream" aria-labelledby="owner-heading">
        <div className="mx-auto grid max-w-5xl items-center gap-8 lg:grid-cols-[16rem_1fr] lg:gap-12">
          <Photo
            webp="/owner-tanner.webp"
            jpg="/owner-tanner.jpg"
            alt="Tanner Alderman, owner of Bare Acre Hauling, standing by the dump trailer"
            width={600}
            height={1056}
            pictureClassName="mx-auto w-full max-w-[16rem]"
            className="aspect-[3/4] w-full object-cover object-[center_18%]"
          />
          <div>
            <h2 id="owner-heading" className="text-4xl text-cream sm:text-5xl">You deal with Tanner directly.</h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-[#E7E1D4]">
              Tanner Alderman owns and runs Bare Acre Hauling, a veteran-owned business based in Molalla. He served in the U.S. military from 2015 to 2021. You deal directly with him.
            </p>
            <div className="mt-5">
              <AdLandingActions tone="on-dark" showDiscount />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream px-4 py-12" aria-labelledby="haul-heading">
        <div className="mx-auto max-w-3xl">
          <h2 id="haul-heading" className="text-4xl text-forest">How a job goes</h2>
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

          <h2 className="mt-12 text-4xl text-forest">What we haul</h2>
          <ul className="mt-4 border-t border-forest/15 sm:columns-2">
            {HAUL_ITEMS.map((item) => (
              <li key={item} className="border-b border-forest/15 py-3 font-semibold text-ink">
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-[#3c3832]">
            Hot tub and other tear-downs are priced from photos or an onsite quote.{' '}
            <Link to="/demolition" className="font-semibold text-ember-deep">Light demolition</Link>
            {' · '}
            <Link to="/hot-tub-removal" className="font-semibold text-ember-deep">Hot tub removal</Link>
          </p>

          <h2 id="area-heading" className="mt-12 text-4xl text-forest">Service area</h2>
          <p className="mt-2 text-[#3c3832]">From Molalla through Clackamas County and into the Salem area.</p>
          <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
            {CITIES.map((city) => (
              <li key={city} className="text-base font-semibold text-ink">{city}</li>
            ))}
          </ul>
          <div className="mt-8">
            <AdLandingActions tone="on-light" showReviews />
          </div>
        </div>
      </section>

      <section className="bg-forest px-4 py-14 text-cream">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-5xl text-cream">Text a photo or call.</h2>
          <p className="mt-2 text-[#E7E1D4]">{MINIMUM_PRICE_NOTE}</p>
          <div className="mt-6">
            <AdLandingActions tone="on-dark" showDiscount showReviews showRequestForm />
          </div>
        </div>
      </section>
    </AdLandingShell>
  );
}

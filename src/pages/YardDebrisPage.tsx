import { Link } from 'react-router-dom';
import { SEOHead } from '../components/SEOHead';
import { AdLandingActions, AdLandingShell, CustomerReviews } from '../components/AdLandingChrome';
import { BeforeAfterSlider } from '../components/home/BeforeAfterSlider';
import { Photo } from '../components/Photo';
import { YardCleanupPhotos } from '../components/YardCleanupPhotos';
import { WOOD_DEBRIS_AFTER, WOOD_DEBRIS_BEFORE, YARD_DEBRIS_LOAD_ESTACADA, YARD_DEBRIS_RAMP_ESTACADA } from '../data/jobPhotos';
import { AFTER_HOURS_NOTE, HOURS_LINE } from '../lib/contact';
import { SINGLE_ITEM_FROM } from '../lib/pricing';

const HAUL_ITEMS = [
  { title: 'Brush', text: 'Shrubs, hedge trimmings, and brush piles from the yard.' },
  { title: 'Branches', text: 'Limbs and branches stacked by the driveway, fence, or tree line.' },
  { title: 'Leaves and leaf cleanup', text: 'Bagged leaves, or a leaf pile left after cleanup.' },
  { title: 'Green waste', text: 'Plants, vines, and other green waste that will not fit in the yard cart.' },
  { title: 'Yard cleanouts', text: 'A full yard cleanout when the brush, branches, and debris have piled up.' },
];

const CITIES = [
  'Molalla',
  'Mulino',
  'Beavercreek',
  'Canby',
  'Oregon City',
  'Gladstone',
  'Milwaukie',
  'Estacada',
  'Sandy',
  'Wilsonville',
  'West Linn',
  'Happy Valley',
  'Lake Oswego',
  'Salem',
  'Woodburn',
  'Silverton',
  'Mt. Angel',
  'Aurora',
  'Hubbard',
];

const TRUST = ['Veteran-owned', 'You approve the price', 'Clackamas County', HOURS_LINE];

const STEPS = [
  {
    title: 'Text a photo or call',
    text: 'Send a picture of the brush, branches, leaves, or green waste, and say where you are in Clackamas County.',
  },
  {
    title: 'You approve the price',
    text: 'You approve the price before anything is loaded.',
  },
  {
    title: 'We load it and haul it',
    text: 'The crew loads the yard debris onto the trailer and leaves the spot clear.',
  },
];

export function YardDebrisPage() {
  return (
    <AdLandingShell
      indexable
      seo={
        <SEOHead
          title="Yard debris removal in Clackamas County | Bare Acre Hauling"
          description={`Yard debris removal in Clackamas County. Brush, branches, and yard cleanouts from Molalla. Jobs start at $${SINGLE_ITEM_FROM}. Text a photo.`}
          keywords="yard debris removal, yard debris removal Clackamas County, brush removal, branch hauling, leaf cleanup, green waste removal, yard cleanout Molalla, Bare Acre Hauling"
          canonical="https://bareacrehauling.com/yard-debris"
        />
      }
    >
      <section className="relative min-h-[100svh] bg-forest text-cream">
        <Photo
          webp="/towns/yard-debris.webp"
          jpg="/towns/yard-debris.jpg"
          webpSrcSet="/towns/yard-debris-640.webp 640w, /towns/yard-debris.webp 1000w"
          sizes="100vw"
          alt="Dump trailer loaded with yard debris, brush, branches, and leaves"
          width={1000}
          height={1333}
          pictureClassName="absolute inset-0"
          className="h-full w-full object-cover"
          objectPosition="center 48%"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/60 to-forest/25" />
        <div className="relative z-10 flex min-h-[100svh] flex-col justify-end px-4 pb-36 pt-24 sm:px-8 lg:pb-16">
          <div className="mx-auto w-full max-w-3xl">
            <p className="text-sm font-semibold text-cream">Veteran-owned · Molalla, OR</p>
            <h1 className="mt-2 max-w-3xl text-5xl text-cream sm:text-7xl">You approve the price before we start.</h1>
            <p className="mt-3 text-xl font-semibold text-cream">Yard debris removal in Clackamas County.</p>
            <p className="mt-1 text-base text-[#E7E1D4]">Brush, branches, leaves, green waste, and yard cleanouts.</p>
            <div className="mt-5">
              <AdLandingActions tone="on-dark" hero showDiscount showReviews showRequestForm />
            </div>
            <p className="mt-3 text-sm text-[#E7E1D4]">Veteran-owned and based in Molalla. Jobs start at ${SINGLE_ITEM_FROM}.</p>
          </div>
        </div>
      </section>

      <section className="border-b border-forest/15 bg-cream px-4 py-6" aria-label="Why people call Bare Acre Hauling">
        <p className="mx-auto max-w-4xl text-center text-base font-semibold text-ink">{TRUST.join(' · ')}</p>
        <p className="mx-auto mt-2 max-w-3xl text-center text-sm text-[#5C564C]">{AFTER_HOURS_NOTE}</p>
      </section>

      <CustomerReviews />

      <section className="bg-cream px-4 py-12" aria-labelledby="haul-heading">
        <div className="mx-auto max-w-3xl">
          <h2 id="haul-heading" className="text-4xl text-forest sm:text-5xl">Yard debris we haul</h2>
          <p className="mt-2 max-w-xl text-[#3c3832]">
            Brush, branches, leaf cleanup, green waste, and yard cleanouts in Clackamas County.
          </p>
          <p className="mt-1 text-sm text-[#5C564C]">Jobs start at ${SINGLE_ITEM_FROM}.</p>
          <ul className="mt-6 border-t border-forest/15">
            {HAUL_ITEMS.map((item) => (
              <li key={item.title} className="border-b border-forest/15 py-4">
                <h3 className="font-display text-2xl uppercase text-forest">{item.title}</h3>
                <p className="mt-1 text-[#3c3832]">{item.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-[#3c3832]">
            Need a shed, deck, or fence taken down? That is <Link to="/demolition" className="font-semibold text-ember-deep">light demolition</Link>, priced from photos or an onsite quote.
          </p>
          <div className="mt-6">
            <AdLandingActions tone="on-light" />
          </div>
        </div>
      </section>

      <section className="bg-forest px-4 py-12 text-cream" aria-labelledby="load-heading">
        <div className="mx-auto max-w-5xl">
          <h2 id="load-heading" className="text-4xl text-cream sm:text-5xl">A trailer of yard debris</h2>
          <p className="mt-3 max-w-xl text-[#E7E1D4]">
            Brush, branches, and leaves loaded for haul-away. You approve the price before anything is loaded.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <figure>
              <Photo
                {...YARD_DEBRIS_LOAD_ESTACADA}
                sizes="(min-width: 640px) 36rem, 100vw"
                pictureClassName="block"
                className="aspect-[3/4] w-full object-cover"
              />
              <figcaption className="mt-2 text-sm text-[#E7E1D4]">Trailer full of yard debris in Estacada.</figcaption>
            </figure>
            <figure>
              <Photo
                {...YARD_DEBRIS_RAMP_ESTACADA}
                sizes="(min-width: 640px) 36rem, 100vw"
                pictureClassName="block"
                className="aspect-[3/4] w-full object-cover"
              />
              <figcaption className="mt-2 text-sm text-[#E7E1D4]">Wheelbarrow and ramps at the loaded trailer in Estacada.</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="bg-cream px-4 py-12" aria-labelledby="cleared-heading">
        <div className="mx-auto max-w-5xl">
          <h2 id="cleared-heading" className="text-4xl text-forest sm:text-5xl">A yard we cleared</h2>
          <p className="mt-2 max-w-xl text-[#3c3832]">
            Yard debris and scrap wood cleanup. You approve the price before anything is loaded.
          </p>
          <div className="mt-6">
            <BeforeAfterSlider
              caption="Same spot. Scrap lumber and bags, then the lot cleared."
              before={WOOD_DEBRIS_BEFORE}
              after={WOOD_DEBRIS_AFTER}
            />
          </div>
          <div className="mt-6">
            <YardCleanupPhotos showCombo />
          </div>
        </div>
      </section>

      <section className="bg-[#EFEADF] px-4 py-12" aria-labelledby="steps-heading">
        <div className="mx-auto max-w-3xl">
          <h2 id="steps-heading" className="text-4xl text-forest">How a yard debris job goes</h2>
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

          <h2 id="area-heading" className="mt-12 text-4xl text-forest">Service area</h2>
          <p className="mt-2 text-[#3c3832]">Based in Molalla, serving Clackamas County and Marion County, plus Tigard, Tualatin, and Newberg.</p>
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

      <section className="bg-cream px-4 py-12" aria-labelledby="owner-heading">
        <div className="mx-auto grid max-w-5xl items-center gap-8 lg:grid-cols-[16rem_1fr]">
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
            <h2 id="owner-heading" className="text-4xl text-forest sm:text-5xl">You deal with Tanner directly.</h2>
            <p className="mt-3 text-base leading-relaxed text-[#3c3832]">
              Tanner Alderman owns and runs Bare Acre Hauling, a veteran-owned business based in Molalla. He served in the U.S. military from 2015 to 2021. Text him a photo of the yard debris and he prices the load. You approve the price before anything is loaded.
            </p>
            <div className="mt-5">
              <AdLandingActions tone="on-light" showDiscount />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-forest px-4 py-14 text-cream">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-5xl text-cream">Text a photo of the yard debris, or call.</h2>
          <p className="mt-2 text-[#E7E1D4]">
            Jobs start at ${SINGLE_ITEM_FROM}. Brush, branches, leaves, green waste, and yard cleanouts. You approve the price before anything is loaded.
          </p>
          <div className="mt-6">
            <AdLandingActions tone="on-dark" showDiscount showReviews showRequestForm />
          </div>
        </div>
      </section>
    </AdLandingShell>
  );
}

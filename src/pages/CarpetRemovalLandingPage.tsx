import { SEOHead } from '../components/SEOHead';
import { AdLandingActions, AdLandingShell, CustomerReviews } from '../components/AdLandingChrome';
import { Photo } from '../components/Photo';
import { OWNER_TANNER } from '../data/jobPhotos';
import { ReviewQuotes } from '../components/ReviewQuotes';
import { CARPET_LANDING_REVIEW_IDS } from '../data/testimonials';
import { AD_HOURS_LINE, AFTER_HOURS_NOTE, ESTIMATE_APPROVAL_NOTE, PHONE_DISPLAY } from '../lib/contact';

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
  { title: 'Carpet', text: 'Wall-to-wall carpet in one room, several rooms, stairs, a basement, or a whole house.' },
  { title: 'Carpet pad', text: 'The pad under the carpet comes up with it.' },
  { title: 'Tack strip', text: 'The tack strip along the walls comes up so the floor is clear.' },
  { title: 'Haul-away', text: 'We load the carpet, pad, and tack strip and haul them away.' },
];

const JOBS = [
  { title: 'Residential rooms', text: 'A bedroom, a hallway, a living room, or the rooms that are getting a new floor.' },
  { title: 'Stairs', text: 'Carpet and pad on the stairs come up with the rooms.' },
  { title: 'Basements', text: 'Basement carpet, pad, and tack strip, then haul-away.' },
  { title: 'Rental turnovers', text: 'Carpet that has to come out before the next tenant.' },
  { title: 'Pre-listing cleanouts', text: 'Carpet pulled before photos, showings, or a new floor goes in.' },
];

const CITIES = ['Molalla', 'Canby', 'Oregon City', 'Salem', 'Tigard', 'Tualatin', 'Newberg'];

const TRUST = ['Veteran-owned', 'You approve the price first', 'Local Molalla', AD_HOURS_LINE];

const STEPS = [
  {
    title: 'Text a photo or call',
    text: `Free upfront estimates. The easiest way is to text a photo to ${PHONE_DISPLAY}, or call and tell us which rooms and which town.`,
  },
  {
    title: 'You approve the price first',
    text: 'You approve the price before we pull anything up.',
  },
  {
    title: 'We tear it out and haul it',
    text: 'Carpet, pad, and tack strip come up. We haul them away and sweep the work area.',
  },
];

export function CarpetRemovalLandingPage() {
  return (
    <AdLandingShell
      includeMinimumPrice={false}
      seo={
        <SEOHead
          title="Carpet removal, pad and tack strip haul-away | Bare Acre Hauling"
          description={`Carpet, pad, and tack strip tear-out and haul-away in Molalla, Canby, Oregon City, Salem, Tigard, Tualatin, and Newberg. Free upfront estimates. Text a photo to ${PHONE_DISPLAY}. You approve the price first.`}
          keywords="carpet removal, carpet pad removal, tack strip removal, carpet haul away, carpet removal Molalla, carpet removal Canby, carpet removal Oregon City, carpet removal Salem"
          canonical="https://bareacrehauling.com/carpet-removal-landing"
        />
      }
    >
      <section className="relative min-h-[100svh] bg-forest text-cream">
        <Photo
          {...CARPET_PHOTO}
          sizes="100vw"
          pictureClassName="absolute inset-0"
          className="h-full w-full object-cover"
          objectPosition="center 28%"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/60 to-forest/25" />
        <div className="relative z-10 flex min-h-[100svh] flex-col justify-end px-4 pb-36 pt-24 sm:px-8 lg:pb-16">
          <div className="mx-auto w-full max-w-3xl">
            <p className="text-sm font-semibold text-cream">Veteran-owned · Molalla, OR</p>
            <h1 className="mt-2 max-w-3xl text-5xl text-cream sm:text-7xl">
              You approve the price first.
            </h1>
            <p className="mt-3 text-xl font-semibold text-cream">
              Carpet, pad, and tack strip tear-out and haul-away.
            </p>
            <p className="mt-2 text-base text-[#E7E1D4]">
              Free upfront estimates. Call or text a photo to {PHONE_DISPLAY} for a quote.
            </p>
            <div className="mt-5">
              <AdLandingActions tone="on-dark" hero showReviews showRequestForm />
            </div>
            <ReviewQuotes
              ids={CARPET_LANDING_REVIEW_IDS}
              tone="on-dark"
              heading="Google reviews"
              compact
            />
            <p className="mt-3 text-sm text-[#E7E1D4]">
              Veteran-owned and based in Molalla. Rooms, stairs, basements, rental turnovers, and pre-listing cleanouts.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-forest/15 bg-cream px-4 py-12" aria-labelledby="takes-heading">
        <div className="mx-auto max-w-5xl">
          <h2 id="takes-heading" className="text-4xl text-forest sm:text-5xl">
            Carpet, pad, and tack strip
          </h2>
          <p className="mt-3 max-w-2xl text-base text-[#3c3832]">
            We pull the carpet, the pad, and the tack strip, then haul them away. Every floor is different, so the price comes from photos or an onsite quote.
          </p>
          <ul className="mt-6 border-t border-forest/15 sm:max-w-xl">
            {TAKES.map((item) => (
              <li key={item.title} className="border-b border-forest/15 py-3">
                <p className="font-semibold text-ink">{item.title}</p>
                <p className="mt-1 text-sm text-[#3c3832]">{item.text}</p>
              </li>
            ))}
          </ul>
          <figure className="mt-6 max-w-3xl">
            <Photo
              {...CARPET_PHOTO}
              sizes="(min-width: 768px) 48rem, 100vw"
              pictureClassName="block overflow-hidden"
              className="aspect-video w-full object-cover"
              objectPosition="center 22%"
            />
            <figcaption className="mt-2 text-sm text-[#5C564C]">
              Carpet and pad pulled up, with the tack strip still along the wall.
            </figcaption>
          </figure>
          <p className="mt-4 text-sm text-[#3c3832]">Veteran-owned and fully insured. Text a photo for a quote.</p>
          <div className="mt-6">
            <AdLandingActions tone="on-light" />
          </div>
        </div>
      </section>

      <section className="border-b border-forest/15 bg-cream px-4 py-6" aria-label="Why people call Bare Acre Hauling">
        <p className="mx-auto max-w-4xl text-center text-base font-semibold text-ink">{TRUST.join(' · ')}</p>
        <p className="mx-auto mt-2 max-w-3xl text-center text-sm text-[#5C564C]">{AFTER_HOURS_NOTE}</p>
      </section>

      <CustomerReviews reviewIds={CARPET_LANDING_REVIEW_IDS}>
        <AdLandingActions tone="on-light" />
      </CustomerReviews>

      <section className="bg-[#EFEADF] px-4 py-12" aria-labelledby="jobs-heading">
        <div className="mx-auto max-w-3xl">
          <h2 id="jobs-heading" className="text-4xl text-forest sm:text-5xl">
            Rooms, stairs, basements, rentals
          </h2>
          <p className="mt-2 max-w-xl text-[#3c3832]">
            Residential carpet tear-out and haul-away. You approve the price first.
          </p>
          <ul className="mt-6 border-t border-forest/15">
            {JOBS.map((item) => (
              <li key={item.title} className="border-b border-forest/15 py-4">
                <h3 className="font-display text-2xl uppercase text-forest">{item.title}</h3>
                <p className="mt-1 text-[#3c3832]">{item.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <AdLandingActions tone="on-light" />
          </div>
        </div>
      </section>

      <section className="bg-forest px-4 py-12 text-cream" aria-labelledby="owner-heading">
        <div className="mx-auto grid max-w-5xl items-center gap-8 lg:grid-cols-[16rem_1fr] lg:gap-12">
          <Photo
            {...OWNER_TANNER}
            sizes="16rem"
            pictureClassName="mx-auto w-full max-w-[16rem]"
            className="aspect-[3/4] w-full object-cover object-[center_18%]"
          />
          <div>
            <h2 id="owner-heading" className="text-4xl text-cream sm:text-5xl">You deal with Tanner directly.</h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-[#E7E1D4]">
              Tanner Alderman owns and runs Bare Acre Hauling, a veteran-owned business based in Molalla. He served in the U.S. military from 2015 to 2021. Text him a photo of the carpet and he sends a price. You approve the price first.
            </p>
            <div className="mt-5">
              <AdLandingActions tone="on-dark" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream px-4 py-12" aria-labelledby="haul-heading">
        <div className="mx-auto max-w-3xl">
          <h2 id="haul-heading" className="text-4xl text-forest">How a carpet job goes</h2>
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
          <p className="mt-2 text-[#3c3832]">
            Based in Molalla. Carpet removal in Clackamas County and Marion County, plus Tigard, Tualatin, and Newberg.
          </p>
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
          <p className="mt-2 text-[#E7E1D4]">
            Free upfront estimates. The easiest way is to text a photo to {PHONE_DISPLAY}. {ESTIMATE_APPROVAL_NOTE}
          </p>
          <div className="mt-6">
            <AdLandingActions tone="on-dark" showReviews showRequestForm />
          </div>
        </div>
      </section>
    </AdLandingShell>
  );
}

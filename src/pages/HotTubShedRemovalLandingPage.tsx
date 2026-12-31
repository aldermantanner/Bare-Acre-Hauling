import { SEOHead } from '../components/SEOHead';
import { AdLandingActions, AdLandingShell } from '../components/AdLandingChrome';
import { Photo } from '../components/Photo';
import { OWNER_TANNER } from '../data/jobPhotos';
import { AD_HOURS_LINE, GOOGLE_PROFILE_URL, PHONE_DISPLAY } from '../lib/contact';
import { canonicalUrl } from '../lib/paths';

const HERO_PHOTO = {
  webp: '/hot-tub-shed-hero.webp',
  jpg: '/hot-tub-shed-hero.jpg',
  webpSrcSet: '/hot-tub-shed-hero-640.webp 640w, /hot-tub-shed-hero.webp 1152w',
  jpgSrcSet: '/hot-tub-shed-hero-640.jpg 640w, /hot-tub-shed-hero.jpg 1152w',
  alt: 'Old hot tub on a backyard deck',
  width: 1152,
  height: 864,
};

const SHED_PHOTO = {
  webp: '/hot-tub-shed-shed.webp',
  jpg: '/hot-tub-shed-shed.jpg',
  webpSrcSet: '/hot-tub-shed-shed-640.webp 640w, /hot-tub-shed-shed.webp 1152w',
  jpgSrcSet: '/hot-tub-shed-shed-640.jpg 640w, /hot-tub-shed-shed.jpg 1152w',
  alt: 'Weathered wooden shed in a grassy yard',
  width: 1152,
  height: 864,
};

const YARD_PHOTO = {
  webp: '/hot-tub-shed-yard.webp',
  jpg: '/hot-tub-shed-yard.jpg',
  webpSrcSet: '/hot-tub-shed-yard-640.webp 640w, /hot-tub-shed-yard.webp 1152w',
  jpgSrcSet: '/hot-tub-shed-yard-640.jpg 640w, /hot-tub-shed-yard.jpg 1152w',
  alt: 'Bare dirt rectangle in a fenced backyard',
  width: 1152,
  height: 864,
};

const TAKES = [
  { title: 'Hot tubs', text: 'Hot tub tear-down and haul-away. We take the tub apart, load it, and haul it off.' },
  { title: 'Sheds', text: 'Shed teardown and haul-away. We take the shed down, load the pile, and haul it away.' },
  {
    title: 'Playsets and small structures',
    text: 'Playsets, gazebos, small decks, and fences where the job is a reasonable tear-down.',
  },
];

const JOBS = [
  { title: 'Hot tub removal', text: 'Tear-down and haul-away for a hot tub that needs to come out of the yard.' },
  { title: 'Shed teardown', text: 'Wood sheds taken apart and hauled away.' },
  { title: 'Playsets', text: 'Backyard playsets that need to come down and leave.' },
  { title: 'Gazebos and small decks', text: 'Small outdoor structures, including gazebos and small decks.' },
  { title: 'Fences', text: 'Fence tear-down where the run is a reasonable job for this crew.' },
];

const CITIES = [
  'Molalla',
  'Canby',
  'Oregon City',
  'Wilsonville',
  'Woodburn',
  'Salem',
  'Silverton',
];

const TRUST = ['Veteran-owned', 'Fully insured', 'You deal with Tanner directly', '7 AM-7 PM'];

const STEPS = [
  {
    title: 'Text photos',
    text: `Text a picture to ${PHONE_DISPLAY} for a price. Show the tub, shed, or structure, and the path to the driveway.`,
  },
  {
    title: 'Get a price',
    text: 'Tanner texts a price when the photos are enough. Bigger jobs get an onsite quote.',
  },
  {
    title: 'You approve the price first',
    text: 'You approve the price before we tear anything down.',
  },
  {
    title: 'We tear it down, load it, haul it, and sweep up',
    text: 'We tear it down, load it, haul it away, and sweep up.',
  },
];

const REVIEWS = [
  {
    name: 'LB W.',
    quote:
      'Tanner is absolutely amazing! Professional, polite, hard-working, diligent, listens to exactly what it is you need. Recommend 100%. It was a fairly large demolition of an old cattle barn inside heavy lumber, and cleaning and very impressed and grateful. Absolutely amazing A++++',
  },
  {
    name: 'Austin C.',
    quote:
      'I hired Tanner and his crew at Bare Acre Hauling for pre-construction demolition and post-construction cleanup, and they did an excellent job! As a general contractor, I really appreciate working with people who are efficient, professional, and take pride in their work. Tanner and his guys were incredibly friendly, personable, and an absolute pleasure to work with. I’ll definitely be using them on my next project and would highly recommend them to anyone looking for quality work from a great group of guys!',
  },
  {
    name: 'Grace R.',
    quote:
      'Tanner was so generous with his time and flexibility and made quick work of our yard cleanup! Appreciate you so much, clearing out all the dirt and rotted wood! Will hire again if needed!',
  },
];

function GoogleReviewsNearCall({ tone }: { tone: 'on-dark' | 'on-light' }) {
  const muted = tone === 'on-dark' ? 'text-[#E7E1D4]' : 'text-[#3c3832]';
  const heading = tone === 'on-dark' ? 'text-cream' : 'text-ink';
  const link = tone === 'on-dark' ? 'text-cream hover:text-white' : 'text-ink hover:text-ember-deep';

  return (
    <div className="mt-5 w-full max-w-xl">
      <p className={`text-center text-sm font-bold ${heading}`}>4.9 stars from 18 Google reviews</p>
      <p className="mt-1 text-center">
        <a
          href={GOOGLE_PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex min-h-11 items-center justify-center text-sm font-bold underline underline-offset-4 ${link}`}
        >
          Read our Google reviews
        </a>
      </p>
      <ul className="mt-3 space-y-3">
        {REVIEWS.map((review) => (
          <li key={review.name} className={`border-t pt-3 ${tone === 'on-dark' ? 'border-cream/20' : 'border-forest/15'}`}>
            <blockquote className={`text-sm leading-relaxed ${muted}`}>
              <p>“{review.quote}”</p>
              <footer className={`mt-1 text-sm font-semibold ${heading}`}>{review.name}</footer>
            </blockquote>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function HotTubShedRemovalLandingPage() {
  return (
    <AdLandingShell
      includeMinimumPrice={false}
      seo={
        <SEOHead
          title="Hot tub and shed removal | Bare Acre Hauling"
          description={`Hot tub tear-down, shed teardown, and small-structure demolition in Clackamas and Marion County. Text a picture to ${PHONE_DISPLAY} for a price. You approve the price first.`}
          keywords="hot tub removal, shed removal, shed teardown, playset removal, gazebo demolition, hot tub removal Molalla, shed removal Canby, shed removal Oregon City"
          canonical={canonicalUrl('/hot-tub-shed-removal')}
        />
      }
    >
      <section className="relative min-h-[100svh] bg-forest text-cream">
        <Photo
          {...HERO_PHOTO}
          sizes="100vw"
          pictureClassName="absolute inset-0"
          className="h-full w-full object-cover"
          objectPosition="center 42%"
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
              Hot tub, shed, and small-structure tear-down and haul-away.
            </p>
            <p className="mt-2 text-base text-[#E7E1D4]">
              Call {PHONE_DISPLAY}, or text a picture for a price.
            </p>
            <div className="mt-5">
              <AdLandingActions tone="on-dark" hero showRequestForm />
            </div>
            <GoogleReviewsNearCall tone="on-dark" />
            <p className="mt-3 text-sm text-[#E7E1D4]">
              Veteran-owned and fully insured. Hours 7 AM-7 PM. You deal with Tanner directly.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-forest/15 bg-cream px-4 py-12" aria-labelledby="takes-heading">
        <div className="mx-auto max-w-5xl">
          <h2 id="takes-heading" className="text-4xl text-forest sm:text-5xl">
            Hot tubs, sheds, and small structures
          </h2>
          <p className="mt-3 max-w-2xl text-base text-[#3c3832]">
            We tear it down and haul it away in Clackamas and Marion County. The price comes from photos, or an onsite quote for bigger jobs.
          </p>
          <ul className="mt-6 border-t border-forest/15 sm:max-w-xl">
            {TAKES.map((item) => (
              <li key={item.title} className="border-b border-forest/15 py-3">
                <p className="font-semibold text-ink">{item.title}</p>
                <p className="mt-1 text-sm text-[#3c3832]">{item.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <figure>
              <Photo
                {...SHED_PHOTO}
                sizes="(min-width: 640px) 50vw, 100vw"
                pictureClassName="block overflow-hidden"
                className="aspect-[4/3] w-full object-cover"
                objectPosition="center 40%"
              />
            </figure>
            <figure>
              <Photo
                {...YARD_PHOTO}
                sizes="(min-width: 640px) 50vw, 100vw"
                pictureClassName="block overflow-hidden"
                className="aspect-[4/3] w-full object-cover"
                objectPosition="center 55%"
              />
            </figure>
          </div>
          <p className="mt-4 text-sm text-[#3c3832]">Veteran-owned and fully insured. Text a picture for a price.</p>
          <div className="mt-6">
            <AdLandingActions tone="on-light" />
          </div>
        </div>
      </section>

      <section className="border-b border-forest/15 bg-cream px-4 py-6" aria-label="Why people call Bare Acre Hauling">
        <p className="mx-auto max-w-4xl text-center text-base font-semibold text-ink">{TRUST.join(' · ')}</p>
        <p className="mx-auto mt-2 max-w-3xl text-center text-sm text-[#5C564C]">{AD_HOURS_LINE}</p>
      </section>

      <section className="bg-cream px-4 py-8" aria-label="Google reviews">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-4">
          <GoogleReviewsNearCall tone="on-light" />
          <AdLandingActions tone="on-light" />
        </div>
      </section>

      <section className="bg-[#EFEADF] px-4 py-12" aria-labelledby="jobs-heading">
        <div className="mx-auto max-w-3xl">
          <h2 id="jobs-heading" className="text-4xl text-forest sm:text-5xl">
            Hot tubs, sheds, playsets, small decks
          </h2>
          <p className="mt-2 max-w-xl text-[#3c3832]">
            Tear-down and haul-away. You approve the price first.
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
              Tanner Alderman owns and runs Bare Acre Hauling, a veteran-owned business based in Molalla. He served in the U.S. military from 2015 to 2021. Text him a picture and he sends a price. You approve the price first.
            </p>
            <div className="mt-5">
              <AdLandingActions tone="on-dark" />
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

          <h2 id="area-heading" className="mt-12 text-4xl text-forest">Service area</h2>
          <p className="mt-2 text-[#3c3832]">
            Based in Molalla. Hot tub, shed, and small-structure tear-down in Clackamas County and Marion County.
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
            {CITIES.map((city) => (
              <li key={city} className="text-base font-semibold text-ink">{city}</li>
            ))}
          </ul>
          <div className="mt-8">
            <AdLandingActions tone="on-light" />
          </div>
        </div>
      </section>

      <section className="bg-forest px-4 py-14 text-cream">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-5xl text-cream">Call, or text a picture for a price.</h2>
          <p className="mt-2 text-[#E7E1D4]">
            Call {PHONE_DISPLAY}, or text a picture. Bigger jobs get an onsite quote. You approve the price first.
          </p>
          <div className="mt-6">
            <AdLandingActions tone="on-dark" hero showRequestForm />
          </div>
          <p className="mt-4 text-center text-sm font-bold text-cream">4.9 stars from 18 Google reviews</p>
          <p className="mt-1 text-center">
            <a
              href={GOOGLE_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center text-sm font-bold text-cream underline underline-offset-4 hover:text-white"
            >
              Read our Google reviews
            </a>
          </p>
        </div>
      </section>
    </AdLandingShell>
  );
}

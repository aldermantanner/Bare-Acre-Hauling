import { Link } from 'react-router-dom';
import { MessageSquare } from 'lucide-react';
import { FAQ } from '../components/FAQ';
import { SEOHead } from '../components/SEOHead';
import { ServiceSchema } from '../components/ServiceSchema';
import { BreadcrumbSchema } from '../components/BreadcrumbSchema';
import { Photo } from '../components/Photo';
import { ReviewQuotes } from '../components/ReviewQuotes';
import { ReviewSchema } from '../components/ReviewSchema';
import { HOME_REVIEW_IDS } from '../data/testimonials';
import { BeforeAfterSlider } from '../components/home/BeforeAfterSlider';
import { Hero } from '../components/home/Hero';
import { HowItWorks } from '../components/home/HowItWorks';
import { DISCOUNT_NOTE, ESTIMATE_APPROVAL_NOTE, BALLPARK_NOTE, GOOGLE_REVIEW_URL, HEAVY_MATERIAL_NOTE, ONSITE_QUOTE_NOTE, PHONE_DISPLAY, PHONE_SMS_HREF } from '../lib/contact';
import { formatPriceRange, SINGLE_ITEM_FROM, TRAILER_CUBIC_YARDS, VOLUME_ORDER, VOLUME_PRICING } from '../lib/pricing';
import { TOWN_GROUPS, TOWN_PAGES, townPath } from '../data/towns';
import {
  CLEANOUT_BAGS,
  CLEANOUT_TARPED_WILSONVILLE,
  CLEANOUT_TRAILER_WILSONVILLE,
  DRIVEWAY_AFTER,
  DRIVEWAY_BEFORE,
  SIDE_YARD_AFTER,
  SIDE_YARD_BEFORE,
  SIDE_YARD_CARRY_OUT,
  SIDE_YARD_LOADING,
  AFTER_REAL,
  BEFORE_REAL,
  OWNER_TANNER,
  TRUCK_SIGN,
  WOOD_DEBRIS_AFTER,
  WOOD_DEBRIS_BEFORE,
} from '../data/jobPhotos';

const VOLUME_ROWS = VOLUME_ORDER.map((key) => VOLUME_PRICING[key]);

const HAULS = [
  'Appliances',
  'Furniture',
  'Garage cleanouts',
  'House and estate cleanouts',
  'Yard debris',
  'Light demolition',
  'Hot tub removal',
  'Remodel leftovers',
];

export function HomePage() {
  return (
    <div>
      <SEOHead
        title="Bare Acre Hauling | Junk Removal and Light Demolition in Molalla, OR"
        description={`Veteran-owned junk removal and light demolition in Molalla, OR. Jobs start at $${SINGLE_ITEM_FROM}. Sheds, decks, cleanouts, and yard debris. Text a photo for a price. Call 503-874-3705.`}
        canonical="https://bareacrehauling.com/"
      />
      <ServiceSchema />
      <BreadcrumbSchema />
      <ReviewSchema />

      <Hero />
      <HowItWorks />
      <ReviewQuotes ids={HOME_REVIEW_IDS} heading="What customers said on Google" />

      <section id="demolition" className="bg-forest px-4 py-16 text-cream sm:px-6 lg:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-sm font-semibold text-[#E7E1D4]">Light demolition</p>
            <h2 className="mt-2 text-5xl text-cream sm:text-6xl">Sheds, decks, and tear-outs.</h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#E7E1D4]">
              Shed tear-down, deck removal, fence removal, interior tear-outs, playsets, gazebos, and hot tubs. Text photos for a price. Bigger projects get an onsite quote. You approve the price before we start. We tear it down, load it, haul it, and sweep up.
            </p>
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {['Carpet removal', 'Shed tear-down', 'Deck and fence removal', 'Interior demolition', 'Playsets and gazebos', 'Hot tub removal'].map((item) => (
                <li key={item} className="border-b border-cream/20 py-2 font-semibold">{item}</li>
              ))}
            </ul>
            <p className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
              <Link to="/demolition/" className="inline-flex min-h-11 items-center font-bold text-cream underline decoration-cream/40 underline-offset-4">
                See light demolition
              </Link>
              <Link to="/carpet-removal/" className="inline-flex min-h-11 items-center font-semibold text-[#E7E1D4] underline underline-offset-4">
                Carpet removal
              </Link>
              <Link to="/hot-tub-removal/" className="inline-flex min-h-11 items-center font-semibold text-[#E7E1D4] underline underline-offset-4">
                Hot tub removal
              </Link>
              <Link to="/cleanouts/" className="inline-flex min-h-11 items-center font-semibold text-[#E7E1D4] underline underline-offset-4">
                Garage and estate cleanouts
              </Link>
            </p>
          </div>
          <figure>
            <Photo
              {...TRUCK_SIGN}
              sizes="(min-width: 1024px) 32rem, 100vw"
              pictureClassName="block"
              className="aspect-[3/4] w-full object-cover"
            />
            <figcaption className="mt-2 text-sm text-[#E7E1D4]">
              Tanner&apos;s truck and trailer on a junk haul, with the sidewalk sign out.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="bg-cream" aria-labelledby="owner-heading">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[18rem_1fr] lg:gap-16 lg:py-24">
          <Photo
            {...OWNER_TANNER}
            sizes="(min-width: 1024px) 18rem, 20rem"
            pictureClassName="rise mx-auto w-full max-w-xs lg:max-w-none"
            className="aspect-[3/4] w-full object-cover object-[center_18%]"
          />
          <div>
            <h2 id="owner-heading" className="text-5xl text-forest sm:text-6xl">You deal with Tanner.</h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#3c3832]">
              Tanner Alderman owns Bare Acre Hauling in Molalla. He served in the U.S. military from 2015 to 2021. You text him. He prices the load. You approve it before anything is loaded.
            </p>
            <p className="mt-4 max-w-xl text-base font-semibold text-ink">{DISCOUNT_NOTE}</p>
            <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
              <Link to="/about/" className="inline-flex min-h-11 items-center font-semibold text-ember-deep underline decoration-ember/40 underline-offset-4">
                About Tanner
              </Link>
              <a
                href={GOOGLE_REVIEW_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center font-semibold text-ember-deep underline decoration-ember/40 underline-offset-4"
              >
                Leave us a Google review
              </a>
            </p>
          </div>
        </div>
      </section>

      <section id="before-after" className="bg-[#EFEADF] px-4 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="max-w-xl text-5xl text-forest sm:text-6xl">Before and after</h2>
          <p className="mt-3 max-w-xl text-lg text-[#3c3832]">Real jobs. Drag the bar.</p>
          <div className="mt-8 grid gap-10 lg:grid-cols-2">
            <BeforeAfterSlider
              caption="Driveway cleanout"
              before={BEFORE_REAL}
              after={AFTER_REAL}
            />
            <BeforeAfterSlider
              caption="Yard debris and scrap wood"
              aspectClassName="aspect-[3/4]"
              before={{
                avif: '/work/yard-cleanup-before-1200.avif',
                webp: '/work/yard-cleanup-before-1200.webp',
                jpg: '/work/yard-cleanup-before-600.jpg',
                avifSrcSet: '/work/yard-cleanup-before-600.avif 600w, /work/yard-cleanup-before-1200.avif 1200w',
                webpSrcSet: '/work/yard-cleanup-before-600.webp 600w, /work/yard-cleanup-before-1200.webp 1200w',
                jpgSrcSet: '/work/yard-cleanup-before-600.jpg 600w, /work/yard-cleanup-before-1200.jpg 1200w',
                alt: 'Pile of yard debris and scrap wood in front of a white truck and dump trailer',
                width: 1200,
                height: 1600,
                objectPosition: 'center 58%',
              }}
              after={{
                avif: '/work/yard-cleanup-after-1200.avif',
                webp: '/work/yard-cleanup-after-1200.webp',
                jpg: '/work/yard-cleanup-after-600.jpg',
                avifSrcSet: '/work/yard-cleanup-after-600.avif 600w, /work/yard-cleanup-after-1200.avif 1200w',
                webpSrcSet: '/work/yard-cleanup-after-600.webp 600w, /work/yard-cleanup-after-1200.webp 1200w',
                jpgSrcSet: '/work/yard-cleanup-after-600.jpg 600w, /work/yard-cleanup-after-1200.jpg 1200w',
                alt: 'Cleared field after a yard debris and scrap wood cleanup, with the trailer at the edge',
                width: 1200,
                height: 1600,
                objectPosition: 'center 62%',
              }}
            />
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
            <BeforeAfterSlider
              caption="Same spot. Scrap lumber and bags, then the lot cleared."
              aspectClassName="aspect-[3/4]"
              before={WOOD_DEBRIS_BEFORE}
              after={WOOD_DEBRIS_AFTER}
            />
          </div>
        </div>
      </section>

      <section id="recent-jobs" className="bg-cream px-4 py-16 sm:px-6 lg:py-24" aria-labelledby="recent-jobs-heading">
        <div className="mx-auto max-w-6xl">
          <h2 id="recent-jobs-heading" className="text-5xl text-forest sm:text-6xl">Recent jobs</h2>
          <p className="mt-3 max-w-xl text-lg text-[#3c3832]">
            Real hauls around the area.
          </p>
          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { photo: TRUCK_SIGN, caption: 'Truck, trailer, and sidewalk sign on a junk haul.' },
              { photo: DRIVEWAY_BEFORE, caption: 'Before. Bags, a pop-up canopy, a mattress pad, and a scooter at a circular driveway.' },
              { photo: DRIVEWAY_AFTER, caption: 'After. The same driveway, cleared.' },
              { photo: SIDE_YARD_BEFORE, caption: 'Before. A side yard with a box spring, headboard, grill, wheelbarrow, and boards.' },
              { photo: SIDE_YARD_LOADING, caption: 'Mid-job. The grill is by the gate and the trailer is loaded in the driveway.' },
              { photo: SIDE_YARD_CARRY_OUT, caption: 'Same side yard. A mattress carried out through the gate to the trailer.' },
              { photo: SIDE_YARD_AFTER, caption: 'After. The same side yard, cleared. The angle is a bit different.' },
              { photo: CLEANOUT_BAGS, caption: 'Bagged junk and household items along a house, before a cleanout.' },
              { photo: CLEANOUT_TARPED_WILSONVILLE, caption: 'Tarped junk pile in a Wilsonville side yard.' },
              { photo: CLEANOUT_TRAILER_WILSONVILLE, caption: 'Wilsonville cleanout loaded in the trailer.' },
            ].map((item) => (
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
          <p className="mt-6">
            <Link to="/cleanouts/" className="font-semibold text-ember-deep underline decoration-ember/40 underline-offset-4">
              Garage and estate cleanouts
            </Link>
          </p>
        </div>
      </section>

      <section id="services" className="bg-cream px-4 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <h2 className="text-5xl text-forest sm:text-6xl">What a load runs</h2>
            <p className="mt-4 text-lg leading-snug text-[#3c3832]">
              Jobs start at ${SINGLE_ITEM_FROM}. Household junk and yard debris use one price for each load size. Heavy debris gets a custom quote by text.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#3c3832]">
              We haul {HAULS.slice(0, -1).join(', ').toLowerCase()}, and {HAULS[HAULS.length - 1].toLowerCase()}. If it isn’t hazardous, ask. Tear-downs are priced from photos or an onsite quote, not from the table below.
            </p>
            <p className="mt-4">
              <Link to="/pricing/" className="font-semibold text-ember-deep underline decoration-ember/40 underline-offset-4">
                See junk removal pricing
              </Link>
            </p>
          </div>
          <div className="rise">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">Junk removal prices, one price per load size</caption>
              <thead>
                <tr className="border-b-2 border-forest text-sm font-semibold text-forest">
                  <th scope="col" className="py-3 pr-4 font-semibold">Load</th>
                  <th scope="col" className="py-3 font-semibold">Price</th>
                </tr>
              </thead>
              <tbody>
                {VOLUME_ROWS.map((row) => (
                  <tr key={row.label} className="border-b border-forest/15">
                    <th scope="row" className="py-3 pr-4 font-semibold">
                      {row.label}
                      <span className="mt-0.5 block text-sm font-normal text-[#5C564C]">{row.detail}</span>
                    </th>
                    <td className="py-3 align-top">{formatPriceRange(row)}</td>
                  </tr>
                ))}
                <tr>
                  <th scope="row" className="py-3 pr-4 font-semibold">
                    More than a full trailer
                    <span className="mt-0.5 block text-sm font-normal text-[#5C564C]">Over {TRAILER_CUBIC_YARDS} yards</span>
                  </th>
                  <td className="py-3 align-top">Onsite quote</td>
                </tr>
              </tbody>
            </table>
            <p className="mt-4 text-sm leading-relaxed text-[#3c3832]">{BALLPARK_NOTE} {ESTIMATE_APPROVAL_NOTE}</p>
            <p className="mt-2 text-sm leading-relaxed text-[#3c3832]">{HEAVY_MATERIAL_NOTE}</p>
            <p className="mt-2 text-sm leading-relaxed text-[#3c3832]">{ONSITE_QUOTE_NOTE}</p>
            <p className="mt-2 text-sm font-semibold text-ink">{DISCOUNT_NOTE}</p>
          </div>
        </div>
      </section>

      <section id="areas" className="border-t border-forest/15 bg-cream px-4 py-16 sm:px-6 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-5xl text-forest">Around Molalla</h2>
            <Link to="/service-areas/" className="font-semibold text-ember-deep underline decoration-ember/40 underline-offset-4">
              All service areas
            </Link>
          </div>
          <div className="mt-10 space-y-8">
            {TOWN_GROUPS.map((group) => (
              <div key={group.id}>
                <h3 className="text-sm font-semibold text-[#5C564C]">{group.title}</h3>
                <ul className="mt-2 grid grid-cols-2 gap-x-4 sm:grid-cols-3 lg:grid-cols-4">
                  {TOWN_PAGES.filter((town) => town.group === group.id).map((town) => (
                    <li key={town.slug}>
                      <Link
                        to={townPath(town.slug)}
                        className="flex min-h-11 items-center text-base font-semibold text-forest hover:text-ember-deep"
                      >
                        {town.pickerName}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FAQ preview />

      <section id="contact" className="bg-forest px-4 py-16 text-cream sm:px-6 lg:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">
          <div>
            <h2 className="text-5xl text-cream sm:text-7xl">Get a price by text</h2>
            <p className="mt-4 max-w-xl text-lg text-[#E7E1D4]">
              Send a photo to {PHONE_DISPLAY}. You approve the price before we load.
            </p>
            <p className="mt-3 max-w-xl text-base font-semibold text-[#F3E2C4]">{DISCOUNT_NOTE}</p>
          </div>
          <div className="w-full max-w-md">
            <div className="bg-cream px-4 py-4 text-ink">
              <p className="text-xs font-semibold text-[#5C564C]">Text message</p>
              <p className="mt-2 text-lg leading-snug">
                Hi, I&apos;ve got an old couch and 6 bags of yard debris in Canby, here&apos;s a pic
              </p>
            </div>
            <div className="mt-4 flex flex-col items-start gap-3">
              <a
                href={PHONE_SMS_HREF}
                className="inline-flex min-h-12 items-center justify-center gap-2 bg-ember px-5 text-lg font-bold text-white hover:bg-ember-deep"
              >
                <MessageSquare className="h-5 w-5" aria-hidden="true" />
                Text a photo for a price
              </a>
              <Link
                to="/booking/"
                className="inline-flex min-h-11 items-center text-sm font-semibold text-cream underline decoration-cream/50 underline-offset-4"
              >
                Prefer a form? Request a quote
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

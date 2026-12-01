import { Link } from 'react-router-dom';
import { MessageSquare } from 'lucide-react';
import { FAQ } from '../components/FAQ';
import { FAQSchema } from '../components/FAQSchema';
import { SEOHead } from '../components/SEOHead';
import { ServiceSchema } from '../components/ServiceSchema';
import { ReviewSchema } from '../components/ReviewSchema';
import { BreadcrumbSchema } from '../components/BreadcrumbSchema';
import { Photo } from '../components/Photo';
import { BeforeAfterSlider } from '../components/home/BeforeAfterSlider';
import { Hero } from '../components/home/Hero';
import { HowItWorks } from '../components/home/HowItWorks';
import { LoadBuilder } from '../components/home/LoadBuilder';
import { DISCOUNT_NOTE, ESTIMATE_APPROVAL_NOTE, BALLPARK_NOTE, GOOGLE_REVIEW_URL, JOBBER_REQUEST_URL, PHONE_DISPLAY } from '../lib/contact';
import { CLEANOUT_SPECIAL_PRICE, SINGLE_ITEM_FROM, VOLUME_PRICING } from '../lib/pricing';
import { TOWN_GROUPS, TOWN_PAGES, townPath } from '../data/towns';

const EXAMPLE_SMS_HREF = `sms:5038743705?&body=${encodeURIComponent("Hi, I've got an old couch and 6 bags of yard debris in Canby, here's a pic")}`;

const VOLUME_ROWS = (Object.keys(VOLUME_PRICING) as Array<keyof typeof VOLUME_PRICING>).map((key) => VOLUME_PRICING[key]);

const HAULS = [
  'Appliances',
  'Furniture',
  'Garage cleanouts',
  'House and estate cleanouts',
  'Yard debris',
  'Remodel leftovers',
];

export function HomePage() {
  return (
    <div>
      <SEOHead
        title="Bare Acre Hauling | Junk Removal in Molalla, OR"
        description="Veteran-owned junk removal in Molalla, OR. Text a photo for a quote. Jobs start at $150. You approve the price before we load. Open 7:00 AM to 7:00 PM every day. Call 503-874-3705."
        canonical="https://bareacrehauling.com/"
      />
      <FAQSchema />
      <ServiceSchema />
      <ReviewSchema />
      <BreadcrumbSchema />

      <Hero />
      <LoadBuilder />
      <HowItWorks />

      <section className="bg-cream" aria-labelledby="owner-heading">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[18rem_1fr] lg:gap-16 lg:py-24">
          <Photo
            webp="/owner-tanner.webp"
            jpg="/owner-tanner.jpg"
            alt="Tanner Alderman, owner of Bare Acre Hauling, standing by the dump trailer"
            width={600}
            height={1056}
            pictureClassName="rise mx-auto w-full max-w-xs lg:max-w-none"
            className="aspect-[3/4] w-full object-cover object-[center_18%]"
          />
          <div>
            <h2 id="owner-heading" className="text-5xl text-forest sm:text-6xl">You deal with Tanner.</h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#3c3832]">
              Tanner Alderman owns Bare Acre Hauling in Molalla. He served in the U.S. military from 2015 to 2021. You text him. He prices the load. You approve it before anything is loaded.
            </p>
            <p className="mt-4 max-w-xl text-base font-semibold text-ink">{DISCOUNT_NOTE}</p>
            <p className="mt-4">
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
            <BeforeAfterSlider
              caption="Yard debris and scrap wood"
              before={{
                webp: '/work/yard-cleanup-before-1200.webp',
                jpg: '/work/yard-cleanup-before-600.jpg',
                webpSrcSet: '/work/yard-cleanup-before-600.webp 600w, /work/yard-cleanup-before-1200.webp 1200w',
                jpgSrcSet: '/work/yard-cleanup-before-600.jpg 600w, /work/yard-cleanup-before-1200.jpg 1200w',
                alt: 'Pile of yard debris and scrap wood in front of a white truck and dump trailer',
                width: 1200,
                height: 1600,
                objectPosition: 'center 58%',
              }}
              after={{
                webp: '/work/yard-cleanup-after-1200.webp',
                jpg: '/work/yard-cleanup-after-600.jpg',
                webpSrcSet: '/work/yard-cleanup-after-600.webp 600w, /work/yard-cleanup-after-1200.webp 1200w',
                jpgSrcSet: '/work/yard-cleanup-after-600.jpg 600w, /work/yard-cleanup-after-1200.jpg 1200w',
                alt: 'Cleared field after a yard debris and scrap wood cleanup, with the trailer at the edge',
                width: 1200,
                height: 1600,
                objectPosition: 'center 62%',
              }}
            />
          </div>
        </div>
      </section>

      <section id="services" className="bg-cream px-4 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <h2 className="text-5xl text-forest sm:text-6xl">What a load runs</h2>
            <p className="mt-4 text-lg leading-snug text-[#3c3832]">
              Single items from ${SINGLE_ITEM_FROM}. The other numbers are the same brackets as the booking form.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#3c3832]">
              We haul {HAULS.slice(0, -1).join(', ').toLowerCase()}, and {HAULS[HAULS.length - 1].toLowerCase()}. If it isn’t hazardous, ask.
            </p>
            <p className="mt-4">
              <Link to="/pricing" className="font-semibold text-ember-deep underline decoration-ember/40 underline-offset-4">
                Open the pricing calculator
              </Link>
            </p>
          </div>
          <div className="rise">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">Junk removal estimates from the booking form</caption>
              <thead>
                <tr className="border-b-2 border-forest text-sm font-semibold text-forest">
                  <th scope="col" className="py-3 pr-4 font-semibold">Load</th>
                  <th scope="col" className="py-3 font-semibold">Estimate</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-forest/15">
                  <th scope="row" className="py-3 pr-4 font-semibold">Single item</th>
                  <td className="py-3">from ${SINGLE_ITEM_FROM}</td>
                </tr>
                {VOLUME_ROWS.map((row) => (
                  <tr key={row.label} className="border-b border-forest/15">
                    <th scope="row" className="py-3 pr-4 font-semibold">
                      {row.label}
                      <span className="mt-0.5 block text-sm font-normal text-[#5C564C]">{row.detail}</span>
                    </th>
                    <td className="py-3 align-top">from ${row.min}</td>
                  </tr>
                ))}
                <tr>
                  <th scope="row" className="py-3 pr-4 font-semibold">
                    Cleanout special
                    <span className="mt-0.5 block text-sm font-normal text-[#5C564C]">Full load</span>
                  </th>
                  <td className="py-3 align-top">${CLEANOUT_SPECIAL_PRICE}</td>
                </tr>
              </tbody>
            </table>
            <p className="mt-4 text-sm leading-relaxed text-[#3c3832]">{BALLPARK_NOTE} {ESTIMATE_APPROVAL_NOTE}</p>
            <p className="mt-2 text-sm font-semibold text-ink">{DISCOUNT_NOTE}</p>
          </div>
        </div>
      </section>

      <section id="areas" className="border-t border-forest/15 bg-cream px-4 py-16 sm:px-6 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-5xl text-forest">Around Molalla</h2>
            <Link to="/service-areas" className="font-semibold text-ember-deep underline decoration-ember/40 underline-offset-4">
              All service areas
            </Link>
          </div>
          <div className="mt-8 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {TOWN_GROUPS.map((group) => (
              <div key={group.id}>
                <h3 className="text-sm font-semibold text-[#5C564C]">{group.title}</h3>
                <ul className="mt-2">
                  {TOWN_PAGES.filter((town) => town.group === group.id).map((town) => (
                    <li key={town.slug}>
                      <Link
                        to={townPath(town.slug)}
                        className="flex min-h-11 items-center text-lg font-semibold text-forest hover:text-ember-deep"
                      >
                        {town.city}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FAQ />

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
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <a
                href={EXAMPLE_SMS_HREF}
                className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 bg-ember px-5 text-lg font-bold text-white hover:bg-ember-deep"
              >
                <MessageSquare className="h-5 w-5" aria-hidden="true" />
                Text a photo
              </a>
              <a
                href={JOBBER_REQUEST_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 flex-1 items-center justify-center border border-cream px-5 text-lg font-bold text-cream hover:bg-cream hover:text-forest"
              >
                Book online
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

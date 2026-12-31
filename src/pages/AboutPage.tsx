import { Link } from 'react-router-dom';
import { SEOHead } from '../components/SEOHead';
import { Photo } from '../components/Photo';
import { OWNER_ABOUT } from '../data/jobPhotos';
import { ESTIMATE_APPROVAL_NOTE, PHONE_DISPLAY, PHONE_SMS_HREF, PHONE_TEL_HREF } from '../lib/contact';
import { canonicalUrl } from '../lib/paths';

export function AboutPage() {
  return (
    <>
      <SEOHead
        title="About Tanner Alderman | Bare Acre Hauling | Molalla, OR"
        description="Bare Acre Hauling is veteran-owned and based in Molalla. Tanner Alderman served in the military from 2015 to 2021. You deal directly with him, and you approve the price before we load."
        canonical={canonicalUrl('/about')}
        keywords="about Bare Acre Hauling, Tanner Alderman, veteran owned junk removal Molalla"
      />
      <article className="bg-cream text-ink">
        <div className="bg-forest px-4 py-12 text-cream sm:px-6">
          <div className="mx-auto max-w-3xl">
            <p className="text-sm font-semibold text-[#E7E1D4]">Veteran-owned · Molalla, OR</p>
            <h1 className="mt-2 text-5xl text-cream sm:text-6xl">About Bare Acre Hauling</h1>
            <p className="mt-4 text-lg text-[#E7E1D4]">
              You deal directly with Tanner. Fully insured. You approve the price before we load.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[18rem_1fr] lg:py-16">
          <Photo
            {...OWNER_ABOUT}
            sizes="(min-width: 1024px) 18rem, 20rem"
            pictureClassName="mx-auto block w-full max-w-xs"
            className="aspect-[3/4] w-full object-cover object-[center_18%]"
            loading="eager"
            fetchPriority="high"
          />
          <div>
            <h2 className="text-4xl text-forest">Tanner Alderman</h2>
            <p className="mt-4 text-lg leading-relaxed text-[#3c3832]">
              Tanner owns and runs Bare Acre Hauling in Molalla. He served in the U.S. military from 2015 to 2021. The business is veteran-owned.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-[#3c3832]">
              When you call or text, you deal directly with Tanner. He prices the job, and the crew does the haul.
            </p>
            <ul className="mt-6 border-t border-forest/15">
              <li className="border-b border-forest/15 py-3 font-semibold">Veteran-owned. Military service 2015–2021.</li>
              <li className="border-b border-forest/15 py-3 font-semibold">You deal directly with Tanner.</li>
              <li className="border-b border-forest/15 py-3 font-semibold">Fully insured.</li>
              <li className="border-b border-forest/15 py-3 font-semibold">{ESTIMATE_APPROVAL_NOTE}</li>
            </ul>
            <p className="mt-6 text-[#3c3832]">
              Hours are 7:00 AM to 7:00 PM. Call or text {PHONE_DISPLAY}.
            </p>
            <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
              <a href={PHONE_TEL_HREF} className="inline-flex min-h-11 items-center font-bold text-forest">
                Call {PHONE_DISPLAY}
              </a>
              <a href={PHONE_SMS_HREF} className="inline-flex min-h-11 items-center font-semibold text-ember-deep underline underline-offset-4">
                Text a photo for a price
              </a>
              <Link to="/reviews/" className="inline-flex min-h-11 items-center font-semibold text-ember-deep underline underline-offset-4">
                Read Google reviews
              </Link>
            </p>
          </div>
        </div>
      </article>
    </>
  );
}

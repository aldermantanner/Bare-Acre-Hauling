import { Link } from 'react-router-dom';
import { SEOHead } from '../components/SEOHead';
import { QuoteActions } from '../components/QuoteActions';
import { HoursNote } from '../components/HoursNote';
import { TOWN_GROUPS, TOWN_PAGES, townPath } from '../data/towns';
import { MINIMUM_PRICE_NOTE } from '../lib/contact';
import { SINGLE_ITEM_FROM } from '../lib/pricing';

export function ServiceAreasPage() {
  return (
    <>
      <SEOHead
        title="Service Areas | Junk Removal from Molalla | Bare Acre Hauling"
        description={`Bare Acre Hauling is based in Molalla, OR and hauls junk in Clackamas County, Marion County, plus Tigard, Tualatin, and Newberg. Jobs start at $${SINGLE_ITEM_FROM}. Text a photo.`}
        canonical="https://bareacrehauling.com/service-areas"
        keywords="junk removal Molalla, junk removal service area, Clackamas County junk removal, Marion County junk removal"
      />
      <div className="bg-forest px-4 py-14 text-cream sm:px-6">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm font-semibold text-[#E7E1D4]">Based in Molalla</p>
          <h1 className="mt-2 text-5xl text-cream sm:text-6xl">Towns we haul in</h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#E7E1D4]">
            We're based in Molalla and we haul in the Clackamas County and Marion County towns below, plus Tigard, Tualatin, and Newberg. Junk, yard debris, cleanouts, and light demolition. Text a photo of what you've got and we'll send a price.
          </p>
          <p className="mt-4 font-semibold">{MINIMUM_PRICE_NOTE}</p>
          <div className="mt-6">
            <QuoteActions tone="on-dark" appearance="premium" />
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        {TOWN_GROUPS.map((group) => {
          const towns = TOWN_PAGES.filter((town) => town.group === group.id);
          return (
            <section key={group.id} className="mb-12">
              <h2 className="text-4xl text-forest">{group.title}</h2>
              <p className="mt-2 text-[#5C564C]">{group.note}</p>
              <ul className="mt-3 grid grid-cols-1 border-t border-forest/15 sm:grid-cols-2 lg:grid-cols-3">
                {towns.map((town) => (
                  <li key={town.slug} className="border-b border-forest/15 sm:pr-4">
                    <Link
                      to={townPath(town.slug)}
                      className="flex min-h-12 items-center text-lg font-semibold text-ink hover:text-ember-deep"
                    >
                      {town.pickerName}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
        <HoursNote />
        <p className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
          <Link to="/pricing/" className="font-semibold text-ember-deep underline decoration-ember/40 underline-offset-4">
            See junk removal pricing
          </Link>
          <Link to="/demolition/" className="font-semibold text-ember-deep underline decoration-ember/40 underline-offset-4">
            Light demolition
          </Link>
          <Link to="/cleanouts/" className="font-semibold text-ember-deep underline decoration-ember/40 underline-offset-4">
            Cleanouts
          </Link>
        </p>
      </div>
    </>
  );
}

import { Truck, Star, Shield, Clock, Trash2 } from 'lucide-react';
import { QuoteActions } from './QuoteActions';
import { HoursNote } from './HoursNote';
import { DISCOUNT_NOTE, MINIMUM_PRICE_NOTE, QUOTE_REQUESTS_ANYTIME } from '../lib/contact';
import { SINGLE_ITEM_FROM } from '../lib/pricing';

export function AdCampaign() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <div className="mb-6 inline-flex items-center gap-2 bg-forest px-4 py-2 font-semibold text-cream">
            <Star className="h-5 w-5" />
            Veteran Owned & Operated
          </div>
          <h1 className="mb-6 text-5xl leading-tight text-forest md:text-6xl">
            Need Junk Hauled?<br />
            <span className="text-ember">We Haul It Away</span>
          </h1>
          <p className="mx-auto mb-8 max-w-3xl text-2xl text-[#3c3832]">
            {MINIMUM_PRICE_NOTE} Serving Molalla and surrounding areas.
          </p>
          <div className="mb-6 flex justify-center">
            <QuoteActions tone="on-light" align="center" appearance="premium" />
          </div>
          <p className="text-lg text-[#3c3832]">
            {DISCOUNT_NOTE}
          </p>
        </div>

        <div className="mb-16 grid gap-6 md:grid-cols-3">
          <div className="border border-forest/20 bg-cream-deep p-8">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center bg-forest">
              <Clock className="h-8 w-8 text-cream" />
            </div>
            <h3 className="mb-3 text-center text-2xl font-bold text-forest">We Schedule</h3>
            <p className="text-center text-lg text-[#3c3832]">
              We schedule as soon as we can. Text a photo for a quick price.
            </p>
          </div>
          <div className="border border-forest/20 bg-cream-deep p-8">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center bg-forest">
              <Shield className="h-8 w-8 text-cream" />
            </div>
            <h3 className="mb-3 text-center text-2xl font-bold text-forest">We Do It All</h3>
            <p className="text-center text-lg text-[#3c3832]">
              You don't lift a finger — our crew handles all the loading and hauling
            </p>
          </div>
          <div className="border border-forest/20 bg-cream-deep p-8">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center bg-forest">
              <Star className="h-8 w-8 text-cream" />
            </div>
            <h3 className="mb-3 text-center text-2xl font-bold text-forest">Local & Trusted</h3>
            <p className="text-center text-lg text-[#3c3832]">
              Veteran owned business serving the Molalla community
            </p>
          </div>
        </div>

        <div className="mb-16 overflow-hidden border border-forest/20">
          <div className="bg-forest px-8 py-8 text-center text-cream">
            <h2 className="mb-2 text-4xl">What We Haul</h2>
            <p className="text-xl text-[#E7E1D4]">If it's not hazardous, we probably take it</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Trash2, title: 'General Junk', desc: 'Furniture, clutter, household items' },
              { icon: Truck, title: 'Appliances', desc: 'Fridges, washers, dryers, stoves' },
              { icon: Trash2, title: 'Yard Waste', desc: 'Brush, branches, yard debris' },
              { icon: Truck, title: 'Estate Cleanouts', desc: 'Full house, garage, hoarder cleanouts' },
            ].map((service, i) => (
              <div key={i} className="border-b border-forest/15 p-8 text-center md:border-b-0 md:border-r last:border-r-0">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center bg-forest">
                  <service.icon className="h-7 w-7 text-cream" />
                </div>
                <h3 className="mb-2 text-lg font-bold text-forest">{service.title}</h3>
                <p className="text-sm text-[#3c3832]">{service.desc}</p>
              </div>
            ))}
          </div>
          <div className="flex justify-center bg-cream-deep p-8">
            <QuoteActions tone="on-light" align="center" appearance="premium" />
          </div>
        </div>

        <div className="bg-forest p-8 text-center text-cream sm:p-12">
          <h2 className="mb-4 text-4xl">Why Customers Choose Us</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-4">
            <div>
              <div className="mb-2 font-display text-5xl text-[#E7B089]">Local</div>
              <p className="text-xl text-[#E7E1D4]">Veteran-owned</p>
            </div>
            <div>
              <div className="mb-2 font-display text-5xl text-[#E7B089]">Molalla</div>
              <p className="text-xl text-[#E7E1D4]">Out of Molalla, OR</p>
            </div>
            <div>
              <div className="mb-2 font-display text-5xl text-[#E7B089]">${SINGLE_ITEM_FROM}</div>
              <p className="text-xl text-[#E7E1D4]">Jobs start at ${SINGLE_ITEM_FROM}</p>
            </div>
            <div>
              <div className="mb-2 font-display text-3xl text-[#E7B089] md:text-4xl">7:00 AM–7:00 PM</div>
              <p className="text-xl text-[#E7E1D4]">Every day</p>
            </div>
          </div>
          <div className="mx-auto mt-8 max-w-xl text-[#E7E1D4]">
            <HoursNote tone="on-dark" />
            <p className="mt-3 text-lg">{QUOTE_REQUESTS_ANYTIME}</p>
          </div>
        </div>

        <div className="mt-16 text-center">
          <h2 className="mb-6 text-4xl text-forest">Ready to Get Started?</h2>
          <p className="mb-8 text-2xl text-[#3c3832]">
            {DISCOUNT_NOTE}
          </p>
          <div className="flex justify-center">
            <QuoteActions tone="on-light" align="center" appearance="premium" />
          </div>
          <p className="mt-6 text-lg text-[#3c3832]">
            Serving Molalla, Canby, Oregon City, Woodburn, Silverton, Salem, Keizer & surrounding areas
          </p>
        </div>
      </div>
    </div>
  );
}

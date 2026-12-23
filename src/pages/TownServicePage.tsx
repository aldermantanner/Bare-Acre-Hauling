import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { SEOHead } from '../components/SEOHead';
import { Photo } from '../components/Photo';
import { QuoteActions } from '../components/QuoteActions';
import { HoursNote } from '../components/HoursNote';
import { GoogleRatingBadge } from '../components/GoogleRatingBadge';
import { demolitionNote } from '../data/demolitionNotes';
import { OWNER_TANNER } from '../data/jobPhotos';
import { townBySlug, townMetaDescription, townPath, townSeoTitle, type TownPage } from '../data/towns';
import { BUSINESS_DAYS, DISCOUNT_NOTE, ESTIMATE_APPROVAL_NOTE, HEAVY_MATERIAL_NOTE, MINIMUM_PRICE_NOTE, ONSITE_QUOTE_NOTE, YOUTUBE_URL } from '../lib/contact';
import { canonicalUrl } from '../lib/paths';
import { SINGLE_ITEM_FROM } from '../lib/pricing';

const HAULS: { label: string; to?: string }[] = [
  { label: 'Furniture removal', to: '/furniture-removal' },
  { label: 'Appliance removal', to: '/appliance-removal' },
  { label: 'Mattress removal', to: '/mattress-removal' },
  { label: 'Yard debris', to: '/yard-debris' },
  { label: 'Garage and estate cleanouts', to: '/cleanouts' },
  { label: 'Light demolition', to: '/demolition' },
  { label: 'Carpet removal', to: '/carpet-removal' },
  { label: 'Hot tub removal', to: '/hot-tub-removal' },
  { label: 'Construction and remodel debris' },
];

function townFaqs(city: string) {
  return [
    {
      question: `How much does junk removal in ${city} cost?`,
      answer: `Jobs start at $${SINGLE_ITEM_FROM}. Text a photo for a price. ${ESTIMATE_APPROVAL_NOTE}`,
    },
    {
      question: `How do I get a price in ${city}?`,
      answer: `Text a photo of what you need hauled. ${ESTIMATE_APPROVAL_NOTE}`,
    },
    {
      question: `What if the ${city} job is bigger than one load?`,
      answer: `${ONSITE_QUOTE_NOTE} ${ESTIMATE_APPROVAL_NOTE}`,
    },
    {
      question: 'Who gets 10% off?',
      answer: DISCOUNT_NOTE,
    },
    {
      question: `Do you do demolition in ${city}?`,
      answer: `Yes. Light demolition in ${city} includes shed tear-down, deck removal, fence removal, interior tear-outs, playsets, gazebos, and hot tubs. Text photos for a price. Bigger projects get an onsite quote. You approve the price before we start.`,
    },
  ];
}

function useTownSchema(town: TownPage) {
  useEffect(() => {
    const id = 'town-service-schema';
    document.getElementById(id)?.remove();
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: town.h1,
      serviceType: 'Junk Removal',
      url: canonicalUrl(`/${town.slug}`),
        areaServed: {
          '@type': town.placeType,
          name: town.city,
          containedInPlace: { '@type': 'State', name: 'Oregon' },
        },
      provider: {
        '@type': 'LocalBusiness',
        '@id': 'https://bareacrehauling.com',
        name: 'Bare Acre Hauling',
        telephone: '+15038743705',
        url: 'https://bareacrehauling.com',
        image: 'https://bareacrehauling.com/og-image.jpg',
        priceRange: '$$',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Molalla',
          addressRegion: 'OR',
          postalCode: '97038',
          addressCountry: 'US',
        },
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: [...BUSINESS_DAYS],
          opens: '07:00',
          closes: '19:00',
        },
        areaServed: {
          '@type': town.placeType,
          name: town.city,
        },
        sameAs: [YOUTUBE_URL],
      },
      offers: {
        '@type': 'Offer',
        price: String(SINGLE_ITEM_FROM),
        priceCurrency: 'USD',
        description: MINIMUM_PRICE_NOTE,
      },
    };
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = id;
    script.text = JSON.stringify(schema);
    document.head.appendChild(script);

    const faqId = 'town-faq-schema';
    document.getElementById(faqId)?.remove();
    const faqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: townFaqs(town.city).map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    };
    const faqScript = document.createElement('script');
    faqScript.type = 'application/ld+json';
    faqScript.id = faqId;
    faqScript.text = JSON.stringify(faqSchema);
    document.head.appendChild(faqScript);

    return () => {
      document.getElementById(id)?.remove();
      document.getElementById(faqId)?.remove();
    };
  }, [town]);
}

export function TownServicePage({ town }: { town: TownPage }) {
  useTownSchema(town);
  const nearby = town.nearby
    .map((slug) => townBySlug(slug))
    .filter((page): page is TownPage => Boolean(page));

  return (
    <>
      <SEOHead
        title={townSeoTitle(town.city)}
        description={townMetaDescription(town.city)}
        canonical={canonicalUrl(`/${town.slug}`)}
        keywords={`junk removal ${town.city}, shed removal ${town.city}, deck removal ${town.city}, hot tub removal ${town.city}, garage cleanout ${town.city}, Bare Acre Hauling`}
      />
      <article>
        <div className="bg-forest text-cream">
          <div className="mx-auto grid max-w-6xl lg:grid-cols-[1.15fr_0.85fr]">
            <div className="relative h-[42vh] min-h-[14rem] max-h-[28rem] lg:h-auto lg:max-h-none lg:min-h-[32rem]">
              <Photo
                webp={town.hero.webp}
                jpg={town.hero.jpg}
                sizes="(min-width: 1024px) 55vw, 100vw"
                alt={town.hero.alt}
                width={town.hero.width}
                height={town.hero.height}
                pictureClassName="absolute inset-0"
                className="h-full w-full object-cover"
                objectPosition={town.hero.objectPosition}
                loading="eager"
                fetchPriority="high"
              />
            </div>
            <div className="flex flex-col justify-center px-4 py-8 sm:px-8 lg:py-12">
              <p className="text-sm font-semibold text-[#E7E1D4]">Veteran-owned · Based in Molalla · {town.county}</p>
              <h1 className="mt-2 text-4xl text-cream sm:text-5xl">{town.h1}</h1>
              <p className="mt-4 font-semibold text-cream">{MINIMUM_PRICE_NOTE}</p>
              <GoogleRatingBadge tone="on-dark" className="mt-2" />
              <div className="mt-4">
                <QuoteActions tone="on-dark" appearance="premium" />
              </div>
              <p className="mt-4 text-base leading-relaxed text-[#E7E1D4]">{town.lead}</p>
              <p className="mt-2">
                <Link to="/pricing" className="inline-flex min-h-11 items-center text-sm font-semibold text-cream underline underline-offset-4">
                  See junk removal pricing
                </Link>
              </p>
            </div>
          </div>
        </div>

        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,40rem)_16rem] lg:py-16">
          <div>
            <p className="text-lg leading-relaxed text-[#3c3832]">{town.detail}</p>
            <h2 className="mt-10 text-3xl text-forest">What we haul in {town.city}</h2>
            <ul className="mt-4 border-t border-forest/15">
              {HAULS.map((item) => (
                <li key={item.label} className="border-b border-forest/15 py-3 font-semibold text-ink">
                  {item.to ? (
                    <Link to={item.to} className="hover:text-ember-deep">{item.label}</Link>
                  ) : (
                    item.label
                  )}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm leading-relaxed text-[#3c3832]">{HEAVY_MATERIAL_NOTE}</p>
            <h2 className="mt-10 text-3xl text-forest">Light demolition in {town.city}</h2>
            <p className="mt-3 text-lg leading-relaxed text-[#3c3832]">{demolitionNote(town.slug, town.city)}</p>
            <p className="mt-3 text-[#3c3832]">
              Sheds, decks, fences, interior tear-outs, playsets, gazebos, and hot tubs. Text photos. You approve the price before we start. Tear-downs are priced from photos or an onsite quote, not from the junk trailer tiers.
            </p>
            <p className="mt-3">
              <Link to="/demolition" className="font-semibold text-ember-deep underline underline-offset-4">
                Light demolition
              </Link>
            </p>
            <figure className="mt-8">
              <Photo
                webp="/work/yard-cleanup-before-1200.webp"
                jpg="/work/yard-cleanup-before-1200.jpg"
                avif="/work/yard-cleanup-before-1200.avif"
                webpSrcSet="/work/yard-cleanup-before-600.webp 600w, /work/yard-cleanup-before-1200.webp 1200w"
                avifSrcSet="/work/yard-cleanup-before-600.avif 600w, /work/yard-cleanup-before-1200.avif 1200w"
                jpgSrcSet="/work/yard-cleanup-before-600.jpg 600w, /work/yard-cleanup-before-1200.jpg 1200w"
                sizes="(min-width: 768px) 28rem, 100vw"
                alt="Pile of yard debris and scrap wood in front of a white truck and dump trailer"
                width={1200}
                height={1600}
                pictureClassName="block w-full max-w-md"
                className="aspect-[3/4] w-full object-cover"
                loading="lazy"
              />
              <figcaption className="mt-2 text-sm text-[#5C564C]">Yard debris and scrap wood</figcaption>
            </figure>
            <h2 className="mt-10 text-3xl text-forest">Questions about {town.city}</h2>
            <div className="mt-4 border-t border-forest/15">
              {townFaqs(town.city).map((item) => (
                <details key={item.question} className="border-b border-forest/15 py-3">
                  <summary className="cursor-pointer text-lg font-semibold text-ink">{item.question}</summary>
                  <p className="mt-2 text-[#3c3832]">{item.answer}</p>
                </details>
              ))}
            </div>
            {town.slug === 'junk-removal-molalla' && (
              <figure className="mt-8">
                <Photo
                  webp="/images/bare-acre-local-junk-hauling.webp"
                  jpg="/images/bare-acre-local-junk-hauling.jpg"
                  avif="/images/bare-acre-local-junk-hauling.avif"
                  sizes="(min-width: 768px) 28rem, 100vw"
                  alt="Tanner Alderman and a customer standing beside a loaded Bare Acre Hauling trailer, with banners reading Local Junk Hauling and Call 503-874-3705 for Molalla, Clackamas and Marion County"
                  width={1080}
                  height={1350}
                  pictureClassName="block w-full max-w-md"
                  className="h-auto w-full"
                  loading="lazy"
                />
              </figure>
            )}
            {nearby.length > 0 && (
              <p className="mt-8 text-[#3c3832]">
                Nearby:{' '}
                {nearby.map((page, index) => (
                  <span key={page.slug}>
                    {index > 0 && (index === nearby.length - 1 ? ', and ' : ', ')}
                    <Link to={townPath(page.slug)} className="font-semibold text-ember-deep hover:text-forest">
                      {page.city}
                    </Link>
                  </span>
                ))}
                .
              </p>
            )}
            <p className="mt-4">
              <Link to="/service-areas" className="font-semibold text-forest underline underline-offset-4">
                All towns we cover
              </Link>
            </p>
            <p className="mt-3">
              <Link to="/" className="font-semibold text-[#5C564C] underline underline-offset-4">
                Bare Acre Hauling home
              </Link>
            </p>
          </div>
          <aside className="lg:pt-1">
            <Photo
              {...OWNER_TANNER}
              sizes="7rem"
              pictureClassName="block w-28"
              className="aspect-[3/4] w-28 object-cover object-[center_16%]"
              loading="lazy"
            />
            <p className="mt-3 text-[#3c3832]">
              Tanner Alderman owns Bare Acre Hauling in Molalla. You deal directly with him.
            </p>
            <div className="mt-6">
              <HoursNote />
            </div>
          </aside>
        </div>
      </article>
    </>
  );
}

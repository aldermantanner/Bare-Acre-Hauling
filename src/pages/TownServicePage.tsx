import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { SEOHead } from '../components/SEOHead';
import { Photo } from '../components/Photo';
import { QuoteActions } from '../components/QuoteActions';
import { HoursNote } from '../components/HoursNote';
import { townBySlug, townPath, type TownPage } from '../data/towns';
import { BUSINESS_DAYS, MINIMUM_PRICE_NOTE } from '../lib/contact';
import { SINGLE_ITEM_FROM } from '../lib/pricing';

function useTownSchema(town: TownPage) {
  useEffect(() => {
    const id = 'town-service-schema';
    document.getElementById(id)?.remove();
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: town.h1,
      serviceType: 'Junk Removal',
      url: `https://bareacrehauling.com/${town.slug}`,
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
    return () => {
      document.getElementById(id)?.remove();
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
        title={town.title}
        description={town.description}
        canonical={`https://bareacrehauling.com/${town.slug}`}
        keywords={`junk removal ${town.city}, junk removal ${town.city} OR, ${town.city} junk hauling, Bare Acre Hauling`}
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
              <p className="text-sm font-semibold text-[#E7E1D4]">Veteran-owned · Based in Molalla</p>
              <h1 className="mt-2 text-4xl text-cream sm:text-5xl">{town.h1}</h1>
              <p className="mt-4 font-semibold text-cream">{MINIMUM_PRICE_NOTE}</p>
              <div className="mt-4">
                <QuoteActions tone="on-dark" appearance="premium" />
              </div>
              <p className="mt-4 text-base leading-relaxed text-[#E7E1D4]">{town.lead}</p>
              <p className="mt-2">
                <Link to="/pricing" className="inline-flex min-h-11 items-center text-sm font-semibold text-cream underline underline-offset-4">
                  See the pricing calculator
                </Link>
              </p>
            </div>
          </div>
        </div>

        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,40rem)_16rem] lg:py-16">
          <div>
            <p className="text-lg leading-relaxed text-[#3c3832]">{town.detail}</p>
            {town.slug === 'junk-removal-molalla' && (
              <figure className="mt-8">
                <img
                  src="/images/bare-acre-local-junk-hauling.jpg"
                  alt="Tanner Alderman and a customer standing beside a loaded Bare Acre Hauling trailer, with banners reading Local Junk Hauling and Call 503-874-3705 for Molalla, Clackamas and Marion County"
                  width={1080}
                  height={1350}
                  className="w-full max-w-md"
                  loading="lazy"
                  decoding="async"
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
              webp="/owner-tanner.webp"
              jpg="/owner-tanner.jpg"
              alt="Tanner Alderman, owner of Bare Acre Hauling, standing by the dump trailer"
              width={600}
              height={1056}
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

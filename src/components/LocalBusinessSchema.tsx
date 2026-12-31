import { useEffect } from 'react';
import { areaServedPlaces } from '../data/serviceArea';
import { FACEBOOK_URL, GOOGLE_PROFILE_URL, TIKTOK_URL, YOUTUBE_URL } from '../lib/contact';
import { SINGLE_ITEM_FROM } from '../lib/pricing';
import { GOOGLE_RATING } from '../lib/googleRating';

export function LocalBusinessSchema({
  closes = '19:00',
  includeMinimumPrice = true,
}: {
  closes?: string;
  /** Off on the ads landing page, which does not publish a price. */
  includeMinimumPrice?: boolean;
}) {
  useEffect(() => {
    const schema = {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "name": "Bare Acre Hauling",
      "image": "https://bareacrehauling.com/og-image.jpg",
      "logo": "https://bareacrehauling.com/logo.png",
      "@id": "https://bareacrehauling.com",
      "url": "https://bareacrehauling.com",
      "telephone": "+15038743705",
      "email": "BareAcreHauling@outlook.com",
      "priceRange": "$$",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Molalla",
        "addressRegion": "OR",
        "postalCode": "97038",
        "addressCountry": "US"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 45.146,
        "longitude": -122.579
      },
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"
        ],
        "opens": "07:00",
        "closes": closes
      },
      "sameAs": [
        FACEBOOK_URL,
        TIKTOK_URL,
        YOUTUBE_URL,
        GOOGLE_PROFILE_URL
      ],
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+15038743705",
        "contactType": "customer service",
        "areaServed": "US",
        "availableLanguage": "English"
      },
      "areaServed": areaServedPlaces(),
      "additionalType": "https://en.wikipedia.org/wiki/Veteran-owned_business",
      "description": "Veteran-owned junk removal and light demolition in Molalla, Oregon. Appliance removal, debris removal, garage and estate cleanouts, yard cleanup, shed and deck removal, and hot tub tear-down.",
      ...(GOOGLE_RATING.rating != null && GOOGLE_RATING.count != null
        ? {
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: String(GOOGLE_RATING.rating),
              reviewCount: String(GOOGLE_RATING.count),
              bestRating: "5",
              worstRating: "1",
            },
          }
        : {}),
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Junk Removal Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Appliance Removal",
              "description": "Removal of household appliances including refrigerators, washers, dryers, and stoves"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Full-Service Junk Removal",
              "description": "Complete junk removal where we handle all loading and hauling"
            },
            ...(includeMinimumPrice
              ? {
                  priceSpecification: {
                    "@type": "PriceSpecification",
                    price: String(SINGLE_ITEM_FROM),
                    priceCurrency: "USD",
                    unitText: "minimum",
                  },
                }
              : {})
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Estate & House Cleanouts",
              "description": "Full property cleanouts for estates, foreclosures, and move-outs"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Hoarder House Cleanouts",
              "description": "Compassionate and discreet cleanout services for severely cluttered properties"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Debris Removal",
              "description": "Construction debris, remodel waste, and yard debris removal"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Light Demolition",
              "description": "Shed tear-down and removal, deck removal, fence removal, interior tear-outs, playsets, gazebos, and hot tub tear-down. Priced from photos or an onsite quote."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Hot Tub Removal",
              "description": "Hot tub tear-down and haul-away. Priced from photos or an onsite quote."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Garage Cleanouts",
              "description": "Garage and estate cleanouts. You approve the price before we load."
            }
          }
        ]
      }
    };

    const id = 'local-business-schema';
    document.getElementById(id)?.remove();
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = id;
    script.text = JSON.stringify(schema);
    document.head.appendChild(script);

    return () => {
      document.getElementById(id)?.remove();
    };
  }, [closes, includeMinimumPrice]);

  return null;
}

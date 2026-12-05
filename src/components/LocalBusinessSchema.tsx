import { useEffect } from 'react';
import { TOWN_PAGES } from '../data/towns';
import { FACEBOOK_URL, GOOGLE_PROFILE_URL, TIKTOK_URL } from '../lib/contact';
import { SINGLE_ITEM_FROM } from '../lib/pricing';

export function LocalBusinessSchema({ closes = '19:00' }: { closes?: string }) {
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
        GOOGLE_PROFILE_URL
      ],
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+15038743705",
        "contactType": "customer service",
        "areaServed": "US",
        "availableLanguage": "English"
      },
      "areaServed": [
        ...TOWN_PAGES.map((town) => ({
          "@type": town.placeType,
          "name": town.city,
        })),
        { "@type": "AdministrativeArea", "name": "Clackamas County" },
        { "@type": "AdministrativeArea", "name": "Marion County" },
      ],
      "additionalType": "https://en.wikipedia.org/wiki/Veteran-owned_business",
      "description": "Veteran-owned junk removal company serving Molalla and Clackamas County, Oregon. Appliance removal, debris removal, garage cleanouts, estate cleanouts, hoarder house cleanouts, yard cleanup, and more.",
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
            "priceSpecification": {
              "@type": "PriceSpecification",
              "price": String(SINGLE_ITEM_FROM),
              "priceCurrency": "USD",
              "unitText": "minimum"
            }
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
  }, [closes]);

  return null;
}

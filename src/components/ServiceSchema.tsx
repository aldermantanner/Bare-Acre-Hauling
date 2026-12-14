import { useEffect } from 'react';
import { areaServedPlaces } from '../data/serviceArea';
import { FULL_LOAD_PRICE, SINGLE_ITEM_FROM } from '../lib/pricing';

export function ServiceSchema() {
  useEffect(() => {
    const schema = {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": "https://bareacrehauling.com/#service",
      "serviceType": "Junk Removal",
      "provider": {
        "@id": "https://bareacrehauling.com"
      },
      "areaServed": areaServedPlaces(),
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Junk Removal Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Appliance Removal",
              "description": "Refrigerator, washer, dryer, stove, dishwasher, water heater, and freezer removal. Hauled away for disposal, recycling, or donation where possible. You approve the price before we load.",
              "serviceType": "Appliance Removal"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Furniture Removal",
              "description": "Couch, sectional, recliner, dresser, and bed removal. Hauled away for disposal, recycling, or donation where possible. You approve the price before we load.",
              "serviceType": "Furniture Removal"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Mattress Removal",
              "description": "Mattress and box spring removal, any size. Hauled away for disposal, recycling, or donation where possible. You approve the price before we load.",
              "serviceType": "Mattress Removal"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Full-Service Junk Removal",
              "description": "Complete junk removal where we handle all loading and hauling for residential and commercial properties.",
              "serviceType": "Junk Removal",
              "offers": {
                "@type": "AggregateOffer",
                "lowPrice": String(SINGLE_ITEM_FROM),
                "highPrice": String(FULL_LOAD_PRICE),
                "priceCurrency": "USD",
                "availability": "https://schema.org/InStock"
              }
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Estate & House Cleanouts",
              "description": "Full property cleanouts for estates, foreclosures, and move-outs.",
              "serviceType": "House Cleanout"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Hoarder House Cleanouts",
              "description": "Compassionate, discreet cleanout services for severely cluttered properties.",
              "serviceType": "Hoarder Cleanout"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Garage Cleanouts",
              "description": "Complete garage clearing including shelves, boxes, tools, and accumulated junk.",
              "serviceType": "Garage Cleanout"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Yard Cleanup & Debris Removal",
              "description": "Brush, branches, yard waste, and construction debris removal.",
              "serviceType": "Yard Cleanup"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Carpet Removal",
              "description": "Carpet, pad, and tack strip removal for rooms, houses, rentals, and remodels. Hauled away for disposal. Priced from photos or an onsite quote.",
              "serviceType": "Carpet Removal"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Light Demolition",
              "description": "Shed tear-down and removal, deck removal, fence removal, interior tear-outs, playsets, gazebos, and hot tub tear-down. Priced from photos or an onsite quote. You approve the price before work starts.",
              "serviceType": "Light Demolition"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Hot Tub Removal",
              "description": "Hot tub tear-down and haul-away. Priced from photos or an onsite quote.",
              "serviceType": "Hot Tub Removal"
            }
          }
        ]
      },
      "additionalProperty": [
        { "@type": "PropertyValue", "name": "Veteran Owned", "value": "true" }
      ]
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(schema);
    script.id = 'service-schema';
    document.head.appendChild(script);

    return () => {
      const existingScript = document.getElementById('service-schema');
      if (existingScript) {
        document.head.removeChild(existingScript);
      }
    };
  }, []);

  return null;
}

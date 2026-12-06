import { useEffect } from 'react';
import { DISCOUNT_NOTE, HEAVY_MATERIAL_NOTE, PHONE_DISPLAY, REPLY_TIME } from '../lib/contact';
import { SINGLE_ITEM_FROM } from '../lib/pricing';

export function FAQSchema() {
  useEffect(() => {
    const schema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What junk removal services do you offer?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We haul appliances, trash and junk, yard debris, garage cleanouts, house and estate cleanouts, furniture, and commercial junk. We also do light demolition: shed tear-down, deck removal, fence removal, interior tear-outs, playsets, gazebos, and hot tubs. If it is not hazardous, ask."
          }
        },
        {
          "@type": "Question",
          "name": "Do you do demolition?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Light demolition includes shed tear-down and removal, deck removal, fence removal, interior tear-outs (kitchen and bath cabinets, carpet, drywall, and flooring), playsets, gazebos, and hot tub tear-down. Text photos for a price. Bigger projects get an onsite quote. You approve the price before we start. We tear it down, load it, haul it, and sweep up."
          }
        },
        {
          "@type": "Question",
          "name": "How much does junk removal cost?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": `Jobs start at $${SINGLE_ITEM_FROM}. You approve the price before we load. Text a photo of the junk and we will reply with a price for that job.`
          }
        },
        {
          "@type": "Question",
          "name": "How soon can you come?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We schedule as soon as we can. Text a photo for a quick price."
          }
        },
        {
          "@type": "Question",
          "name": "What areas do you serve?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We serve Molalla and surrounding communities throughout Clackamas, Marion, Washington, and Yamhill Counties, including Canby, Oregon City, Woodburn, Silverton, Estacada, Wilsonville, West Linn, Lake Oswego, Gladstone, Milwaukie, Sandy, Salem, Keizer, Tigard, Tualatin, and Newberg."
          }
        },
        {
          "@type": "Question",
          "name": "Do you remove appliances?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes! We remove all types of household appliances including refrigerators, washers, dryers, stoves, dishwashers, microwaves, and more."
          }
        },
        {
          "@type": "Question",
          "name": "Can you help with hoarder house and estate cleanouts?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We offer discreet, respectful hoarder house cleanouts and full estate cleanouts for foreclosures, move-outs, and property transitions. We can clear an entire home in a single visit or across multiple trips. Text a photo for a quote. You approve the price before we load."
          }
        },
        {
          "@type": "Question",
          "name": "What items do you not take?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": `We cannot take hazardous materials, chemicals, liquids, paint, or asbestos. ${HEAVY_MATERIAL_NOTE}`
          }
        },
        {
          "@type": "Question",
          "name": "How do I get a quote?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": `Text a photo of what you need removed to ${PHONE_DISPLAY}. ${REPLY_TIME} You can also call, or send the request form. You approve the price before we load.`
          }
        },
        {
          "@type": "Question",
          "name": "Are you veteran owned?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": `Yes. Bare Acre Hauling is proudly veteran owned and operated. We offer ${DISCOUNT_NOTE} Just mention it when you book.`
          }
        }
      ]
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(schema);
    script.id = 'faq-schema';
    document.head.appendChild(script);

    return () => {
      const existingScript = document.getElementById('faq-schema');
      if (existingScript) {
        document.head.removeChild(existingScript);
      }
    };
  }, []);

  return null;
}

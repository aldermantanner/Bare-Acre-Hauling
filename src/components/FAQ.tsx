import { useState } from 'react';
import { ChevronDown, ChevronUp, MessageSquare, Phone } from 'lucide-react';
import { DISCOUNT_NOTE, HEAVY_MATERIAL_NOTE, PHONE_DISPLAY, PHONE_SMS_HREF, PHONE_TEL_HREF, REPLY_TIME } from '../lib/contact';
import { SINGLE_ITEM_FROM } from '../lib/pricing';

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: 'What junk removal services do you offer?',
    answer: 'We haul appliances, trash and junk, yard debris, garage cleanouts, house and estate cleanouts, furniture, and commercial junk. We also do light demolition: shed tear-down, deck removal, fence removal, interior tear-outs, playsets, gazebos, and hot tubs. If it is not hazardous, ask.'
  },
  {
    question: 'Do you do demolition?',
    answer: 'Yes. Light demolition includes shed tear-down and removal, deck removal, fence removal, interior tear-outs (kitchen and bath cabinets, carpet, drywall, and flooring), playsets, gazebos, and hot tub tear-down. Text photos for a price. Bigger projects get an onsite quote. You approve the price before we start. We tear it down, load it, haul it, and sweep up.'
  },
  {
    question: 'How much does junk removal cost?',
    answer: `Jobs start at $${SINGLE_ITEM_FROM}. You approve the price before we load. Text a photo of the junk and we will reply with a price for that job.`
  },
  {
    question: 'How soon can you come?',
    answer: 'We schedule as soon as we can. Text a photo for a quick price.'
  },
  {
    question: 'Do I need to be home during the junk removal?',
    answer: 'Not necessarily. As long as we have access to the items and a way to confirm the job scope and payment, we can handle it without you present. Just reach out and we\'ll work out the details.'
  },
  {
    question: 'What areas do you serve?',
    answer: 'We serve Molalla and surrounding communities throughout Clackamas, Marion, Washington, and Yamhill Counties, including Canby, Oregon City, Woodburn, Silverton, Estacada, Wilsonville, West Linn, Lake Oswego, Gladstone, Milwaukie, Sandy, Salem, Keizer, Tigard, Tualatin, and Newberg. Contact us to confirm service to your specific area.'
  },
  {
    question: 'Do you remove appliances?',
    answer: 'Yes! We remove all types of household appliances including refrigerators, washers, dryers, stoves, dishwashers, microwaves, and more. Appliance removal is one of our most requested services.'
  },
  {
    question: 'Can you help with a hoarder house cleanout?',
    answer: 'Yes. We offer full hoarder house cleanout services. We work discreetly, respectfully, and efficiently. Text a photo for a quote. You approve the price before we load.'
  },
  {
    question: 'Do you do estate and full house cleanouts?',
    answer: 'Absolutely. We specialize in complete house cleanouts for estates, foreclosures, move-outs, and property transitions. We can clear an entire home in a single visit or across multiple trips depending on volume.'
  },
  {
    question: 'What do you NOT take?',
    answer: `We cannot take hazardous materials, chemicals, liquids, paint, or asbestos. ${HEAVY_MATERIAL_NOTE}`
  },
  {
    question: 'How do I get a quote?',
    answer: `Text a photo of what you need removed to ${PHONE_DISPLAY}. ${REPLY_TIME} You can also call, or send the request form. You approve the price before we load.`
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept cash or card. Payment is collected when the job is done, at the price you approved before we started.'
  },
  {
    question: 'Are you veteran owned?',
    answer: `Yes. Bare Acre Hauling is proudly veteran owned and operated. We offer ${DISCOUNT_NOTE} Just mention it when you book.`
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="border-t border-forest/15 bg-cream px-4 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
        <div>
          <h2 className="text-5xl text-forest sm:text-6xl">Questions</h2>
          <p className="mt-4 max-w-sm text-lg text-[#3c3832]">
            Call, text, or email if yours isn’t here.
          </p>
        </div>
        <div>
          <div className="border-t border-forest/20">
            {faqs.map((faq, index) => (
              <div key={faq.question} className="border-b border-forest/20">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left"
                  aria-expanded={openIndex === index}
                >
                  <span className="text-lg font-semibold text-ink">{faq.question}</span>
                  {openIndex === index ? (
                    <ChevronUp className="h-5 w-5 shrink-0 text-forest" />
                  ) : (
                    <ChevronDown className="h-5 w-5 shrink-0 text-forest" />
                  )}
                </button>
                {openIndex === index && (
                  <p className="pb-5 text-base leading-relaxed text-[#3c3832]">{faq.answer}</p>
                )}
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={PHONE_SMS_HREF}
              className="inline-flex min-h-11 items-center justify-center gap-2 bg-ember px-5 py-3 font-bold text-white hover:bg-ember-deep"
            >
              <MessageSquare className="h-5 w-5" aria-hidden="true" />
              Text a photo for a quote
            </a>
            <a
              href={PHONE_TEL_HREF}
              className="inline-flex min-h-11 items-center justify-center gap-2 bg-forest px-5 py-3 font-bold text-cream hover:bg-forest-mid"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              Call {PHONE_DISPLAY}
            </a>
            <a
              href="mailto:BareAcreHauling@outlook.com"
              className="inline-flex min-h-11 items-center justify-center border border-forest px-5 py-3 font-bold text-forest hover:bg-cream-deep"
            >
              Email Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

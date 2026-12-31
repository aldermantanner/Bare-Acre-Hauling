import { DISCOUNT_NOTE, HEAVY_MATERIAL_NOTE, PHONE_DISPLAY, REPLY_TIME } from '../lib/contact';
import { SINGLE_ITEM_FROM } from '../lib/pricing';

export type FaqItem = {
  question: string;
  answer: string;
};

export const HOW_SOON_ANSWER =
  'Text us a photo and we usually get back to you within a few hours during business hours (7 AM to 7 PM).';

export const FAQS: FaqItem[] = [
  {
    question: 'What junk removal services do you offer?',
    answer:
      'We haul appliances, trash and junk, yard debris, garage cleanouts, house and estate cleanouts, furniture, and commercial junk. We also do light demolition: shed tear-down, deck removal, fence removal, interior tear-outs, playsets, gazebos, and hot tubs. If it is not hazardous, ask.',
  },
  {
    question: 'Do you do demolition?',
    answer:
      'Yes. Light demolition includes shed tear-down and removal, deck removal, fence removal, interior tear-outs (kitchen and bath cabinets, carpet, drywall, and flooring), playsets, gazebos, and hot tub tear-down. Text photos for a price. Bigger projects get an onsite quote. You approve the price before we start. We tear it down, load it, haul it, and sweep up.',
  },
  {
    question: 'How much does junk removal cost?',
    answer: `Jobs start at $${SINGLE_ITEM_FROM}. You approve the price before we load. Text a photo of the junk and we will reply with a price for that job.`,
  },
  {
    question: 'How soon can you come?',
    answer: HOW_SOON_ANSWER,
  },
  {
    question: 'When will you arrive, and will you text before you get here?',
    answer:
      'When we book the job, we give you an arrival window. Before we head over, we send an on-the-way text so you know we are coming. Hours are 7:00 AM to 7:00 PM. Text a photo and we usually reply within a few hours during business hours.',
  },
  {
    question: 'Do I need to be home during the junk removal?',
    answer:
      "Not necessarily. As long as we have access to the items and a way to confirm the job scope and payment, we can handle it without you present. Just reach out and we'll work out the details.",
  },
  {
    question: 'What areas do you serve?',
    answer:
      'We serve the cities and unincorporated communities in Clackamas County and Marion County, plus Tigard, Tualatin, and Newberg. See the service areas page for the full list. Contact us to confirm service to your specific area.',
  },
  {
    question: 'Do you remove appliances?',
    answer:
      'Yes! We remove all types of household appliances including refrigerators, washers, dryers, stoves, dishwashers, microwaves, and more. Appliance removal is one of our most requested services.',
  },
  {
    question: 'Can you help with a hoarder house cleanout?',
    answer:
      'Yes. We offer full hoarder house cleanout services. We work discreetly, respectfully, and efficiently. Text a photo for a price. You approve the price before we load.',
  },
  {
    question: 'Do you do estate and full house cleanouts?',
    answer:
      'Absolutely. We specialize in complete house cleanouts for estates, foreclosures, move-outs, and property transitions. We can clear an entire home in a single visit or across multiple trips depending on volume.',
  },
  {
    question: 'What do you NOT take?',
    answer: `We cannot take hazardous materials, chemicals, liquids, paint, or asbestos. ${HEAVY_MATERIAL_NOTE}`,
  },
  {
    question: 'How do I get a quote?',
    answer: `Text a photo of what you need removed to ${PHONE_DISPLAY}. ${REPLY_TIME} You can also call, or send the request form. You approve the price before we load.`,
  },
  {
    question: 'What payment methods do you accept?',
    answer:
      'We accept cash or card. Payment is collected when the job is done, at the price you approved before we started.',
  },
  {
    question: 'Are you veteran owned?',
    answer: `Yes. Bare Acre Hauling is proudly veteran owned and operated. We offer ${DISCOUNT_NOTE} Just mention it when you book.`,
  },
];

/** A short set for the homepage. The full list lives on /faq/. */
export const HOME_FAQ_QUESTIONS = [
  'How much does junk removal cost?',
  'How soon can you come?',
  'When will you arrive, and will you text before you get here?',
  'What areas do you serve?',
  'How do I get a quote?',
] as const;

export function homeFaqs(): FaqItem[] {
  return HOME_FAQ_QUESTIONS.map((question) => {
    const item = FAQS.find((faq) => faq.question === question);
    if (!item) throw new Error(`Missing homepage FAQ: ${question}`);
    return item;
  });
}

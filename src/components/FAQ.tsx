import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp, MessageSquare, Phone } from 'lucide-react';
import { FAQS, homeFaqs } from '../data/faqs';
import { PHONE_DISPLAY, PHONE_SMS_HREF, PHONE_TEL_HREF } from '../lib/contact';

export function FAQ({ preview = false }: { preview?: boolean }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const items = preview ? homeFaqs() : FAQS;
  const Heading = preview ? 'h2' : 'h1';

  return (
    <section id={preview ? 'faq' : undefined} className="border-t border-forest/15 bg-cream px-4 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
        <div>
          <Heading className="text-5xl text-forest sm:text-6xl">Questions</Heading>
          <p className="mt-4 max-w-sm text-lg text-[#3c3832]">
            Call, text, or email if yours isn’t here.
          </p>
          {preview ? (
            <Link
              to="/faq/"
              className="mt-6 inline-flex min-h-11 items-center text-base font-bold text-ember-deep underline decoration-ember/40 underline-offset-4 hover:text-forest"
            >
              See all FAQs
            </Link>
          ) : null}
        </div>
        <div>
          <div className="border-t border-forest/20">
            {items.map((faq, index) => (
              <div key={faq.question} className="border-b border-forest/20">
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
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
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={PHONE_SMS_HREF}
              className="inline-flex min-h-11 items-center justify-center gap-2 bg-ember px-5 py-3 font-bold text-white hover:bg-ember-deep"
            >
              <MessageSquare className="h-5 w-5" aria-hidden="true" />
              Text a photo for a price
            </a>
            <a
              href={PHONE_TEL_HREF}
              className="inline-flex min-h-11 items-center justify-center gap-2 bg-forest px-5 py-3 font-bold text-cream hover:bg-forest-mid"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              Call {PHONE_DISPLAY}
            </a>
            <Link
              to="/booking/"
              className="inline-flex min-h-11 items-center justify-center text-sm font-semibold text-forest underline underline-offset-2 hover:text-ember-deep"
            >
              Prefer a form? Request a quote
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

import { FAQS } from '../data/faqs';
import { JsonLd } from './JsonLd';

/** FAQPage schema for /faq/. Answers match the questions on that page. */
export function FAQSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return <JsonLd id="faq-schema" data={schema} />;
}

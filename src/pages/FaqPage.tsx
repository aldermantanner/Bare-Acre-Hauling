import { useEffect } from 'react';
import { FAQ } from '../components/FAQ';
import { FAQSchema } from '../components/FAQSchema';
import { SEOHead } from '../components/SEOHead';
import { canonicalUrl } from '../lib/paths';

export function FaqPage() {
  useEffect(() => {
    // Prerender starts from the homepage shell, which already has homepage JSON-LD.
    for (const id of ['service-schema', 'review-schema', 'breadcrumb-schema']) {
      document.getElementById(id)?.remove();
    }
  }, []);

  return (
    <>
      <SEOHead
        title="Junk Removal FAQ | Bare Acre Hauling"
        description="Answers about junk removal and light demolition from Bare Acre Hauling in Molalla. Pricing, timing, service area, and what we haul. Text a photo for a price. Hours are 7 AM to 7 PM."
        keywords="junk removal FAQ, junk removal Molalla, light demolition FAQ, how much does junk removal cost, Bare Acre Hauling"
        canonical={canonicalUrl('/faq')}
      />
      <FAQSchema />
      <FAQ />
    </>
  );
}

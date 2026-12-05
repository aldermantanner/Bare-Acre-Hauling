import { AdCampaign } from '../components/AdCampaign';
import { SEOHead } from '../components/SEOHead';

export function AdCampaignPage() {
  return (
    <>
      <SEOHead
        title="Get a junk removal quote | Bare Acre Hauling"
        description="Text a photo for a junk removal quote in Molalla. Jobs start at $155. You approve the price before we load."
        robots="noindex, follow"
        canonical="https://bareacrehauling.com/ad/"
      />
      <AdCampaign />
    </>
  );
}

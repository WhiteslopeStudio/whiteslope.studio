import BreadcrumbDropdown from '@/components/ui/BreadcrumbDropdown';
import HeroSection from '@/components/video-marketing/HeroSection';
import HighlightsBar from '@/components/video-marketing/HighlightsBar';
import StatementSection from '@/components/video-marketing/StatementSection';
import TilesSection from '@/components/video-marketing/TilesSection';
import VideoShowcaseSection from '@/components/video-marketing/VideoShowcaseSection';
import CollaboratorsSection from '@/components/video-marketing/CollaboratorsSection';
import CreatorSpotlightSection from '@/components/video-marketing/CreatorSpotlightSection';
import CreatorSpotlightSectionMobile from '@/components/video-marketing/CreatorSpotlightSectionMobile';
import CreatorSpotlightSectionTablet from '@/components/video-marketing/CreatorSpotlightSectionTablet';
import CreatorSpotlightSectionMati from '@/components/video-marketing/CreatorSpotlightSectionMati';
import CreatorSpotlightSectionMatiTablet from '@/components/video-marketing/CreatorSpotlightSectionMatiTablet';
import CreatorSpotlightSectionMatiMobile from '@/components/video-marketing/CreatorSpotlightSectionMatiMobile';
import CreatorSpotlightSectionPatrycja from '@/components/video-marketing/CreatorSpotlightSectionPatrycja';
import CreatorSpotlightSectionPatrycjaTablet from '@/components/video-marketing/CreatorSpotlightSectionPatrycjaTablet';
import CreatorSpotlightSectionPatrycjaMobile from '@/components/video-marketing/CreatorSpotlightSectionPatrycjaMobile';
import CreatorSpotlightSectionKlaudia from './CreatorSpotlightSectionKlaudia';
import CreatorSpotlightSectionKlaudiaTablet from './CreatorSpotlightSectionKlaudiaTablet';
import CreatorSpotlightSectionKlaudiaMobile from './CreatorSpotlightSectionKlaudiaMobile';
import MeetTeamSection from '@/components/video-marketing/MeetTeamSection';
import VideoBriefSection from '@/components/video-marketing/VideoBriefSection';
import FaqSection from '@/components/video-marketing/FaqSection';
import { VIDEO_MARKETING_FAQ } from '@/lib/seo/videoMarketingFaq';

// UWAGA: kopia /pricing/video-marketing z dodaną sekcją Klaudii (po Magdzie, przed Patrycją) - podgląd dla
// Klaudii przed publikacją. Wszystkie pozostałe sekcje są importowane z żywej strony, bez powielania kodu.
export default function VideoMarketingServicePage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: VIDEO_MARKETING_FAQ.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Video Marketing i UGC',
    serviceType: 'Video Marketing',
    provider: {
      '@type': 'Organization',
      name: 'WHITESLOPE',
      url: 'https://www.whiteslope.studio',
    },
    areaServed: 'Poland',
    url: 'https://www.whiteslope.studio/pricing/video-marketing',
    description:
      'Produkcja i optymalizacja tresci video marketing oraz UGC: od strategii i scenariusza po montaz, testy i wsparcie kampanii social media.',
  };

  return (
    <div className="min-h-screen bg-black text-white pt-16 relative overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      <BreadcrumbDropdown aktualnaEtykieta="Marketing" />

      <HeroSection />
      <HighlightsBar />
      <MeetTeamSection />

      <div id="MagdaUGC" aria-hidden="true" className="relative -mb-px h-px w-full" />

        <CreatorSpotlightSection />
      <CreatorSpotlightSectionTablet />
        <CreatorSpotlightSectionMobile />

      <div id="KlaudiaUGC" aria-hidden="true" className="relative -mb-px h-px w-full" />

      <CreatorSpotlightSectionKlaudia />
      <CreatorSpotlightSectionKlaudiaTablet />
      <CreatorSpotlightSectionKlaudiaMobile />

      <div id="PatrycjaUGC" aria-hidden="true" className="relative -mb-px h-px w-full" />

      <CreatorSpotlightSectionPatrycja />
      <CreatorSpotlightSectionPatrycjaTablet />
      <CreatorSpotlightSectionPatrycjaMobile />

      <CreatorSpotlightSectionMati />
      <CreatorSpotlightSectionMatiTablet />
      <CreatorSpotlightSectionMatiMobile />

      <StatementSection />

      {/* Wyłączone na razie - zostaje samo "Wideo, które przyciąga. Kontent, który sprzedaje" */}
        {/* <CollaboratorsSection /> */}

      <TilesSection />

      {/* <VideoShowcaseSection /> */}

      <VideoBriefSection />

      <FaqSection />
    </div>
  );
}

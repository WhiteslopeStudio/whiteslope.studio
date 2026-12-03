'use client';

import HeroCennika from '@/app/pricing/components/HeroCennika';
import NajpopularniejszeUslugi from '@/app/pricing/components/NajpopularniejszeUslugi';
import SekcjaCennika from '@/app/pricing/components/SekcjaCennika';
import NotaPrawna from '@/app/pricing/components/NotaPrawna';
import { KATEGORIE_CENNIKA } from '@/app/pricing/components/kategorie';
import {
  PYTANIA_CENNIKA, UWAGI_KATEGORII, USLUGI_AI, USLUGI_MARKETINGU, USLUGI_WEB,
} from '@/app/pricing/components/daneCennika';
import BriefSectionMobile from '@/components/sections/BriefSectionMobile';
import { FAQSection } from '@/components/sections/FaqSection';
import TrustOverlay from '@/components/ui/TrustOverlay';

const SEKCJE = [
  { uslugi: USLUGI_WEB, href: '/pricing/website', kolor: 'rgba(0,112,255,0.2)' },
  { uslugi: USLUGI_AI, href: '/pricing/ai-integration/chatbot', kolor: 'rgba(147,51,234,0.2)' },
  { uslugi: USLUGI_MARKETINGU, href: '/pricing/video-marketing', kolor: 'rgba(53,97,255,0.2)' },
];

const PYTANIA = PYTANIA_CENNIKA.map((pytanie, numer) => ({ id: String(numer), ...pytanie }));

// Dotychczasowy cennik na jednej stronie. Zostaje na telefonie do czasu prac nad wersja mobilna.
export function CennikNaTelefonie() {
  return (
    <main className="min-h-screen bg-black">
      <HeroCennika />
      <NajpopularniejszeUslugi />

      {SEKCJE.map((sekcja, numer) => (
        <SekcjaCennika
          key={sekcja.href}
          numer={numer + 1}
          id={KATEGORIE_CENNIKA[numer].id}
          tytul={`Cennik: ${KATEGORIE_CENNIKA[numer].nazwa}`}
          {...sekcja}
          {...UWAGI_KATEGORII[numer]}
        />
      ))}

      <BriefSectionMobile />

      <FAQSection pytania={PYTANIA} />
      <NotaPrawna />

      <TrustOverlay />
    </main>
  );
}

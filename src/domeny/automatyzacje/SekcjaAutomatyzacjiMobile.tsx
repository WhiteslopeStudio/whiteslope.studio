'use client';

import { useTresciAutomatyzacji } from './tresci';
import Image from 'next/image';
import { KartaUslugiMobilna } from '@/wspolne/ui/KartaUslugiMobilna';

const KLASY_ZNACZNIKOW = ['bg-purple-400/15 text-purple-200', 'bg-purple-400/15 text-purple-200', 'bg-purple-400/15 text-purple-200'];

// Telefon: karta działu "Automatyzacje i AI" na czarnym tle (grafika z chatbotem u góry, pod nią tekst i usługi).
export default function AutomationShowcaseMobile() {
  const tresci = useTresciAutomatyzacji();
  return (
    <section id="automation" className="relative w-full overflow-hidden bg-black px-4 py-8">
      <KartaUslugiMobilna
        ciemna
        media={
          <div className="pointer-events-none relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-b from-purple-950/40 to-transparent">
            <Image
              src="/_resources/Automations/chatbotPicture.png"
              alt={tresci.opisGrafiki}
              fill
              sizes="100vw"
              className="scale-[1.32] object-contain object-bottom drop-shadow-[0_0_32px_rgba(147,51,234,0.35)]"
            />
          </div>
        }
        logo={{
          src: '/_resources/logos/whiteslopeStudioLogoFioletowy_dzialAUTOMATION_AI.webp',
          szerokosc: 916,
          wysokosc: 215,
          opis: 'Whiteslope Studio Automation & AI',
          klasa: 'h-[46px]',
        }}
        znaczniki={tresci.znaczniki}
        klasyZnacznikow={KLASY_ZNACZNIKOW}
        naglowek={tresci.naglowek}
        opis={tresci.opis}
        usluga_etykieta={tresci.etykietaUslug}
        uslugi={tresci.uslugi}
        glowny={{ href: '/pricing/ai-integration/chatbot', tekst: tresci.wiecej }}
        wycena={{ href: '/contact', tekst: tresci.wycena }}
      />
    </section>
  );
}

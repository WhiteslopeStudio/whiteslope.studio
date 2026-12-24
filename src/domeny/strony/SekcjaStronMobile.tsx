'use client';

import { useTresciStron } from './tresci';
import Image from 'next/image';
import { KartaUslugiMobilna } from '@/wspolne/ui/KartaUslugiMobilna';
import { ZnakBezpieczenstwa } from './ZnakBezpieczenstwa';

const KLASY_ZNACZNIKOW = [
  'bg-[#3561ff]/10 text-[#2447d6]',
  'bg-indigo-500/10 text-indigo-700',
  'bg-sky-500/10 text-sky-700',
];

// Telefon: karta działu "Strony internetowe" na jasnym gradiencie (grafika u góry, pod nią tekst i usługi).
export default function WebsitesShowcaseMobile() {
  const tresci = useTresciStron();
  return (
    <section id="websites" className="relative w-full overflow-hidden px-4 py-8" style={{ background: 'linear-gradient(180deg, #b8c3ff 0%, #ffffff 100%)' }}>
      <KartaUslugiMobilna
        media={
          <div className="relative aspect-[16/9] w-full bg-gradient-to-b from-marka-mgielka to-white">
            {/* Mockup przesunięty w prawo: z lewej większy margines, z prawej dotyka krawędzi karty */}
            <div className="absolute bottom-0 left-8 right-0 top-3">
              <Image
                src="/_resources/stronyInternetowe/ShowWebsites4aBike.webp"
                alt={tresci.opisGrafiki}
                fill
                sizes="100vw"
                className="object-contain object-bottom"
              />
            </div>
          </div>
        }
        logo={{
          src: '/_resources/logos/whiteslopeStudioLogoNiebieski_dzialWEBDEV_czarny.webp',
          szerokosc: 916,
          wysokosc: 215,
          opis: 'Whiteslope Studio Web Development',
          klasa: 'h-[40px]',
        }}
        znaczniki={tresci.znaczniki}
        klasyZnacznikow={KLASY_ZNACZNIKOW}
        naglowek={tresci.naglowek}
        opis={tresci.opisMobilny}
        dodatek={<ZnakBezpieczenstwa className="mb-4" />}
        usluga_etykieta={tresci.etykietaUslug}
        uslugi={tresci.uslugi}
        glowny={{ href: '/pricing/website', tekst: tresci.wiecej }}
        wycena={{ href: '/contact', tekst: tresci.wycena }}
      />
    </section>
  );
}

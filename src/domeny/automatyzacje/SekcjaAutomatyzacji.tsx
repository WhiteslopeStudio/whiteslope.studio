'use client';

import { LinkJezykowy } from '@/wspolne/i18n/LinkJezykowy';
import { useTresciAutomatyzacji } from './tresci';
import { useState } from 'react';
import Image from 'next/image';
import NumerSekcji from '@/components/ui/NumerSekcji';
import { PrzelacznikPigulek } from '@/wspolne/ui/PrzelacznikPigulek';
import { WYSOKOSC_SEKCJI_USLUGI } from '@/wspolne/ui/wysokoscSekcjiUslugi';


// Desktopowa sekcja "Automatyzacja procesów i aktywacja AI" w stylu mobile: czarne tło, u góry
// logo działu i znaczniki, nagłówek, opis, pigułki z usługami (każda z własnym opisem), pigułki
// z przejściem do cennika i wyceny, a po lewej duża grafika z chatbotem przy dolnej krawędzi.
export default function ServicesShowcase() {
  const tresci = useTresciAutomatyzacji();
  const [aktywna, ustawianie_aktywnej] = useState(tresci.uslugi[0].id);
  const usluga = tresci.uslugi.find((u) => u.id === aktywna) ?? tresci.uslugi[0];

  return (
    <section id="automation" className="relative w-full overflow-hidden bg-black">
      <NumerSekcji numer={2} kolorGora="rgba(53,97,255,0.2)" pozycja="right-10 top-[-30px]" />
      <div className={`relative z-10 mx-auto grid w-full max-w-[1640px] grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-10 px-12 ${WYSOKOSC_SEKCJI_USLUGI}`}>
        {/* Grafika z chatbotem po lewej: dotyka dołu sekcji, jest duża (box szerszy od kolumny, bo
            plik ma po bokach przezroczyste marginesy), z subtelną fioletową poświatą zamiast cienia */}
        <div className="pointer-events-none relative w-full">
          <div className="absolute bottom-0 left-[-25%] right-[-25%] top-[-18%]">
            <Image
              src="/_resources/Automations/chatbotPicture.png"
              alt={tresci.opisGrafiki}
              fill
              sizes="(min-width: 1640px) 1200px, 85vw"
              className="object-contain object-bottom drop-shadow-[0_0_48px_rgba(147,51,234,0.35)]"
            />
          </div>
        </div>

        <div className="flex flex-col justify-center pb-14 pt-14">
          <div className="mb-10 flex max-w-[900px] items-center justify-between gap-6">
            <Image
              src="/_resources/logos/whiteslopeStudioLogoFioletowy_dzialAUTOMATION_AI.webp"
              width={916}
              height={215}
              sizes="260px"
              className="h-[40px] w-auto object-contain"
              alt="Whiteslope Studio Automation & AI"
            />
            <div className="flex items-center gap-2">
              {tresci.znaczniki.map((znacznik) => (
                <span
                  key={znacznik}
                  className="rounded-full bg-purple-400/15 px-4 py-1.5 text-[14px] font-medium text-purple-200"
                >
                  {znacznik}
                </span>
              ))}
            </div>
          </div>

          <h2 className="hero-mobile-h1 mb-4 max-w-[900px] text-[clamp(28px,2.6vw,40px)] leading-[1.25] tracking-tight text-white text-balance">
            {tresci.naglowek}
          </h2>

          <p className="mb-10 max-w-[860px] text-[18px] font-medium leading-relaxed text-gray-300 text-balance">
            {tresci.opis}
          </p>

          <div className="mt-0">
            <div className="max-w-[780px]">
              <PrzelacznikPigulek
                wyglad="ciemnyMaly"
                etykieta={tresci.etykietaUslug}
                pozycje={tresci.uslugi}
                wybrana={aktywna}
                wybieranie={ustawianie_aktywnej}
                className="mb-5"
              />

              <p className="mb-8 min-h-[112px] text-[16px] leading-relaxed text-gray-400">{usluga.opis}</p>
            </div>

            {/* Te same pigułki co na mobile: główna niebieska i druga z obrysem */}
            <div className="flex flex-wrap items-center gap-3">
              <LinkJezykowy
                href="/pricing/ai-integration/chatbot"
                prefetch={false}
                className="flex cursor-pointer items-center justify-center whitespace-nowrap rounded-full bg-[#3561ff] px-7 py-3 text-[15px] font-medium text-white transition-transform active:scale-95"
              >
                {tresci.wiecej}
              </LinkJezykowy>
              <LinkJezykowy
                href="/contact"
                prefetch={false}
                className="flex cursor-pointer items-center justify-center whitespace-nowrap rounded-full border border-[#3561ff] px-7 py-3 text-[15px] font-medium text-[#3561ff] transition-transform active:scale-95"
              >
                {tresci.wycena}
              </LinkJezykowy>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

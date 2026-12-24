'use client';

import { useTresciStron } from './tresci';
import { useState } from 'react';
import { LinkJezykowy } from '@/wspolne/i18n/LinkJezykowy';
import Image from 'next/image';
import NumerSekcji from '@/components/ui/NumerSekcji';
import { ZnakBezpieczenstwa } from './ZnakBezpieczenstwa';
import { PrzelacznikPigulek } from '@/wspolne/ui/PrzelacznikPigulek';
import { WYSOKOSC_SEKCJI_USLUGI } from '@/wspolne/ui/wysokoscSekcjiUslugi';

const KLASY_ZNACZNIKOW = [
  'bg-[#3561ff]/10 text-[#2447d6]',
  'bg-indigo-500/10 text-indigo-700',
  'bg-sky-500/10 text-sky-700',
];

// Desktopowa sekcja "Strony internetowe, systemy zarządzania firmą i SaaS": gradient jak na mobile, u góry
// logo działu i znaczniki, potem nagłówek, opis, pigułki z usługami (każda ma własny opis),
// pigułki z przejściem do cennika i wyceny, a po prawej grafika ze stronami.
export default function WebsitesShowcase() {
  const tresci = useTresciStron();
  const [aktywna, ustawianie_aktywnej] = useState(tresci.uslugi[0].id);
  const usluga = tresci.uslugi.find((u) => u.id === aktywna) ?? tresci.uslugi[0];

  return (
    <section
      id="websites"
      className="relative w-full overflow-hidden bg-linear-to-b from-marka-mgielka to-marka-biel"
    >
      <NumerSekcji numer={1} kolorGora="rgba(53,97,255,0.13)" pozycja="left-6 top-[-30px]" />
      <div className={`relative z-10 mx-auto grid w-full max-w-[1640px] grid-cols-[minmax(0,2fr)_minmax(0,1fr)] gap-10 px-12 ${WYSOKOSC_SEKCJI_USLUGI}`}>
        <div className="flex flex-col pb-14 pt-10">
          <div className="mb-10 flex max-w-[900px] items-center justify-between gap-6">
            <Image
              src="/_resources/logos/whiteslopeStudioLogoNiebieski_dzialWEBDEV_czarny.webp"
              width={916}
              height={117}
              sizes="320px"
              className="h-[34px] w-auto object-contain"
              alt="Whiteslope Studio Web Development"
            />
            <div className="flex items-center gap-2">
              {tresci.znaczniki.map((nazwa, indeks) => (
                <span
                  key={nazwa}
                  className={`rounded-full px-4 py-1.5 text-[14px] font-medium ${KLASY_ZNACZNIKOW[indeks]}`}
                >
                  {nazwa}
                </span>
              ))}
            </div>
          </div>

          <h2 className="hero-mobile-h1 mb-4 max-w-[900px] text-[clamp(28px,2.6vw,40px)] leading-[1.25] tracking-tight text-zinc-950 text-balance">
            {tresci.naglowek}
          </h2>

          <p className="mb-5 max-w-[min(860px,50vw)] text-[18px] font-medium leading-relaxed text-zinc-700 text-balance">
            {tresci.opis}
          </p>

          <ZnakBezpieczenstwa className="mb-10" />

          <div className="mt-auto">
            <div className="max-w-[780px]">
              <PrzelacznikPigulek
                wyglad="jasnyMaly"
                etykieta={tresci.etykietaUslug}
                pozycje={tresci.uslugi}
                wybrana={aktywna}
                wybieranie={ustawianie_aktywnej}
                className="mb-5"
              />

              <p className="mb-8 min-h-[112px] max-w-[min(860px,50vw)] text-[16px] leading-relaxed text-zinc-600">{usluga.opis}</p>
            </div>

            {/* Te same pigułki co na mobile: główna niebieska i druga z obrysem */}
            <div className="flex flex-wrap items-center gap-3">
              <LinkJezykowy
                href="/pricing/website"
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

        {/* Pusta druga kolumna: miejsce na czarny panel z grafiką (osobny blok poniżej) */}
        <div aria-hidden="true" />
      </div>

      {/* Panel z grafiką po prawej, w tym samym kontenerze co treść (max 1640 px, więc na dużym monitorze nie ucieka na bok): zdjęcie rzuca cień,
          bez gradientu przy krawędzi zdjęcia, od góry do dołu sekcji i do prawej krawędzi strony. Zdjęcie dotyka dołu sekcji, a prawą
          stroną wystaje poza stronę (ucina ją krawędź sekcji) */}
      <div className="pointer-events-none absolute inset-0 mx-auto hidden w-full max-w-[1640px] lg:block">
        <div className="absolute inset-y-0 right-0 w-[46%]">
          {/* Mockup z przezroczystym tłem: bez maski, dosunięty do prawej; na szerokim monitorze sięga do krawędzi strony */}
          <div className="absolute bottom-0 left-0 right-[calc(-1*max(0px,(100vw_-_1640px)/2))] top-0">
            <Image
              src="/_resources/stronyInternetowe/ShowWebsites4aBike.webp"
              alt={tresci.opisGrafiki}
              fill
              sizes="(min-width: 1640px) 900px, 50vw"
              className="object-contain object-right-bottom drop-shadow-[0_12px_36px_rgba(20,40,120,0.35)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

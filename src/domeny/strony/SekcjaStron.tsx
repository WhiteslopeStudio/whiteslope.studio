'use client';

import { useTresciStron } from './tresci';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import NumerSekcji from '@/components/ui/NumerSekcji';
import { ZnakBezpieczenstwa } from './ZnakBezpieczenstwa';

const KLASY_ZNACZNIKOW = [
  'bg-[#3561ff]/10 text-[#2447d6]',
  'bg-indigo-500/10 text-indigo-700',
  'bg-sky-500/10 text-sky-700',
];

// Desktopowa sekcja "Strony internetowe, systemy B2B i SaaS": gradient jak na mobile, u góry
// logo działu i znaczniki, potem nagłówek, opis, pigułki z usługami (każda ma własny opis),
// pigułki z przejściem do cennika i wyceny, a po prawej grafika ze stronami.
export default function WebsitesShowcase() {
  const tresci = useTresciStron();
  const [aktywna, setAktywna] = useState(tresci.uslugi[0].id);
  const usluga = tresci.uslugi.find((u) => u.id === aktywna) ?? tresci.uslugi[0];

  return (
    <section
      id="websites"
      className="relative w-full overflow-hidden bg-linear-to-b from-marka-mgielka to-marka-biel"
    >
      <NumerSekcji numer={1} kolorGora="rgba(53,97,255,0.13)" pozycja="left-6 top-[-30px]" />
      <div className="relative z-10 mx-auto grid w-full max-w-[1640px] grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 px-12">
        <div className="flex flex-col pb-14 pt-10">
          <div className="mb-10 flex items-center justify-between gap-6">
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

          <h2 className="hero-mobile-h1 mb-4 max-w-[640px] text-[clamp(28px,2.6vw,40px)] leading-[1.25] tracking-tight text-zinc-950 text-balance">
            {tresci.naglowek}
          </h2>

          <p className="mb-5 max-w-[620px] text-[18px] font-medium leading-relaxed text-zinc-700 text-balance">
            {tresci.opis}
          </p>

          <ZnakBezpieczenstwa className="mb-10" />

          <div className="mt-auto">
            <div className="max-w-[560px]">
              <div className="mb-5 flex flex-wrap gap-2" role="tablist" aria-label={tresci.etykietaUslug}>
                {tresci.uslugi.map((u) => {
                  const czyAktywna = u.id === aktywna;
                  return (
                    <button
                      key={u.id}
                      type="button"
                      role="tab"
                      aria-selected={czyAktywna}
                      onClick={() => setAktywna(u.id)}
                      className={`cursor-pointer rounded-full px-4 py-2 text-[14px] font-medium transition-colors duration-300 ${
                        czyAktywna
                          ? 'bg-zinc-950 text-white'
                          : 'bg-zinc-950/[0.07] text-zinc-700 hover:bg-zinc-950/[0.12]'
                      }`}
                    >
                      {u.nazwa}
                    </button>
                  );
                })}
              </div>

              <p className="mb-8 min-h-[112px] text-[16px] leading-relaxed text-zinc-600">{usluga.opis}</p>
            </div>

            {/* Te same pigułki co na mobile: główna niebieska i druga z obrysem */}
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/pricing/website"
                prefetch={false}
                className="flex cursor-pointer items-center justify-center whitespace-nowrap rounded-full bg-[#3561ff] px-7 py-3 text-[15px] font-medium text-white transition-transform active:scale-95"
              >
                {tresci.wiecej}
              </Link>
              <Link
                href="/contact"
                prefetch={false}
                className="flex cursor-pointer items-center justify-center whitespace-nowrap rounded-full border border-[#3561ff] px-7 py-3 text-[15px] font-medium text-[#3561ff] transition-transform active:scale-95"
              >
                {tresci.wycena}
              </Link>
            </div>
          </div>
        </div>

        {/* Pusta druga kolumna: miejsce na czarny panel z grafiką (osobny blok poniżej) */}
        <div aria-hidden="true" />
      </div>

      {/* Panel z grafiką po prawej (bez własnego tła, na gradiencie sekcji): zdjęcie rzuca cień,
          bez gradientu przy krawędzi zdjęcia, od góry do dołu sekcji i do prawej krawędzi strony. Zdjęcie dotyka dołu sekcji, a prawą
          stroną wystaje poza stronę (ucina ją krawędź sekcji) */}
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[55%] lg:block">
        <div className="absolute bottom-0 left-[-80px] right-[-240px] top-0">
          <Image
            src="/_resources/stronyInternetowe/ShowWebsites.webp"
            alt={tresci.opisGrafiki}
            fill
            sizes="(min-width: 1640px) 900px, 50vw"
            className="object-contain object-left-bottom drop-shadow-[0_12px_36px_rgba(20,40,120,0.35)]"
          />
        </div>
      </div>
    </section>
  );
}

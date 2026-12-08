'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { REVIEWS } from '@/domeny/opinie/dane';
import { useTresciOpinii } from '@/domeny/opinie/tresci';
import { useAutoprzelaczanie } from '@/wspolne/hooki/useAutoprzelaczanie';
import { useWidocznosc } from '@/wspolne/hooki/useWidocznosc';
import { NaglowekSekcji, Sekcja } from '@/wspolne/ui/Sekcja';
import { ZnakGwiazdki } from '@/wspolne/ui/ZnakiInterfejsu';
import { useTresciUslugiStron } from './tresciUslugiStron';

// Na stronie o stronach internetowych pokazujemy opinie o stronach (bez opinii z Google o filmie).
const OPINIE = REVIEWS.filter((opinia) => !opinia.zGoogle);
const CZAS_OPINII_MS = 9000;

// Opinie wlascicieli stron: jedna duza karta z cytatem, obok zdjecie strony, ktore "wyskakuje" poza karte.
// Przelaczaja sie same, a po kliknieciu w osobe zatrzymuja sie na niej. Inny uklad niz stos kart na stronie glownej.
export function OpinieStron() {
  const t = useTresciUslugiStron();
  const tresci = useTresciOpinii();
  const { ref, widoczny } = useWidocznosc<HTMLDivElement>(0.3);
  const [wstrzymane, ustawianie_wstrzymania] = useState(false);
  const { numer, ustawianie_numeru } = useAutoprzelaczanie(OPINIE.length, CZAS_OPINII_MS, widoczny, wstrzymane);
  const opinia = OPINIE[numer];

  return (
    <Sekcja tlo="biale" className="pb-12 md:pb-16">
      <NaglowekSekcji nadtytul={t.opinie.nadtytul} tytul={t.opinie.tytul} opis={t.opinie.opis} />

      <div
        ref={ref}
        className="relative lg:pt-12"
        onMouseEnter={() => ustawianie_wstrzymania(true)}
        onMouseLeave={() => ustawianie_wstrzymania(false)}
        onFocusCapture={() => ustawianie_wstrzymania(true)}
        onBlurCapture={() => ustawianie_wstrzymania(false)}
      >
        <div className="grid rounded-panel bg-marka-mgielka-jasna lg:min-h-[440px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div key={opinia.id} className="ruch-wejscie flex flex-col justify-between gap-8 p-7 md:p-12">
            <div>
              <div className="mb-6 flex gap-1 text-[#f5b301]">
                {Array.from({ length: 5 }, (_, indeks) => <ZnakGwiazdki key={indeks} className="h-5 w-5" />)}
              </div>
              <p className="hero-mobile-h1 text-[clamp(22px,2.3vw,34px)] leading-[1.3] tracking-tight text-zinc-950 text-balance">
                &bdquo;{opinia.text}&rdquo;
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                {opinia.avatarUrl && <Image src={opinia.avatarUrl} alt={opinia.name} width={64} height={64} className="h-16 w-16 rounded-full object-cover" />}
                <div>
                  <p className="text-[18px] font-semibold leading-tight">{opinia.name}</p>
                  <p className="text-[15px] text-zinc-600">{opinia.company}</p>
                </div>
              </div>
              <Link href={opinia.link} target="_blank" rel="noopener noreferrer" className="text-[15px] font-medium text-marka-niebieski underline-offset-4 hover:underline">
                {tresci.realizacja}
              </Link>
            </div>
          </div>

          <div className="relative min-h-[260px] lg:min-h-0">
            <div key={opinia.id} className="ruch-wejscie absolute inset-x-6 bottom-6 top-0 rotate-2 overflow-hidden rounded-panel bg-zinc-200 shadow-karta-mocny md:inset-x-10 lg:-top-12 lg:bottom-10">
              {opinia.projectImage && (
                <Image src={opinia.projectImage} alt={`${opinia.company}`} fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover" />
              )}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3" role="tablist" aria-label={t.opinie.tytul}>
          {OPINIE.map((pozycja, indeks) => {
            const aktywna = indeks === numer;
            return (
              <button
                key={pozycja.id}
                type="button"
                role="tab"
                aria-selected={aktywna}
                onClick={() => ustawianie_numeru(indeks)}
                className={`relative flex items-center gap-3 overflow-hidden rounded-full py-2 pl-2 pr-5 text-left text-[15px] transition-colors duration-300 ${aktywna ? 'bg-marka-niebieski text-marka-biel' : 'bg-marka-popiel text-zinc-800 hover:bg-marka-mgielka-jasna'}`}
              >
                {pozycja.avatarUrl && <Image src={pozycja.avatarUrl} alt="" width={40} height={40} className="h-10 w-10 rounded-full object-cover" />}
                <span className="font-medium">{pozycja.name}</span>
                {aktywna && !wstrzymane && widoczny && (
                  <span key={numer} aria-hidden="true" className="ruch-postep absolute inset-x-0 bottom-0 h-[3px] origin-left bg-marka-biel/70" style={{ animationDuration: `${CZAS_OPINII_MS}ms` }} />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </Sekcja>
  );
}

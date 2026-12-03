'use client';

import { useEffect } from 'react';
import { Sekcja } from '@/wspolne/ui/Sekcja';
import { Przycisk } from '@/wspolne/ui/Przycisk';
import type { TresciVsl } from './typy';

// Szablon strony VSL. Kolejnosc: dla kogo, obietnica, krok 1 (film), krok 2 (formularz),
// wyniki klientow, drugie wezwanie do formularza. Zasady: docs/ZASADY_VSL.md.
export function StronaVsl({
  tresci, wideo, formularz, wyniki,
}: {
  tresci: TresciVsl;
  wideo: React.ReactNode;
  formularz: React.ReactNode;
  wyniki?: React.ReactNode;
}) {
  // Na stronie VSL chowa sie naglowek i pasek promocyjny (reguly w globals.css).
  useEffect(() => {
    document.body.dataset.ukryjHeader = 'true';
    return () => {
      delete document.body.dataset.ukryjHeader;
    };
  }, []);

  return (
    <main className="bg-marka-czern">
      <Sekcja className="text-center">
        <p className="mb-4 text-[15px] font-medium text-marka-blekit">{tresci.dlaKogo}</p>
        <h1 className="hero-mobile-h1 mx-auto max-w-[900px] text-[clamp(28px,4vw,52px)] leading-[1.15] tracking-tight text-balance">
          {tresci.obietnica}
        </h1>
        <p className="mx-auto mt-5 max-w-[640px] text-[16px] opacity-70">{tresci.krokPierwszy}</p>
        <div className="mx-auto mt-8 aspect-video w-full max-w-[960px] overflow-hidden rounded-panel bg-marka-grafit">
          {wideo}
        </div>
        <div id="aplikacja" className="mx-auto mt-12 w-full max-w-[720px] scroll-mt-6">
          <p className="mb-6 text-[18px] font-semibold">{tresci.krokDrugi}</p>
          {formularz}
        </div>
      </Sekcja>

      {wyniki && (
        <Sekcja tlo="biale">
          <h2 className="hero-mobile-h1 mb-10 text-center text-[clamp(26px,2.6vw,38px)] leading-[1.2]">{tresci.naglowekWynikow}</h2>
          {wyniki}
          <div className="mt-12 flex justify-center">
            <Przycisk href="#aplikacja" kolor="niebieski" strzalka>{tresci.przycisk}</Przycisk>
          </div>
        </Sekcja>
      )}
    </main>
  );
}

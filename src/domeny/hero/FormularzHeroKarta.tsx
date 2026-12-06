'use client';

import { usePathname } from 'next/navigation';
import QuickLeadForm from '@/components/ui/QuickLeadForm';
import { useTresciHero } from './tresci';
import { rozpoznawanie_jezyka } from '@/wspolne/i18n/jezyki';

// Formularz "bezplatna wizualizacja" w prawym dolnym rogu hero (tylko komputer), do reklam.
// Naglowek stoi wewnatrz karty, na jej gorze. Formularz jest po polsku, wiec w wersji angielskiej sie nie pojawia.
export function FormularzHeroKarta() {
  const { formularz } = useTresciHero();
  if (rozpoznawanie_jezyka(usePathname()) !== 'pl') return null;

  return (
    <div id="darmowy-projekt" className="w-full">
      <QuickLeadForm
        pionowy
        naglowek={
          <div className="@container">
            <p className="mb-2 flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.06em] text-zinc-500">
              <span aria-hidden="true" className="h-2 w-2 bg-marka-niebieski" />
              {formularz.nadtytul}
            </p>
            {/* Rozmiar liczony od szerokosci karty (cqw), zeby tytul i zdanie zawsze miescily sie w jednej linii */}
            <h2 className="hero-mobile-h1 mb-1.5 whitespace-nowrap text-[min(26px,6.4cqw)] leading-[1.15] tracking-tight text-zinc-950">
              {formularz.tytul}
            </h2>
            <p className="whitespace-nowrap text-[min(15px,3.7cqw)] leading-snug text-marka-niebieski">{formularz.opis}</p>
          </div>
        }
      />
    </div>
  );
}

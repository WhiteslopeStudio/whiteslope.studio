'use client';

import { usePathname } from 'next/navigation';
import QuickLeadForm from '@/components/ui/QuickLeadForm';
import { useTresciHero } from './tresci';
import { rozpoznawanie_jezyka } from '@/wspolne/i18n/jezyki';

// Formularz "bezplatna wizualizacja" w prawym dolnym rogu hero (tylko komputer), do reklam.
// Naglowek stoi bezposrednio nad formularzem. Formularz jest po polsku, wiec w wersji angielskiej sie nie pojawia.
export function FormularzHeroKarta() {
  const { formularz } = useTresciHero();
  if (rozpoznawanie_jezyka(usePathname()) !== 'pl') return null;

  return (
    <div id="darmowy-projekt" className="absolute bottom-[100px] right-12 hidden w-[420px] flex-col lg:flex">
      <p className="mb-2 flex items-center gap-2.5 text-[14px] font-medium text-zinc-300">
        <span aria-hidden="true" className="h-2 w-2 bg-marka-niebieski" />
        {formularz.nadtytul}
      </p>
      <h2 className="hero-mobile-h1 mb-2 text-[26px] leading-[1.15] tracking-tight text-white text-balance [text-shadow:0_2px_20px_rgba(0,0,0,0.6)]">
        {formularz.tytul}
      </h2>
      <p className="mb-4 text-[15px] leading-snug text-zinc-300 [text-shadow:0_1px_4px_rgba(0,0,0,0.5)]">{formularz.opis}</p>
      <QuickLeadForm pionowy />
    </div>
  );
}

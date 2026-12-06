'use client';

import { usePathname } from 'next/navigation';
import QuickLeadForm from '@/components/ui/QuickLeadForm';
import { NaglowekFormularza } from './NaglowekFormularza';
import { rozpoznawanie_jezyka } from '@/wspolne/i18n/jezyki';

// Formularz "bezplatna wizualizacja" w prawym dolnym rogu hero (tylko komputer), do reklam.
// Naglowek stoi wewnatrz karty, na jej gorze. Formularz jest po polsku, wiec w wersji angielskiej sie nie pojawia.
export function FormularzHeroKarta() {
  if (rozpoznawanie_jezyka(usePathname()) !== 'pl') return null;

  return (
    <div id="darmowy-projekt" className="w-full">
      <QuickLeadForm pionowy naglowek={<NaglowekFormularza />} />
    </div>
  );
}

'use client';

import { usePathname } from 'next/navigation';
import QuickLeadForm from '@/components/ui/QuickLeadForm';
import { NaglowekFormularza } from './NaglowekFormularza';
import { rozpoznawanie_jezyka } from '@/wspolne/i18n/jezyki';

// Formularz "bezplatna wizualizacja" na telefonie: karta od lewej do prawej krawedzi ekranu, tuz pod hero (do reklam).
// Naglowek ten sam co na komputerze. Na komputerze formularz stoi w rogu hero (FormularzHeroKarta). Tylko po polsku.
export function FormularzPodHero() {
  if (rozpoznawanie_jezyka(usePathname()) !== 'pl') return null;

  return (
    <section id="darmowy-projekt-mobile" className="w-full bg-black md:hidden [&>div>div]:rounded-none [&>div>div]:border-x-0">
      <div>
        <QuickLeadForm pionowy naglowek={<NaglowekFormularza />} />
      </div>
    </section>
  );
}

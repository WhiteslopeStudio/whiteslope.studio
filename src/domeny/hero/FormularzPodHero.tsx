'use client';

import { usePathname } from 'next/navigation';
import QuickLeadForm from '@/components/ui/QuickLeadForm';
import { rozpoznawanie_jezyka } from '@/wspolne/i18n/jezyki';

// Formularz "bezplatna wizualizacja" na telefonie: na calej szerokosci, tuz pod hero (do reklam).
// Na komputerze ten sam formularz stoi w rogu hero (FormularzHeroKarta). Tylko po polsku.
export function FormularzPodHero() {
  if (rozpoznawanie_jezyka(usePathname()) !== 'pl') return null;

  return (
    <section id="darmowy-projekt-mobile" className="w-full bg-black px-4 py-8 md:hidden">
      <QuickLeadForm pionowy />
    </section>
  );
}

'use client';

import QuickLeadForm from '@/components/ui/QuickLeadForm';
import { NaglowekFormularza } from './NaglowekFormularza';

// Formularz "bezplatna wizualizacja" na telefonie: karta od lewej do prawej krawedzi ekranu, tuz pod hero (do reklam).
// Naglowek ten sam co na komputerze. Na komputerze formularz stoi w rogu hero (FormularzHeroKarta).
export function FormularzPodHero() {
  return (
    <section id="darmowy-projekt-mobile" className="w-full scroll-mt-28 bg-black md:hidden [&>div>div]:rounded-none [&>div>div]:border-x-0">
      <div>
        <QuickLeadForm pionowy naglowek={<NaglowekFormularza />} />
      </div>
    </section>
  );
}

'use client';

import { usePathname } from 'next/navigation';
import QuickLeadForm from '@/components/ui/QuickLeadForm';
import { rozpoznawanie_jezyka } from '@/wspolne/i18n/jezyki';

// Formularz "bezplatna wizualizacja" tuz pod pierwszym ekranem strony glownej (do reklam).
// Ten sam komponent co pod hero na stronach internetowych i na /darmowy-projekt. Formularz jest po polsku,
// dlatego w wersji angielskiej sie nie pojawia.
export function FormularzPodHero() {
  if (rozpoznawanie_jezyka(usePathname()) !== 'pl') return null;

  return (
    <section id="darmowy-projekt" className="w-full bg-black px-4 py-10 md:px-12 md:py-16">
      <QuickLeadForm />
    </section>
  );
}

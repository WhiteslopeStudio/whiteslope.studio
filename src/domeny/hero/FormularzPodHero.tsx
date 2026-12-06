'use client';

import { usePathname } from 'next/navigation';
import QuickLeadForm from '@/components/ui/QuickLeadForm';
import { useTresciHero } from './tresci';
import { rozpoznawanie_jezyka } from '@/wspolne/i18n/jezyki';

// Formularz "bezplatna wizualizacja" tuz pod pierwszym ekranem strony glownej (do reklam).
// Ten sam komponent co pod hero na stronach internetowych i na /darmowy-projekt. Formularz jest po polsku,
// dlatego w wersji angielskiej sie nie pojawia.
export function FormularzPodHero() {
  const { formularz } = useTresciHero();
  if (rozpoznawanie_jezyka(usePathname()) !== 'pl') return null;

  return (
    <section id="darmowy-projekt" className="w-full bg-black px-4 py-10 md:px-12 md:py-20">
      <div className="mx-auto grid w-full max-w-[1640px] items-center gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16">
        <div className="hidden md:block">
          <h2 className="hero-mobile-h1 mb-5 text-[clamp(28px,2.6vw,40px)] leading-[1.2] tracking-tight text-white text-balance">
            {formularz.tytul}
          </h2>
          <p className="max-w-[520px] text-[17px] leading-relaxed text-zinc-300">{formularz.opis}</p>
          <ul className="mt-8 space-y-4">
            {formularz.punkty.map((punkt) => (
              <li key={punkt} className="flex items-start gap-3 text-[17px] leading-snug text-white">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="mt-0.5 h-6 w-6 shrink-0" fill="none">
                  <rect x="1" y="1" width="22" height="22" rx="4" className="stroke-marka-niebieski" strokeWidth="1.5" />
                  <path d="M6.5 12.5l3.8 3.8 7.2-8.1" className="stroke-white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {punkt}
              </li>
            ))}
          </ul>
        </div>
        <QuickLeadForm szeroki />
      </div>
    </section>
  );
}

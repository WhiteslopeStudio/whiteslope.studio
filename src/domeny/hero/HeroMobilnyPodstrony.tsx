'use client';

import type { ReactNode } from 'react';
import { FormularzPodHero } from './FormularzPodHero';
import { OdznakiHeroMobilne } from './OdznakiHeroMobilne';
import { PrzyciskiHeroMobilne } from './PrzyciskiHeroMobilne';
import { HeroServiceWidget } from './WyborUslug';

// Hero podstron usług na telefonie: taki sam jak na stronie głównej. Cała wysokość ekranu (100svh),
// odznaki, nagłówek, opis i dwa przyciski przy dolnej krawędzi, a pod hero najpierw logotypy klientów,
// potem formularz bezpłatnej wizualizacji. Tło podaje strona ("tlo"). Tylko do md.
export function HeroMobilnyPodstrony({
  tlo,
  tytul,
  opis,
  glowny,
  drugi,
}: {
  tlo: ReactNode;
  tytul: ReactNode;
  opis: string;
  glowny: { href: string; tekst: string };
  drugi: { href: string; tekst: string };
}) {
  return (
    <div className="md:hidden">
      <section className="relative h-svh min-h-[560px] w-full overflow-hidden bg-black">
        {tlo}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.25) 35%, rgba(0,0,0,0.7) 65%, rgba(0,0,0,1) 100%)' }}
        />
        <div className="absolute inset-0 z-10 mx-auto flex h-full w-full max-w-[500px] flex-col px-4 pb-8 pt-[90px] text-white">
          <div className="mt-auto flex max-w-[420px] flex-col items-start text-left">
            <OdznakiHeroMobilne />
            <h1 className="hero-mobile-h1 mb-4 text-[clamp(23px,6.1vw,28px)] leading-[1.25] tracking-tight text-white">{tytul}</h1>
            <p className="mb-7 text-balance text-[14px] font-semibold leading-relaxed text-gray-300">{opis}</p>
            <PrzyciskiHeroMobilne glowny={glowny} drugi={drugi} />
          </div>
        </div>
      </section>
      <HeroServiceWidget />
      <FormularzPodHero />
    </div>
  );
}

'use client';

import { FormularzHeroKarta } from '@/domeny/hero/FormularzHeroKarta';
import { HeroMobilnyPodstrony } from '@/domeny/hero/HeroMobilnyPodstrony';
import { PasLaczacy } from '@/wspolne/ui/PasLaczacy';
import { Przycisk } from '@/wspolne/ui/Przycisk';
import { TloZdjeciaStron } from './TloZdjeciaStron';
import { useTresciUslugiStron } from './tresciUslugiStron';

// Hero uslugi "Strony internetowe": jak na stronie glownej, ale z gotowymi stronami w tle,
// a formularz bezplatnej wizualizacji stoi po prawej (na telefonie pod tekstem).
// Bez zaokraglen i marginesow: dol hero plynnie przechodzi w czern kolejnych sekcji.
// "tekst" podmienia nadtytul, naglowek i akapit na stronach miast (/pricing/website/<miasto>).
export type TekstHeroUslugiStron = { nadtytul: string; tytul: string; opis: string };

export function HeroUslugiStron({ tekst }: { tekst?: TekstHeroUslugiStron }) {
  const t = useTresciUslugiStron();
  const hero = { ...t.hero, ...tekst };

  return (
    <>
    <HeroMobilnyPodstrony
      tlo={<TloZdjeciaStron />}
      tytul={hero.tytul}
      opis={hero.opis}
      glowny={{ href: '/contact', tekst: t.hero.przyciskGlowny }}
      drugi={{ href: '#pakiety', tekst: t.hero.przyciskDrugi }}
    />
    <section className="relative hidden overflow-hidden bg-[#141414] md:block md:min-h-[92svh]">
      <TloZdjeciaStron />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{ background: 'linear-gradient(90deg, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.62) 45%, rgba(0,0,0,0.35) 100%)' }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] bg-black/45 lg:hidden" />
      <PasLaczacy kolor="czern" className="z-[1] h-72" />
      <div className="relative z-10 mx-auto grid w-full max-w-[1640px] items-end gap-10 px-6 pb-14 pt-32 text-marka-biel md:px-12 md:pb-24 md:pt-44 lg:min-h-[92svh] lg:grid-cols-[minmax(0,1fr)_460px] lg:gap-16">
        <div className="flex flex-col items-start">
          <p className="mb-5 flex items-center gap-2.5 text-[14px] font-medium tracking-wide text-marka-biel/85">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-marka-niebieski" />
            {hero.nadtytul}
          </p>
          <h1 className="hero-mobile-h1 mb-6 max-w-[820px] text-[clamp(34px,4.2vw,64px)] leading-[1.06] tracking-tight text-balance [text-shadow:0_4px_40px_rgba(0,0,0,0.55)]">
            {hero.tytul}
          </h1>
          <p className="mb-9 max-w-[600px] text-[17px] font-medium leading-relaxed text-gray-300 text-balance md:text-[18px]">{hero.opis}</p>
          <div className="flex flex-wrap items-center gap-3">
            <Przycisk href="/contact" kolor="bialy" rozmiar="maly" strzalka>{t.hero.przyciskGlowny}</Przycisk>
            <Przycisk href="#pakiety" kolor="bialy" wariant="obrys" rozmiar="maly">{t.hero.przyciskDrugi}</Przycisk>
          </div>
        </div>
        <FormularzHeroKarta />
      </div>
    </section>
    </>
  );
}

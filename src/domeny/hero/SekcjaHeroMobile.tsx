'use client';

import { OdznakiHeroMobilne } from './OdznakiHeroMobilne';
import { PrzyciskiHeroMobilne } from './PrzyciskiHeroMobilne';
import { useTresciHero, type TekstHero } from './tresci';

export default function HeroSectionMobile({ tekst }: { tekst?: TekstHero }) {
  const tresci = { ...useTresciHero(), ...(tekst && { ...tekst, naglowekMobilny: tekst.naglowekPierwszy }) };

  return (
    <section className="relative w-full bg-white overflow-hidden flex flex-col items-center">

      {/* ========================================================= */}
      {/* EKRAN POWITALNY - styl Apple, cała wysokość ekranu (100svh). */}
      {/* Grafika tła (z sygnetem W) widoczna bez przyciemnienia      */}
      {/* u góry, blok tekstowy zepchnięty na dół, kicker nad H1.     */}
      {/* ========================================================= */}
      <div className="relative z-10 w-full h-svh min-h-[560px] overflow-hidden bg-black">

        {/* --- GRAFIKA TŁA (zawiera już sygnet W) - przycięta od góry, żeby było widać
             sam sygnet, a nie środek/dół zdjęcia --- */}
        <img
          src="/_resources/hero/tlo2.jfif"
          alt="Whiteslope Studio"
          className="absolute inset-0 w-full h-full object-cover object-top z-0"
        />

        {/* --- PRZYCIEMNIENIE: przezroczyste u góry (żeby sygnet W świecił bez przyciemnienia),
             ciemnieje dopiero w dolnej części, gdzie leży tekst --- */}
        <div
          className="absolute inset-0 z-[1] pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 42%, rgba(0,0,0,0.6) 68%, rgba(0,0,0,1) 100%)',
          }}
        />

        {/* --- TREŚĆ: sygnet W ma czystą przestrzeń u góry, blok tekstowy zepchnięty na dół (mt-auto) --- */}
        <div className="absolute inset-0 z-10 w-full max-w-[500px] mx-auto px-4 pt-[90px] pb-8 flex flex-col h-full">

          <div className="mt-auto flex flex-col items-start text-left max-w-[420px]">

            <OdznakiHeroMobilne />

            <h1 className="hero-mobile-h1 mb-4 text-[clamp(23px,6.1vw,28px)] leading-[1.25] text-white tracking-tight">
              {tresci.naglowekMobilny}<br />
              {tresci.naglowekDrugi.replace('\n', ' ')}
            </h1>

            <p className="mb-7 text-[14px] leading-relaxed text-gray-300 font-semibold text-balance">
              {tresci.opis}
            </p>

            <PrzyciskiHeroMobilne glowny={{ href: '/contact', tekst: tresci.wycenProjekt }} drugi={{ href: '#oferta', tekst: tresci.poznajUslugi }} />
          </div>
        </div>
      </div>
    </section>
  );
}

'use client';

import { useState, useEffect, type ReactNode } from 'react';

// 🚫 ANIMACJA INTRO - WYŁĄCZONA (odkomentuj jak chcesz wrócić)
// import IntroAnimation from '@/components/layout/IntroAnimation';

import HeroSection from '@/domeny/hero/SekcjaHero';
import LogoTicker from '@/components/sections/LogoTicker';
import ZespolPasek from '@/components/sections/ZespolPasek';


import NaszaOferta from '@/components/sections/NaszaOferta';
import WebsitesShowcase from '@/components/sections/WebsitesShowcase';
import WebsitesShowcaseMobile from '@/components/sections/WebsitesShowcaseMobile';


import { FAQSection } from '@/components/sections/FaqSection';

import HeroSectionMobile from '@/domeny/hero/SekcjaHeroMobile';
import type { TekstHero } from '@/domeny/hero/tresci';

import BriefSection from '@/components/sections/BriefSection';

import Reviews from '@/components/sections/Reviews';
import ReviewsMobile from '@/components/sections/ReviewsMobile';
import SpolecznoscStory from '@/components/sections/SpolecznoscStory';
import SekcjaRealizacji from '@/domeny/realizacje/SekcjaRealizacji';
import { FormularzPodHero } from '@/domeny/hero/FormularzPodHero';
import { HeroServiceWidget } from '@/domeny/hero/WyborUslug';
import { KrokiDzialania } from '@/domeny/wspolpraca/KrokiDzialania';
import { KrokiDzialaniaMobile } from '@/domeny/wspolpraca/KrokiDzialaniaMobile';
import SekcjaRealizacjiMobile from '@/domeny/realizacje/SekcjaRealizacjiMobile';


import ServicesShowcase from '@/components/sections/ServicesShowcase';
import ServicesShowcaseMobile from '@/components/sections/ServicesShowcaseMobile';


import VideoShowcase from '@/components/sections/VideoShowcase';
import VideoShowcaseMobile from '@/components/sections/VideoShowcaseMobile';


// 🎯 IMPORT PINNED SECTION (zaawansowany wrapper)

import TrustOverlay from '@/components/ui/TrustOverlay';
import { OknoOddzwonienia } from '@/domeny/strony/OknoOddzwonienia';
import LazyMount from '@/components/ui/LazyMount';


// Cala strona glowna jako jeden komponent. Uzywaja jej: strona glowna (/, /en) oraz strony miast (/<miasto>),
// ktore podmieniaja tylko tekst hero (naglowek pod intencje i akapit) oraz dodaja sekcje tuz pod hero (poHero).
export function StronaGlowna({ tekstHero, poHero }: { tekstHero?: TekstHero; poHero?: ReactNode }) {
  // ✅ OD RAZU POKAZUJEMY TREŚĆ (bez animacji intro)
  const [introCompleted] = useState(true);

  // ✅ FAZA 2b (14.07.2026): pierwsza wersja (pelny CSS dual-render dla wszystkich
  // 8 sekcji) poprawila LCP (6.5s -> 4.9s) ale pogorszyla FCP (1.1s -> 3.3s) i TBT,
  // bo caly DOM (w tym dwa rownolegle <video> w Hero) podwoil sie i musial sie
  // zhydrowac. Zawezono fix: TYLKO Hero (+ LogoTicker) renderuje sie natychmiast
  // przez CSS - to jedyna rzecz ktora wplywa na LCP/FCP (jest w pierwszym widoku).
  const [belowFoldMounted, setBelowFoldMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setBelowFoldMounted(true);
    setIsMobile(window.innerWidth < 768);

    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <main className="min-h-screen bg-black">
      {/* 🚫 ANIMACJA INTRO - WYŁĄCZONA */}

      {/* ✅ TREŚĆ GŁÓWNA */}
      {introCompleted && (
        <>
          {/* 🚀 HERO SECTION - zawsze natychmiast (SSR + CSS), to jedyna sekcja
              ktora wplywa na FCP/LCP bo jest w pierwszym widoku ekranu */}
          <div className="block md:hidden"><HeroSectionMobile tekst={tekstHero} /></div>
          <div className="hidden md:block"><HeroSection tekst={tekstHero} /></div>
          {poHero}

          {/* Pas logotypow tylko na komputerze: na telefonie loga stoja pod formularzem. */}
          <div className="hidden md:block">
            <LogoTicker />
          </div>
          {/* Telefon: kolejnosc hero, loga klientow, formularz (na komputerze loga ma LogoTicker wyzej) */}
          <div className="md:hidden">
            <HeroServiceWidget />
          </div>
          <FormularzPodHero />
          <ZespolPasek />

          {/* Telefon i komputer maja te sama kolejnosc sekcji. Sekcje ponizej pierwszego ekranu
              montuja sie dopiero przy zblizaniu do widoku (LazyMount), zeby nie blokowac startu strony. */}
          {belowFoldMounted && (
            <>
              {/* Miedzy zespolem a pasem "Nasza oferta" przejscie jest twarde (decyzja wlasciciela) */}
              <NaszaOferta skroty />
              <LazyMount>{isMobile ? <WebsitesShowcaseMobile /> : <WebsitesShowcase />}</LazyMount>
              <LazyMount>{isMobile ? <ServicesShowcaseMobile /> : <ServicesShowcase />}</LazyMount>
              <LazyMount>{isMobile ? <VideoShowcaseMobile /> : <VideoShowcase />}</LazyMount>

              <LazyMount>{isMobile ? <ReviewsMobile /> : <Reviews />}</LazyMount>
              <LazyMount>{isMobile ? <SekcjaRealizacjiMobile /> : <SekcjaRealizacji />}</LazyMount>
              <LazyMount>{isMobile ? <KrokiDzialaniaMobile /> : <KrokiDzialania />}</LazyMount>
              <LazyMount><SpolecznoscStory /></LazyMount>
              <LazyMount><BriefSection /></LazyMount>
              <LazyMount><FAQSection /></LazyMount>
            </>
          )}

          <TrustOverlay />
          {/* Okno "Nowy rok, nowa strona" (kod NOWYROK5): na komputerze otwiera sie samo raz na sesje, szczegoly w useWyzwalaczeOkna */}
          <OknoOddzwonienia />
        </>
      )}
    </main>
  );
}

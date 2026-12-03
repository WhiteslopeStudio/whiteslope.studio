'use client';

import { useState, useEffect } from 'react';

// 🚫 ANIMACJA INTRO - WYŁĄCZONA (odkomentuj jak chcesz wrócić)
// import IntroAnimation from '@/components/layout/IntroAnimation';

import HeroSection from '@/components/sections/HeroSection';
import LogoTicker from '../components/sections/LogoTicker';
import ZespolPasek from '@/components/sections/ZespolPasek';

import AboutUsSectionMobile from '@/components/sections/AboutUsMobile';

import NaszaOferta from '@/components/sections/NaszaOferta';
import WebsitesShowcase from '@/components/sections/WebsitesShowcase';
import WebsitesShowcaseMobile from '@/components/sections/WebsitesShowcaseMobile';

import { PortfolioSection } from '@/components/sections/PortfolioSection';

import { FAQSection } from '@/components/sections/FaqSection';
import { FAQSectionMobile } from '@/components/sections/FaqSectionMobile';

import HeroSectionMobile from '@/components/sections/HeroSectionMobile';

import BriefSection from '@/components/sections/BriefSection';
import BriefSectionMobile from '@/components/sections/BriefSectionMobile';
import MapaKontakt from '@/components/sections/MapaKontakt';

import Reviews from '@/components/sections/Reviews';
import SpolecznoscStory from '@/components/sections/SpolecznoscStory';
import SekcjaRealizacji from '@/domeny/realizacje/SekcjaRealizacji';
import { KrokiDzialania } from '@/domeny/wspolpraca/KrokiDzialania';
import SekcjaRealizacjiMobile from '@/domeny/realizacje/SekcjaRealizacjiMobile';
import StoriesFeedMobile from '@/components/sections/StoriesFeedMobile';
import ReviewsMobile from '@/components/sections/ReviewsMobile';



import ServicesShowcase from '@/components/sections/ServicesShowcase';
import ServicesShowcaseMobile from '@/components/sections/ServicesShowcaseMobile';


import VideoShowcase from '@/components/sections/VideoShowcase';
import VideoShowcaseMobile from '@/components/sections/VideoShowcaseMobile';


// 🎯 IMPORT PINNED SECTION (zaawansowany wrapper)

import TrustOverlay from '@/components/ui/TrustOverlay';
import LazyMount from '@/components/ui/LazyMount';


export default function HomePage() {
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
          <div className="block md:hidden"><HeroSectionMobile /></div>
          <div className="hidden md:block"><HeroSection /></div>

          {/* 📱 Na mobile te 3 duże karty usług (Strony/SaaS, Automatyzacje/AI,
              Marketing/Wideo) siedzą teraz od razu pod Hero, zamiast prostej listy
              linków - tak jak w mockupie Apple. Na desktopie zostają tam gdzie były
              (niżej, w sekcji "belowFoldMounted"), więc nic tam nie ruszamy. */}
          {belowFoldMounted && (
            <div className="block md:hidden">
              <LazyMount><WebsitesShowcaseMobile /></LazyMount>
              <LazyMount><ServicesShowcaseMobile /></LazyMount>
              <LazyMount><VideoShowcaseMobile /></LazyMount>
            </div>
          )}

          {/* Na mobile pas logotypow siedzi juz w Hero (HeroServiceWidget), wiec ticker
              pod sekcja wideo pokazujemy tylko na desktopie - inaczej te same loga
              powtarzalyby sie dwa razy na jednym ekranie. */}
          <div className="hidden md:block">
            <LogoTicker />
            <ZespolPasek />
          </div>

          {/* ✅ FAZA 3 (16.07.2026): sekcje ponizej fold nie wplywaja na LCP, ale
              montowanie ich WSZYSTKICH naraz zaraz po hydracji odpalalo caly ich
              JS (gsap/locomotive-scroll/framer-motion w kazdej sekcji) jedna salwa
              - realny trace Performance pokazal 4,6s scriptingu blokujacego watek
              glowny. Kazda sekcja montuje sie teraz osobno przez LazyMount
              (IntersectionObserver, rootMargin 800px) dopiero gdy realnie zbliza
              sie do widoku - rozklada koszt JS w czasie zamiast odpalac go naraz. */}
          {belowFoldMounted && (
            <>
              {/* Na mobile nagłówek "Sprawdź, jak możemy pomóc Twojej firmie" został usunięty
                  - karty usług są już wyżej, zaraz pod Hero, więc wstęp był zbędny. */}

              {/* 🌐 WEBSITES & SAAS SHOWCASE - na mobile jest już wyżej, zaraz pod Hero */}
              {/* Niebieski pas "Nasza oferta" tylko na desktopie, płynnie łączy się z gradientem sekcji ze stronami */}
              {!isMobile && <NaszaOferta />}
              {!isMobile && <LazyMount><WebsitesShowcase /></LazyMount>}

              {/* 🛠️ SERVICES SHOWCASE - na mobile jest już wyżej, zaraz pod Hero */}
              {!isMobile && <LazyMount><ServicesShowcase /></LazyMount>}

              {/* 🎬 VIDEO & MARKETING SHOWCASE - na mobile jest już wyżej, zaraz pod Hero */}
              {!isMobile && <LazyMount><VideoShowcase /></LazyMount>}

              {/* Opinie - niżej, tak samo jak na mobile (po trzech kartach usług) */}
              <LazyMount>{isMobile ? <ReviewsMobile /> : <Reviews />}</LazyMount>

              {/* Ostatnie realizacje: pod opiniami */}
              <LazyMount>{isMobile ? <SekcjaRealizacjiMobile /> : <SekcjaRealizacji />}</LazyMount>
              {!isMobile && <LazyMount><KrokiDzialania /></LazyMount>}

              {/* Instagram - "Whiteslope Stories", osobna wersja na mobile i desktop */}
              <LazyMount>{isMobile ? <StoriesFeedMobile /> : <SpolecznoscStory />}</LazyMount>

              {/* O nas: na desktopie sekcja usunięta, zostaje tylko wersja mobilna */}
              {isMobile && <LazyMount><AboutUsSectionMobile /></LazyMount>}

              <LazyMount>{isMobile ? <BriefSectionMobile /> : <BriefSection />}</LazyMount>

              {/* 🗺️ MAPA */}
              <LazyMount><MapaKontakt /></LazyMount>

              {/* ❓ FAQ */}
              <LazyMount>{isMobile ? <FAQSectionMobile /> : <FAQSection />}</LazyMount>
            </>
          )}

          <TrustOverlay />
        </>
      )}
    </main>
  );
}

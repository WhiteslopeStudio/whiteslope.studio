'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Phone, X } from 'lucide-react';
import EmblematBadge from '@/components/ui/EmblematBadge';
import { IkonaLokalizacji, IkonaPlatnosci, IkonaPotwierdzenia } from '@/components/ui/BadgeIcons';
import KartaPrezent from '@/components/ui/KartaPrezent';
import KartaKontakt from '@/components/ui/KartaKontakt';

function AnimatedBlock({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
        filter: isVisible ? 'blur(0px)' : 'blur(8px)',
        transition: 'all 1s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      {children}
    </div>
  );
}

export default function HeroSection() {
  // Modal z filmem YT, otwierany przyciskiem "Zobacz film" (tak samo jak na mobile)
  const [czyFilmOtwarty, setCzyFilmOtwarty] = useState(false);

  // FAZA 2c: ten komponent i HeroSectionMobile sa oba w DOM naraz (CSS decyduje
  // ktory jest widoczny), wiec nie mozemy dac <video src=...> na sztywno - oba
  // probowalyby ladowac to samo 1.3MB wideo rownolegle. src wstawiamy dopiero
  // gdy matchMedia potwierdzi ze TA wersja (desktop, min-width 768px) jest
  // faktycznie widoczna.
  const [videoSrc, setVideoSrc] = useState<string | undefined>(undefined);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setVideoSrc(mq.matches ? '/animationHero/HeroShowReel.mp4' : undefined);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return (
    <section className="relative mx-auto mb-4 md:mb-6 bg-[#141414] rounded-xl md:rounded-[16px] md:h-[96svh] md:min-h-[720px] overflow-hidden overflow-x-hidden">

      {/* --- WIDEO W TLE (bez zmian) --- */}
      <div className="absolute inset-0 z-0 flex justify-center pointer-events-none">
        <div className="relative w-full h-full overflow-hidden">
          <video
            autoPlay
            loop
            muted
            playsInline
            aria-hidden="true"
            poster="/animationHero/HeroShowReel-poster.jpg"
            preload="auto"
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover scale-[1.2]"
            src={videoSrc}
          />
        </div>
      </div>

      {/* --- PRZYCIEMNIENIE: jak na mobile - góra czysta, ciemnieje ku dołowi, gdzie leży tekst --- */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(0,0,0,0.12) 0%, rgba(0,0,0,0.05) 38%, rgba(0,0,0,0.55) 70%, rgba(0,0,0,0.92) 100%)',
        }}
      />
      {/* Delikatne zaciemnienie od lewej strony, żeby tekst był czytelny na każdym kadrze filmu */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, rgba(0,0,0,0.38) 0%, rgba(0,0,0,0.12) 45%, rgba(0,0,0,0) 70%)',
        }}
      />

      {/* --- TREŚĆ: ten sam blok co na mobile (plakietka, H1, opis, dwa przyciski), przy dolnej krawędzi --- */}
      <div className="relative z-10 h-full w-full max-w-[1640px] mx-auto px-12 pt-[120px] pb-20 flex flex-col justify-end items-start text-left">
        <div className="flex flex-col items-start">

          <AnimatedBlock delay={100} className="relative z-20">
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <EmblematBadge
                ikona={<IkonaPotwierdzenia />}
                podpowiedz="Wycenę dostajesz do 48 godzin od opisu projektu."
              >
                Błyskawiczna wycena
              </EmblematBadge>
              <EmblematBadge
                ikona={<IkonaLokalizacji />}
                podpowiedz="Jesteśmy z Białegostoku. Działamy zdalnie."
              >
                Białystok i Podlasie
              </EmblematBadge>
              <EmblematBadge
                ikona={<IkonaPlatnosci />}
                podpowiedz="Dotyczy tylko projektów stron internetowych."
              >
                Płatność po realizacji
              </EmblematBadge>
            </div>
          </AnimatedBlock>

          <AnimatedBlock delay={250}>
            <h1 className="hero-mobile-h1 mb-6 w-max max-w-[calc(100vw-96px)] text-[clamp(38px,4vw,64px)] leading-[1.02] text-white tracking-tight [text-shadow:0_4px_40px_rgba(0,0,0,0.55)]">
              <span className="block whitespace-nowrap">Strony, e-produkty, marketing,</span>
              <span className="block whitespace-nowrap">które dowożą.</span>
            </h1>
          </AnimatedBlock>

          <AnimatedBlock delay={400}>
            <p className="mb-10 max-w-[560px] text-[18px] leading-relaxed text-gray-300 font-medium text-balance [text-shadow:0_1px_4px_rgba(0,0,0,0.5)]">
              Łączymy web development, marketing i automatyzację, by realnie przynosić zapytania.
            </p>
          </AnimatedBlock>

          <AnimatedBlock delay={550}>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="#websites"
                className="shadow-[0_16px_48px_rgba(0,0,0,0.45)] px-7 py-3 bg-white text-black font-normal rounded-full flex items-center justify-center gap-2 text-[15px] transition-all duration-300 hover:bg-white/90 active:scale-95 group whitespace-nowrap"
              >
                Poznaj nasze usługi
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/contact"
                prefetch={false}
                className="cursor-pointer shadow-[0_8px_24px_rgba(0,0,0,0.30)] px-7 py-3 bg-black text-white font-normal rounded-full flex items-center justify-center gap-2 text-[15px] transition-all duration-300 hover:bg-neutral-900 active:scale-95 whitespace-nowrap"
              >
                <Phone className="w-4 h-4" />
                Umów rozmowę
              </Link>
            </div>
          </AnimatedBlock>

        </div>

        {/* --- KARTA AKCJI (prawy dolny róg, tylko desktop): bezpłatna wizualizacja strony.
            Prowadzi na /darmowy-projekt, gdzie jest formularz kontaktowy. Pod nią mała karta
            szybkiego kontaktu; całość wyżej niż pływający przycisk "Szybki kontakt". --- */}
        <div className="absolute bottom-[100px] right-12 hidden w-[320px] flex-col gap-3 lg:flex">
          <AnimatedBlock delay={750}>
            <KartaPrezent />
          </AnimatedBlock>
          <AnimatedBlock delay={900}>
            <KartaKontakt />
          </AnimatedBlock>
        </div>
      </div>

      {/* --- MODAL Z FILMEM YT --- */}
      {czyFilmOtwarty && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-5"
          onClick={() => setCzyFilmOtwarty(false)}
        >
          <button
            type="button"
            onClick={() => setCzyFilmOtwarty(false)}
            aria-label="Zamknij film"
            className="absolute top-6 right-6 text-white/80 hover:text-white transition-colors"
          >
            <X className="w-7 h-7" />
          </button>
          <div
            className="w-full max-w-[960px] aspect-video rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/_4TJyWuqkUk?autoplay=1"
              title="Whiteslope Studio - film"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </section>
  );
}

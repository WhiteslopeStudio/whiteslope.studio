'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { MILISEKUNDY_ZDJECIA, useSekwencjaTla } from './useSekwencjaTla';

// Zdjecia projektow pokazywane miedzy kolejnymi odtworzeniami filmu, w tej kolejnosci.
const ZDJECIA_PROJEKTOW = [
  { src: '/_resources/realizacje/hmn-audio.webp', pozycja: 'center' },
  // mniejsza druga liczba = urzadzenie stoi nizej w kadrze
  { src: '/_resources/realizacje/uroczyscie.webp', pozycja: '50% 55%' },
  { src: '/_resources/stronyInternetowe/DamianBogdanowicz.webp', pozycja: '50% 38%' },
] as const;

const PRZENIKANIE_MS = 700;

// Tlo hero na komputerze: film i zdjecia projektow z powolnym przyblizaniem.
export function TloHero() {
  const { film, numerZdjecia, sprawdzanie_czasu, przechodzenie_do_zdjec, uruchamianie_filmu } = useSekwencjaTla(ZDJECIA_PROJEKTOW.length);
  // Wersja na komputer i na telefon sa naraz w DOM, wiec film i zdjecia laduje sie
  // dopiero po potwierdzeniu, ze widoczna jest ta (min. 768px).
  const [komputer, ustawianie_komputera] = useState(false);

  useEffect(() => {
    const zapytanie = window.matchMedia('(min-width: 768px)');
    const sprawdzanie_szerokosci = () => ustawianie_komputera(zapytanie.matches);
    sprawdzanie_szerokosci();
    zapytanie.addEventListener('change', sprawdzanie_szerokosci);
    return () => zapytanie.removeEventListener('change', sprawdzanie_szerokosci);
  }, []);

  // Po ustawieniu adresu filmu (dopiero na komputerze) uruchamiamy go samodzielnie.
  useEffect(() => {
    if (komputer) uruchamianie_filmu();
  }, [komputer, uruchamianie_filmu]);

  return (
    <div aria-hidden="true" className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      <video
        ref={film}
        autoPlay
        muted
        playsInline
        poster="/animationHero/HeroShowReel-poster.jpg"
        preload="auto"
        fetchPriority="high"
        className="absolute inset-0 h-full w-full scale-[1.2] object-cover"
        src={komputer ? '/animationHero/HeroShowReel.mp4' : undefined}
        onLoadedData={uruchamianie_filmu}
        onCanPlay={uruchamianie_filmu}
        onTimeUpdate={sprawdzanie_czasu}
        onEnded={przechodzenie_do_zdjec}
      />
      {komputer && ZDJECIA_PROJEKTOW.map((zdjecie, numer) => {
        // Poprzednie zdjecie zostaje pod spodem, az nastepne w pelni je przykryje.
        const widoczne = numerZdjecia === numer || numerZdjecia === numer + 1;
        return (
          <div
            key={zdjecie.src}
            data-zdjecie={numer}
            className="absolute inset-0"
            style={{ opacity: widoczne ? 1 : 0, transition: `opacity ${PRZENIKANIE_MS}ms ease` }}
          >
            <Image
              src={zdjecie.src}
              alt=""
              fill
              sizes="100vw"
              className="object-cover motion-reduce:!transform-none"
              style={{
                objectPosition: zdjecie.pozycja,
                transformOrigin: zdjecie.pozycja,
                transform: widoczne ? 'scale(1.18)' : 'scale(1)',
                // Przyblizenie trwa caly czas pokazu; do poczatku wraca dopiero po zniknieciu.
                transition: widoczne
                  ? `transform ${MILISEKUNDY_ZDJECIA + PRZENIKANIE_MS}ms linear`
                  : `transform 0ms linear ${PRZENIKANIE_MS}ms`,
              }}
            />
          </div>
        );
      })}
    </div>
  );
}

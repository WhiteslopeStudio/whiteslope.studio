'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

// Zdjecia gotowych stron pokazywane w tle hero uslugi, jedno po drugim z powolnym przyblizaniem.
const ZDJECIA_STRON = [
  { src: '/_resources/realizacje/hmn-audio.webp', pozycja: 'center' },
  { src: '/_resources/realizacje/uroczyscie.webp', pozycja: '50% 55%' },
  { src: '/_resources/stronyInternetowe/DamianBogdanowicz.webp', pozycja: '50% 38%' },
  { src: '/_resources/stronyInternetowe/WieslawskiStudio.webp', pozycja: 'center' },
] as const;

const CZAS_ZDJECIA_MS = 5000;

export function TloZdjeciaStron() {
  const [numer, ustawianie_numeru] = useState(0);

  useEffect(() => {
    const zegar = setInterval(() => ustawianie_numeru((biezacy) => (biezacy + 1) % ZDJECIA_STRON.length), CZAS_ZDJECIA_MS);
    return () => clearInterval(zegar);
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {ZDJECIA_STRON.map((zdjecie, indeks) => {
        const widoczne = indeks === numer;
        return (
          <Image
            key={zdjecie.src}
            src={zdjecie.src}
            alt=""
            fill
            sizes="100vw"
            priority={indeks === 0}
            className="object-cover motion-reduce:!transform-none"
            style={{
              objectPosition: zdjecie.pozycja,
              opacity: widoczne ? 1 : 0,
              transform: widoczne ? 'scale(1.12)' : 'scale(1)',
              transition: `opacity 900ms ease, transform ${widoczne ? CZAS_ZDJECIA_MS + 900 : 0}ms linear`,
            }}
          />
        );
      })}
    </div>
  );
}

'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { REALIZACJE } from './realizacje';

const CZAS_ZMIANY_MS = 3500;

// Mocno rozmyte zdjecia realizacji pod trescia, zmieniajace sie plynnie jedno w drugie, z ciemna warstwa dla czytelnosci.
// "klasy" ustawiaja polozenie: domyslnie wypelnia rodzica (musi miec "relative isolate overflow-hidden"), w oknie jest to "fixed inset-0 -z-10".
export function TloZRealizacji({ klasy = 'absolute inset-0 -z-10' }: { klasy?: string }) {
  const [aktywne, ustawianie_aktywnego] = useState(0);

  useEffect(() => {
    const licznik = setInterval(() => ustawianie_aktywnego((poprzednie) => (poprzednie + 1) % REALIZACJE.length), CZAS_ZMIANY_MS);
    return () => clearInterval(licznik);
  }, []);

  return (
    <div aria-hidden="true" className={`${klasy} overflow-hidden bg-zinc-950`}>
      {REALIZACJE.map((realizacja, numer) => (
        <Image
          key={realizacja.src}
          src={realizacja.src}
          alt=""
          fill
          sizes="50vw"
          priority={numer === 0}
          className={`scale-125 object-cover blur-[28px] saturate-150 transition-opacity duration-1000 ease-out ${numer === aktywne ? 'opacity-100' : 'opacity-0'}`}
        />
      ))}
      <div className="absolute inset-0 bg-black/65" />
    </div>
  );
}

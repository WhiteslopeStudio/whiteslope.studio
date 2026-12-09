'use client';

import { useRef } from 'react';
import { useRozmiar } from '@/wspolne/hooki/useRozmiar';
import { useRuchKafelkow } from '@/wspolne/hooki/useRuchKafelkow';
import { KsztaltKafelka } from './KsztaltKafelka';
import { LICZBA_WIERSZY } from './siatkaKafelkow';

// Ozywiony wzor z plaskich ksztaltow (trojkaty, kolko, cwiartki) w kolorze tla sekcji powyzej, zwisajacych z gornej krawedzi bialej sekcji.
// Ksztalty leza w kwadratowej siatce i przesuwaja sie tylko po niej, o jedno pole na raz, zawsze na wolne pola, wiec nigdy na siebie nie nachodza.
// Co jakis czas ktorys obraca sie o 90 stopni albo zmienia ksztalt. Logika: siatkaKafelkow.ts, rysunek: KsztaltKafelka.tsx, stan: useRuchKafelkow.ts.
// Rysunek jest dekoracja: nie lapie myszy i lezy pod trescia.
const PRZESUNIECIE = 'transition-transform duration-[900ms] ease-[cubic-bezier(0.65,0,0.35,1)]';

export function NachodzaceKsztalty({ className = '' }: { className?: string }) {
  const pole = useRef<HTMLDivElement>(null);
  const { szerokosc } = useRozmiar(pole, { szerokosc: 0, wysokosc: 0 });
  const { kafelki, bok_pola } = useRuchKafelkow(szerokosc);

  return (
    <div
      ref={pole}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 top-0 ${className}`}
      style={{ height: bok_pola ? bok_pola * LICZBA_WIERSZY : 112 }}
    >
      {kafelki.map((kafelek) => (
        <div
          key={kafelek.id}
          className={`absolute left-0 top-0 ${PRZESUNIECIE}`}
          style={{
            width: kafelek.bok * bok_pola,
            height: kafelek.bok * bok_pola,
            transform: `translate(${kafelek.kolumna * bok_pola}px, ${kafelek.wiersz * bok_pola}px)`,
          }}
        >
          <KsztaltKafelka rodzaj={kafelek.rodzaj} obrot={kafelek.obrot} wersja={kafelek.wersja} />
        </div>
      ))}
    </div>
  );
}

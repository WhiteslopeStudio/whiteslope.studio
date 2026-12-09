'use client';

import { useRef } from 'react';
import { useRozmiar } from '@/wspolne/hooki/useRozmiar';
import { useRuchKafelkow } from '@/wspolne/hooki/useRuchKafelkow';
import { KsztaltKafelka } from './KsztaltKafelka';
import { LICZBA_WIERSZY } from './siatkaKafelkow';

// Ozywiony wzor z plaskich ksztaltow (trojkaty, kolko, cwiartki) w kolorze tla sekcji powyzej, zwisajacych z gornej krawedzi bialej sekcji.
// Ramka ma taka sama szerokosc i marginesy jak tresc sekcji (max 1640 px, px-6, od md px-12), a ksztalty wyjezdzaja i wjezdzaja przez jej krawedzie.
// Kafelki jada po siatce jak tasma, o jedno pole na raz, wiec nigdy na siebie nie nachodza, a po kazdym obiegu wracaja jako nowy ksztalt.
// Logika: siatkaKafelkow.ts, rysunek: KsztaltKafelka.tsx, stan: useRuchKafelkow.ts. Rysunek jest dekoracja: nie lapie myszy i lezy pod trescia.
const PRZESUNIECIE = 'transition-transform duration-[900ms] ease-[cubic-bezier(0.65,0,0.35,1)]';

export function NachodzaceKsztalty({ className = '' }: { className?: string }) {
  const pole = useRef<HTMLDivElement>(null);
  const { szerokosc } = useRozmiar(pole, { szerokosc: 0, wysokosc: 0 });
  const { kafelki, bok_pola } = useRuchKafelkow(szerokosc);

  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 top-0 ${className}`}>
      <div className="mx-auto w-full max-w-[1640px] px-6 md:px-12">
        <div ref={pole} className="relative overflow-hidden" style={{ height: bok_pola ? bok_pola * LICZBA_WIERSZY : 112 }}>
          {kafelki.map((kafelek) => (
            <div
              key={kafelek.id}
              className={`absolute left-0 top-0 ${kafelek.skok ? '' : PRZESUNIECIE}`}
              style={{
                width: kafelek.bok * bok_pola,
                height: kafelek.bok * bok_pola,
                transform: `translate(${kafelek.pozycja * bok_pola}px, 0px)`,
              }}
            >
              <KsztaltKafelka rodzaj={kafelek.rodzaj} obrot={kafelek.obrot} wersja={kafelek.wersja} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

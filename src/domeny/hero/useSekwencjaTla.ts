'use client';

import { useEffect, useRef, useState } from 'react';

export const SEKUNDY_FILMU = 5.5;
export const MILISEKUNDY_ZDJECIA = 2500;

// Tlo hero: film gra przez SEKUNDY_FILMU, potem kolejno zdjecia projektow i znow film od poczatku.
// "numerZdjecia" rowny -1 oznacza, ze widac film.
export function useSekwencjaTla(liczbaZdjec: number) {
  const film = useRef<HTMLVideoElement>(null);
  const [numerZdjecia, ustawianie_numeru] = useState(-1);

  useEffect(() => {
    if (numerZdjecia < 0) return;
    const odliczanie = setTimeout(() => {
      if (numerZdjecia < liczbaZdjec - 1) {
        ustawianie_numeru(numerZdjecia + 1);
        return;
      }
      if (film.current) {
        film.current.currentTime = 0;
        film.current.play().catch(() => {});
      }
      ustawianie_numeru(-1);
    }, MILISEKUNDY_ZDJECIA);
    return () => clearTimeout(odliczanie);
  }, [numerZdjecia, liczbaZdjec]);

  const przechodzenie_do_zdjec = () => {
    film.current?.pause();
    ustawianie_numeru((numer) => (numer < 0 ? 0 : numer));
  };

  const sprawdzanie_czasu = () => {
    if (film.current && film.current.currentTime >= SEKUNDY_FILMU) przechodzenie_do_zdjec();
  };

  return { film, numerZdjecia, sprawdzanie_czasu, przechodzenie_do_zdjec };
}

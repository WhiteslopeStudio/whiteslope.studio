'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

export const SEKUNDY_FILMU = 5.5;
export const MILISEKUNDY_ZDJECIA = 2500;
const ZDARZENIA_PONOWIENIA = ['pointerdown', 'touchstart', 'keydown', 'wheel', 'scroll'] as const;

// Tlo hero: film gra przez SEKUNDY_FILMU, potem kolejno zdjecia projektow i znow film od poczatku.
// "numerZdjecia" rowny -1 oznacza, ze widac film.
export function useSekwencjaTla(liczbaZdjec: number) {
  const film = useRef<HTMLVideoElement>(null);
  const [numerZdjecia, ustawianie_numeru] = useState(-1);
  // Podczas pokazu zdjec film ma stac, wiec uruchamianie_filmu musi o tym wiedziec.
  const pokaz_zdjec = useRef(false);

  useEffect(() => {
    pokaz_zdjec.current = numerZdjecia >= 0;
  }, [numerZdjecia]);

  // Safari (komputer i telefon) nie zawsze rusza film z atrybutem autoPlay, gdy adres filmu ustawia sie
  // dopiero po zaladowaniu strony, a React nie zapisuje atrybutu "muted" w HTML z serwera. Dlatego film
  // wyciszamy i uruchamiamy sami. Jesli przegladarka odmowi (np. tryb oszczedzania energii),
  // ponawiamy probe przy pierwszym dotknieciu, kliknieciu, przewinieciu albo klawiszu.
  const uruchamianie_filmu = useCallback(() => {
    const element = film.current;
    if (!element || !element.paused || pokaz_zdjec.current) return;
    element.muted = true;
    element.play().catch(() => {
      const ponawianie = () => {
        ZDARZENIA_PONOWIENIA.forEach((zdarzenie) => window.removeEventListener(zdarzenie, ponawianie));
        uruchamianie_filmu();
      };
      ZDARZENIA_PONOWIENIA.forEach((zdarzenie) => window.addEventListener(zdarzenie, ponawianie, { once: true, passive: true }));
    });
  }, []);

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

  return { film, numerZdjecia, sprawdzanie_czasu, przechodzenie_do_zdjec, uruchamianie_filmu };
}

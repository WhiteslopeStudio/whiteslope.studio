'use client';

import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';

const CZAS_PRZEJSCIA_MS = 900;
const CZAS_PO_DOTKNIECIU_MS = 6000;

// Łagodny start i łagodne hamowanie (jak cubic-bezier(0.65, 0, 0.35, 1))
const krzywa_przyspieszenia = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// Poziomy przewijak z przyciąganiem: co "czasMs" płynnie przechodzi do następnego elementu
// (po ostatnim wraca na początek). Stoi, gdy "aktywne" jest fałszem albo gdy użytkownik dotyka listy
// (wraca po CZAS_PO_DOTKNIECIU_MS od ostatniego ruchu). Zwraca numer elementu najbliżej lewej krawędzi.
export function usePrzewijakAutomatyczny(
  ref: RefObject<HTMLElement | null>,
  liczba: number,
  czasMs: number,
  aktywne: boolean,
) {
  const [numer, ustawianie_numeru] = useState(0);
  const ostatniRuchUzytkownika = useRef(0);
  const animacjaTrwa = useRef(false);

  const pozycja_elementu = (lista: HTMLElement, n: number) => {
    const element = lista.children[n] as HTMLElement | undefined;
    return element ? element.offsetLeft - (lista.children[0] as HTMLElement).offsetLeft : 0;
  };

  const przechodzenie_do = useCallback(
    (n: number) => {
      const lista = ref.current;
      if (!lista) return;
      const start = lista.scrollLeft;
      const cel = Math.min(pozycja_elementu(lista, n), lista.scrollWidth - lista.clientWidth);
      const poczatek = performance.now();
      animacjaTrwa.current = true;
      lista.style.scrollSnapType = 'none';
      const krok = (teraz: number) => {
        const postep = Math.min((teraz - poczatek) / CZAS_PRZEJSCIA_MS, 1);
        lista.scrollLeft = start + (cel - start) * krzywa_przyspieszenia(postep);
        if (postep < 1) {
          requestAnimationFrame(krok);
        } else {
          lista.style.scrollSnapType = '';
          animacjaTrwa.current = false;
        }
      };
      requestAnimationFrame(krok);
    },
    [ref],
  );

  // Numer aktywnego elementu z położenia przewijania
  useEffect(() => {
    const lista = ref.current;
    if (!lista) return;
    const przy_przewijaniu = () => {
      const odstep = lista.scrollLeft;
      let najblizszy = 0;
      let najmniejszaRoznica = Infinity;
      for (let n = 0; n < liczba; n++) {
        const roznica = Math.abs(pozycja_elementu(lista, n) - odstep);
        if (roznica < najmniejszaRoznica) {
          najmniejszaRoznica = roznica;
          najblizszy = n;
        }
      }
      ustawianie_numeru(najblizszy);
    };
    const przy_dotknieciu = () => {
      ostatniRuchUzytkownika.current = Date.now();
    };
    lista.addEventListener('scroll', przy_przewijaniu, { passive: true });
    lista.addEventListener('touchstart', przy_dotknieciu, { passive: true });
    lista.addEventListener('pointerdown', przy_dotknieciu, { passive: true });
    return () => {
      lista.removeEventListener('scroll', przy_przewijaniu);
      lista.removeEventListener('touchstart', przy_dotknieciu);
      lista.removeEventListener('pointerdown', przy_dotknieciu);
    };
  }, [ref, liczba]);

  // Automatyczne przejście do następnego elementu
  useEffect(() => {
    if (!aktywne || liczba < 2) return;
    const odliczanie = setInterval(() => {
      if (animacjaTrwa.current) return;
      if (Date.now() - ostatniRuchUzytkownika.current < CZAS_PO_DOTKNIECIU_MS) return;
      przechodzenie_do((numer + 1) % liczba);
    }, czasMs);
    return () => clearInterval(odliczanie);
  }, [aktywne, liczba, czasMs, numer, przechodzenie_do]);

  return { numer, przechodzenie_do };
}

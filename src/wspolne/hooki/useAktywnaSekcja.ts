'use client';

import { useEffect, useState } from 'react';

// Zwraca identyfikator sekcji, ktora w tej chwili jest "w czytaniu": ostatniej, ktorej gorna krawedz
// minela linie na ok. 35% wysokosci okna. Sluzy do podswietlania biezacej pozycji w spisie tresci.
// Sekcje musza stac w kodzie w takiej samej kolejnosci jak identyfikatory.
export function useAktywnaSekcja(identyfikatory: readonly string[]) {
  const [aktywna, ustawianie_aktywnej] = useState<string | null>(null);
  const klucz = identyfikatory.join('|');

  useEffect(() => {
    const kolejnosc = klucz.split('|');
    let klatka = 0;

    const obliczanie = () => {
      klatka = 0;
      const granica = window.innerHeight * 0.35;
      let wynik: string | null = null;
      for (const id of kolejnosc) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= granica) wynik = id;
      }
      ustawianie_aktywnej(wynik);
    };

    const planowanie = () => {
      if (!klatka) klatka = requestAnimationFrame(obliczanie);
    };

    obliczanie();
    window.addEventListener('scroll', planowanie, { passive: true });
    window.addEventListener('resize', planowanie);
    return () => {
      if (klatka) cancelAnimationFrame(klatka);
      window.removeEventListener('scroll', planowanie);
      window.removeEventListener('resize', planowanie);
    };
  }, [klucz]);

  return aktywna;
}

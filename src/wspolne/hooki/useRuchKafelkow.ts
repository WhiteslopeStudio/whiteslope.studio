'use client';

import { useEffect, useState } from 'react';
import { budowanie_ukladu_poczatkowego, krok_tasmy, liczenie_kolumn, type Kafelek } from '@/wspolne/ui/siatkaKafelkow';

const BOK_POLA_DESKTOP = 56;
const BOK_POLA_MOBILE = 28;
const PROG_DESKTOPU = 768;
const ODSTEP_KROKOW_MS = 1100;

// Stan ozywionej tasmy kafelkow dla ramki o podanej szerokosci. Liczba kolumn dobiera sie tak, by pole bylo kwadratem o boku bliskim 56 px
// (28 px na waskim ekranie), a bok pola jest doliczany z szerokosci, wiec uklad siega dokladnie od lewej do prawej krawedzi ramki.
// Przy ustawieniu systemu "ogranicz ruch" kafelki stoja w ukladzie wyjsciowym.
export function useRuchKafelkow(szerokosc: number) {
  const bok_bazowy = szerokosc >= PROG_DESKTOPU ? BOK_POLA_DESKTOP : BOK_POLA_MOBILE;
  const kolumny = szerokosc ? liczenie_kolumn(szerokosc, bok_bazowy) : 0;
  const bok_pola = kolumny ? szerokosc / kolumny : 0;
  const [kafelki, ustawianie_kafelkow] = useState<Kafelek[]>([]);

  useEffect(() => {
    if (!kolumny) return;
    ustawianie_kafelkow(budowanie_ukladu_poczatkowego(kolumny));
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const zegar = window.setInterval(() => {
      if (document.hidden) return;
      ustawianie_kafelkow((poprzednie) => krok_tasmy(poprzednie, kolumny));
    }, ODSTEP_KROKOW_MS);
    return () => window.clearInterval(zegar);
  }, [kolumny]);

  return { kafelki, bok_pola };
}

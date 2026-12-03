'use client';

import { useEffect, useState } from 'react';

// Liczy od zera do wartosci docelowej, gdy tylko wlaczony jest znacznik "start".
export function useLiczenieDo(cel: number, start: boolean, czasMs = 1600) {
  const [wartosc, setWartosc] = useState(0);

  useEffect(() => {
    if (!start) return;
    let klatka = 0;
    const poczatek = performance.now();
    const krok = (teraz: number) => {
      const postep = Math.min(1, (teraz - poczatek) / czasMs);
      const wygladzony = 1 - Math.pow(1 - postep, 3);
      setWartosc(cel * wygladzony);
      if (postep < 1) klatka = requestAnimationFrame(krok);
    };
    klatka = requestAnimationFrame(krok);
    return () => cancelAnimationFrame(klatka);
  }, [cel, start, czasMs]);

  return wartosc;
}

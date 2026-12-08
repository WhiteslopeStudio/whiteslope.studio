'use client';

import { useEffect, useState } from 'react';

// Co "czasMs" przechodzi do nastepnej pozycji (po ostatniej wraca na poczatek). Przelaczanie stoi,
// gdy "wstrzymane" jest prawda albo gdy sekcja nie jest widoczna ("aktywne" = false).
// Reczny wybor pozycji (ustawianie) tez zaczyna odliczanie od nowa.
export function useAutoprzelaczanie(liczba: number, czasMs: number, aktywne: boolean, wstrzymane: boolean) {
  const [numer, ustawianie_numeru] = useState(0);

  useEffect(() => {
    if (!aktywne || wstrzymane || liczba < 2) return;
    const odliczanie = setTimeout(() => ustawianie_numeru((biezacy) => (biezacy + 1) % liczba), czasMs);
    return () => clearTimeout(odliczanie);
  }, [numer, liczba, czasMs, aktywne, wstrzymane]);

  return { numer, ustawianie_numeru };
}

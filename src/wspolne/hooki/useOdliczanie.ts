'use client';

import { useEffect, useState } from 'react';

export type StanOdliczania = { dni: number; godziny: number; minuty: number; sekundy: number; zakonczone: boolean };

function obliczanie_stanu(cel_ms: number): StanOdliczania {
  const pozostalo = Math.max(0, cel_ms - Date.now());
  const sekundy_lacznie = Math.floor(pozostalo / 1000);
  return {
    dni: Math.floor(sekundy_lacznie / 86400),
    godziny: Math.floor((sekundy_lacznie % 86400) / 3600),
    minuty: Math.floor((sekundy_lacznie % 3600) / 60),
    sekundy: sekundy_lacznie % 60,
    zakonczone: pozostalo === 0,
  };
}

// Odliczanie do podanej chwili (znacznik czasu w ms), odswiezane co sekunde. Do czasu zamontowania w przegladarce zwraca null,
// zeby wynik z serwera i z przegladarki sie nie rozjechal (brak bledu hydratacji).
export function useOdliczanie(cel_ms: number): StanOdliczania | null {
  const [stan, ustawianie_stanu] = useState<StanOdliczania | null>(null);

  useEffect(() => {
    ustawianie_stanu(obliczanie_stanu(cel_ms));
    const zegar = setInterval(() => ustawianie_stanu(obliczanie_stanu(cel_ms)), 1000);
    return () => clearInterval(zegar);
  }, [cel_ms]);

  return stan;
}

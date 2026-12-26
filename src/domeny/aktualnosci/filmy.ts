'use client';

import { useEffect, useState } from 'react';

export type FilmYoutube = { id: string; tytul: string; data: string };
type StanFilmow = 'ladowanie' | 'gotowe' | 'blad';

// Filmy z kanału YouTube Whiteslope Studio, pobierane przez /api/youtube (odświeżane co godzinę).
export function useFilmyYoutube(aktywne: boolean) {
  const [filmy, ustawianie_filmow] = useState<FilmYoutube[]>([]);
  const [stan, ustawianie_stanu] = useState<StanFilmow>('ladowanie');

  useEffect(() => {
    if (!aktywne) return;
    let aktywny = true;
    fetch('/api/youtube')
      .then((odpowiedz) => (odpowiedz.ok ? odpowiedz.json() : null))
      .then((dane) => {
        if (!aktywny) return;
        if (dane?.success) {
          ustawianie_filmow(dane.data);
          ustawianie_stanu('gotowe');
        } else {
          ustawianie_stanu('blad');
        }
      })
      .catch(() => aktywny && ustawianie_stanu('blad'));
    return () => {
      aktywny = false;
    };
  }, [aktywne]);

  return { filmy, stan };
}

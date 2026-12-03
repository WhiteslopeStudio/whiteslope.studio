'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { searchContent, type SearchableItem } from '@/lib/searchData';

export type Kategoria = SearchableItem['category'] | 'wszystko';

// Stan okna wyszukiwarki i obsluga klawiatury (strzalki, Enter, Esc).
export function useWyszukiwanie(zamykanie: () => void) {
  const router = useRouter();
  const [zapytanie, ustawianie_zapytania] = useState('');
  const [kategoria, ustawianie_kategorii] = useState<Kategoria>('wszystko');
  const [wskazany, ustawianie_wskazanego] = useState(0);

  const znalezione = useMemo(() => searchContent(zapytanie), [zapytanie]);
  const kategorie = useMemo(() => [...new Set(znalezione.map((wynik) => wynik.category))], [znalezione]);
  const wyniki = kategoria === 'wszystko' ? znalezione : znalezione.filter((wynik) => wynik.category === kategoria);

  const wpisywanie = (tekst: string) => {
    ustawianie_zapytania(tekst);
    ustawianie_kategorii('wszystko');
    ustawianie_wskazanego(0);
  };

  const wybieranie_kategorii = (nowa: Kategoria) => {
    ustawianie_kategorii(nowa);
    ustawianie_wskazanego(0);
  };

  const przechodzenie = (adres: string) => {
    zamykanie();
    router.push(adres);
  };

  useEffect(() => {
    const obsluga_klawisza = (zdarzenie: KeyboardEvent) => {
      if (zdarzenie.key === 'Escape') {
        zdarzenie.preventDefault();
        zamykanie();
      } else if (zdarzenie.key === 'ArrowDown') {
        zdarzenie.preventDefault();
        ustawianie_wskazanego((numer) => Math.min(numer + 1, Math.max(wyniki.length - 1, 0)));
      } else if (zdarzenie.key === 'ArrowUp') {
        zdarzenie.preventDefault();
        ustawianie_wskazanego((numer) => Math.max(numer - 1, 0));
      } else if (zdarzenie.key === 'Enter' && zapytanie && wyniki[wskazany]) {
        zdarzenie.preventDefault();
        przechodzenie(wyniki[wskazany].href);
      }
    };
    window.addEventListener('keydown', obsluga_klawisza);
    return () => window.removeEventListener('keydown', obsluga_klawisza);
  });

  return { zapytanie, wpisywanie, kategoria, kategorie, wybieranie_kategorii, wyniki, wskazany, ustawianie_wskazanego, przechodzenie };
}

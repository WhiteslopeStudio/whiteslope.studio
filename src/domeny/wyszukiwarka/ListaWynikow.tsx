'use client';

import { useEffect, useRef } from 'react';
import type { SearchableItem } from '@/lib/searchData';
import { SunacePodswietlenie } from '@/wspolne/ui/SunacePodswietlenie';
import { useTresciWyszukiwarki } from './tresci';

type Wlasciwosci = {
  wyniki: SearchableItem[];
  wskazany: number;
  wskazywanie: (numer: number) => void;
  przechodzenie: (adres: string) => void;
};

export function ListaWynikow({ wyniki, wskazany, wskazywanie, przechodzenie }: Wlasciwosci) {
  const tresci = useTresciWyszukiwarki();
  const wskazany_element = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    wskazany_element.current?.scrollIntoView({ block: 'nearest' });
  }, [wskazany]);

  return (
    <ul className="relative isolate flex flex-col">
      {wyniki.map((wynik, numer) => {
        const czyWskazany = numer === wskazany;
        return (
          <li key={wynik.id} className="border-b border-zinc-300 last:border-b-0">
            <button
              ref={czyWskazany ? wskazany_element : null}
              type="button"
              onClick={() => przechodzenie(wynik.href)}
              onMouseMove={() => wskazywanie(numer)}
              className={`relative grid w-full cursor-pointer grid-cols-[110px_minmax(0,1fr)] items-center gap-4 px-5 py-3.5 text-left transition-colors ${czyWskazany ? 'text-marka-biel' : 'text-zinc-950'}`}
            >
              {czyWskazany && <SunacePodswietlenie grupa="wskazany_wynik" ksztalt="rounded-karta" className="bg-zinc-950" />}
              <span className="text-[13px] opacity-55">{tresci.kategorie[wynik.category]}</span>
              <span className="min-w-0">
                <span className="block truncate text-[18px] font-medium">{wynik.title}</span>
                <span className="block truncate text-[14px] opacity-65">{wynik.description}</span>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

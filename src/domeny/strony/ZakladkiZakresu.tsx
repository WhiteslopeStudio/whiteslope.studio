'use client';

import { useState } from 'react';
import { PrzelacznikPigulek } from '@/wspolne/ui/PrzelacznikPigulek';
import { ZnakKrzyzyka, ZnakPtaszka } from '@/wspolne/ui/ZnakiInterfejsu';

type Zakres = {
  tytul: string;
  dlaTytul: string;
  dla: string[];
  robimyTytul: string;
  robimy: string[];
  nieTytul: string;
  nie: string[];
};

type Id = 'dla' | 'robimy' | 'nie';

// "Dla kogo, co robimy, czego nie robimy" jako zakladki zamiast trzech list jedna pod druga.
// Wszystkie trzy listy zostaja w kodzie strony (nieaktywne sa ukryte), a przy przelaczeniu wjezdza nowa.
export function ZakladkiZakresu({ tresci }: { tresci: Zakres }) {
  const [wybrana, ustawianie_wybranej] = useState<Id>('dla');
  const pozycje = [
    { id: 'dla', nazwa: tresci.dlaTytul },
    { id: 'robimy', nazwa: tresci.robimyTytul },
    { id: 'nie', nazwa: tresci.nieTytul },
  ] as const;

  return (
    <div>
      <h3 className="hero-mobile-h1 mb-5 text-[20px] tracking-tight">{tresci.tytul}</h3>
      <PrzelacznikPigulek wyglad="ciemny" etykieta={tresci.tytul} pozycje={pozycje} wybrana={wybrana} wybieranie={ustawianie_wybranej} className="mb-5" />
      {pozycje.map(({ id }) => (
        <ul key={id} role="tabpanel" hidden={wybrana !== id} className="space-y-3">
          {tresci[id].map((pozycja, numer) => (
            <li
              key={pozycja}
              className="ruch-wejscie flex items-start gap-4 rounded-karta bg-marka-biel/[0.06] p-4 text-[16px] leading-snug md:p-5"
              style={{ animationDelay: `${numer * 90}ms` }}
            >
              <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${id === 'nie' ? 'bg-marka-biel/15 text-marka-biel/75' : 'bg-marka-niebieski text-marka-biel'}`}>
                {id === 'nie' ? <ZnakKrzyzyka className="h-3 w-3" /> : <ZnakPtaszka className="h-3.5 w-3.5" />}
              </span>
              {pozycja}
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

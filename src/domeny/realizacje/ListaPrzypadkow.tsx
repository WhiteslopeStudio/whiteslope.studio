'use client';

import { useMemo, useState } from 'react';
import { HeroPodstrony } from '@/wspolne/ui/HeroPodstrony';
import { PrzelacznikPigulek } from '@/wspolne/ui/PrzelacznikPigulek';
import { KartaPrzypadku } from './KartaPrzypadku';
import { PRZYPADKI, type KategoriaPrzypadku } from './przypadki';
import { useTresciRealizacji } from './tresci';

type Filtr = 'wszystkie' | KategoriaPrzypadku;

// Strona /projects: hero, filtr kategorii i siatka kart (1 kolumna na telefonie, 2 na tablecie, 3 na komputerze).
export function ListaPrzypadkow() {
  const { przypadki } = useTresciRealizacji();
  const [filtr, ustawianie_filtru] = useState<Filtr>('wszystkie');

  // Kategorie bez zadnego przypadku nie pojawiaja sie w filtrze
  const pozycje = useMemo(() => {
    const kategorie: KategoriaPrzypadku[] = ['strony', 'aplikacje', 'wideo'];
    return [
      { id: 'wszystkie' as Filtr, nazwa: przypadki.filtr.wszystkie },
      ...kategorie.filter((kategoria) => PRZYPADKI.some((p) => p.kategoria === kategoria)).map((kategoria) => ({ id: kategoria as Filtr, nazwa: przypadki.filtr[kategoria] })),
    ];
  }, [przypadki]);

  return (
    <main>
      <HeroPodstrony rozmiar="maly" pelnaSzerokosc nadtytul={przypadki.nadtytul} tytul={przypadki.tytul} opis={przypadki.opis} />
      <section className="w-full bg-marka-czern px-4 pb-16 text-marka-biel md:px-6 md:pb-24">
        <PrzelacznikPigulek pozycje={pozycje} wybrana={filtr} wybieranie={ustawianie_filtru} wyglad="ciemny" etykieta={przypadki.filtr.etykieta} className="mb-10 md:mb-14" />
        <ul className="grid grid-cols-1 gap-x-4 gap-y-12 md:grid-cols-2 md:gap-x-6 xl:grid-cols-3">
          {PRZYPADKI.map((przypadek) =>
            filtr === 'wszystkie' || przypadek.kategoria === filtr ? (
              <li key={przypadek.slug}>
                <KartaPrzypadku przypadek={przypadek} />
              </li>
            ) : null,
          )}
        </ul>
      </section>
    </main>
  );
}

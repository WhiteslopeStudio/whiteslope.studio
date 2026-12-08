import { skracanie_czasu } from '@/domeny/cennik/kalkulator/dane';
import type { ServicePackage } from '@/lib/types';

// Dane do tabeli porownawczej pakietow. Wszystko pochodzi z lib/data (SERVICE_PACKAGES), wiec tabela zawsze zgadza sie z kartami.
// Cecha pakietu moze miec trzy postacie:
// - "Etykieta: wartosc" (np. "Wsparcie po wdrozeniu: 2 miesiace") - wiersz z wartoscia w kazdej kolumnie,
// - liczba podstron ("1 strona (landing page)", "2-5 podstron") i SEO ("Podstawowe SEO") - tez wiersze z wartoscia,
// - pozostale - wiersz z ptaszkiem tam, gdzie pakiet ma te cechy, i kreska tam, gdzie ich nie ma.
export type WartoscKomorki = string | boolean;
export type WierszPorownania = { klucz: string; etykieta: string; wartosci: WartoscKomorki[] };
export type EtykietyPorownania = { podstrony: string; seo: string; czas: string };

const WZOR_PODSTRON = /^(\d+(?:-\d+)?\+?)\s+(?:podstron|strona)/;
const WZOR_SEO = /\s*SEO$/i;

export const czy_cecha_podstron = (cecha: string) => WZOR_PODSTRON.test(cecha);

// Skrot o liczbie podstron pakietu ("1 strona", "2-5 podstron"), do plakietki na karcie. Brak takiej cechy daje pusty napis.
export function odczytywanie_skrotu_podstron(pakiet: ServicePackage): string {
  for (const cecha of pakiet.features) {
    const trafienie = cecha.match(WZOR_PODSTRON);
    if (trafienie) return trafienie[0];
  }
  return '';
}

function rozbieranie_cechy(cecha: string, etykiety: EtykietyPorownania): { etykieta: string; wartosc: WartoscKomorki } {
  const podstrony = cecha.match(WZOR_PODSTRON);
  if (podstrony) return { etykieta: etykiety.podstrony, wartosc: podstrony[1] };
  if (WZOR_SEO.test(cecha)) return { etykieta: etykiety.seo, wartosc: cecha.replace(WZOR_SEO, '') };
  const dwukropek = cecha.indexOf(': ');
  if (dwukropek > 0) return { etykieta: cecha.slice(0, dwukropek), wartosc: cecha.slice(dwukropek + 2) };
  return { etykieta: cecha, wartosc: true };
}

export function budowanie_wierszy_porownania(pakiety: ServicePackage[], etykiety: EtykietyPorownania): WierszPorownania[] {
  const wiersze = new Map<string, WierszPorownania>();
  const pobieranie_wiersza = (etykieta: string) => {
    const istniejacy = wiersze.get(etykieta);
    if (istniejacy) return istniejacy;
    const nowy = { klucz: etykieta, etykieta, wartosci: pakiety.map(() => false as WartoscKomorki) };
    wiersze.set(etykieta, nowy);
    return nowy;
  };

  pakiety.forEach((pakiet, numer) => {
    pakiet.features.forEach((cecha) => {
      const { etykieta, wartosc } = rozbieranie_cechy(cecha, etykiety);
      pobieranie_wiersza(etykieta).wartosci[numer] = wartosc;
    });
  });

  const czas = pobieranie_wiersza(etykiety.czas);
  pakiety.forEach((pakiet, numer) => { czas.wartosci[numer] = skracanie_czasu(pakiet.timeline); });
  // Czas realizacji stoi zaraz po liczbie podstron, a nie na koncu tabeli.
  const wszystkie = [...wiersze.values()];
  const bez_czasu = wszystkie.filter((wiersz) => wiersz !== czas);
  return [...bez_czasu.slice(0, 1), czas, ...bez_czasu.slice(1)];
}

import type { ServicePackage } from '@/lib/types';

// Stawki kalkulatora strony internetowej, kwoty netto w zl. Jedyne miejsce, w ktorym sie je zmienia.
// Cena bazowa kazdego pakietu pochodzi z lib/data (SERVICE_PACKAGES), wiec kalkulator zawsze zgadza sie z kartami pakietow.
// UWAGA: cena za dodatkowa podstrone, dodatki, zapas widelek i gorny limit podstron portalu to stawki PROPONOWANE
// (SEO 600 zl jest jak w cenniku). Dopoki STAWKI_ZATWIERDZONE ma wartosc false, kalkulator widac tylko lokalnie (npm run dev).
export const STAWKI_ZATWIERDZONE = false;
export const KALKULATOR_WIDOCZNY = STAWKI_ZATWIERDZONE || process.env.NODE_ENV !== 'production';

export const STAWKA_ZA_PODSTRONE = 250;
// Gorna granica widelek: o tyle drozej moze wyjsc po omowieniu szczegolow.
export const ZAPAS_WIDELEK = 1.2;

// Zakres podstron pakietu wynika z jego opisu w lib/data: 1, 2-5 i 5-10.
// Dla portalu "do" jest limitem kalkulatora, a nie oferty.
const ZAKRES_PODSTRON: Record<string, { od: number; do: number }> = {
  'website-basic': { od: 1, do: 1 },
  'website-business': { od: 2, do: 5 },
  'website-premium': { od: 5, do: 10 },
};

export type PakietKalkulatora = {
  id: string;
  nazwa: string;
  podstawa: number;
  czas: string;
  podstronyOd: number;
  podstronyDo: number;
};

// Czas realizacji z lib/data ma postac "1-2 tygodni"; na stronie skracamy go do "1-2 tyg.", zeby uniknac blednej odmiany.
export const skracanie_czasu = (czas: string) => czas.replace('tygodni', 'tyg.');

// Kwota z napisu typu "od 1500 zl".
export const odczytywanie_kwoty_od = (cena: string) => Number(cena.replace(/\D/g, ''));

// Zamiana pakietow z lib/data na dane kalkulatora. Wywoluje sie po stronie serwera, zeby do przegladarki nie trafialo lib/data.
export function budowanie_pakietow_kalkulatora(pakiety: ServicePackage[]): PakietKalkulatora[] {
  return pakiety.flatMap((pakiet) => {
    const zakres = ZAKRES_PODSTRON[pakiet.id];
    if (!zakres) return [];
    return [{
      id: pakiet.id,
      nazwa: pakiet.name,
      podstawa: odczytywanie_kwoty_od(pakiet.price),
      czas: skracanie_czasu(pakiet.timeline),
      podstronyOd: zakres.od,
      podstronyDo: zakres.do,
    }];
  });
}

// "wliczonyW": pakiety, w ktorych dodatek jest juz w cenie (z opisu pakietow). "tylkoW": pakiety, w ktorych ma sens.
export const DODATKI = [
  { id: 'jezyk', kwota: 600, wliczonyW: [], tylkoW: null },
  { id: 'panel', kwota: 1000, wliczonyW: [], tylkoW: null },
  { id: 'sklep', kwota: 3500, wliczonyW: [], tylkoW: ['website-business', 'website-premium'] },
  { id: 'teksty', kwota: 500, wliczonyW: [], tylkoW: null },
  { id: 'logo', kwota: 600, wliczonyW: [], tylkoW: null },
  { id: 'seo', kwota: 600, wliczonyW: ['website-premium'], tylkoW: null },
] as const;

export type IdDodatku = (typeof DODATKI)[number]['id'];

export const czy_dodatek_dostepny = (dodatek: (typeof DODATKI)[number], idPakietu: string) =>
  dodatek.tylkoW === null || (dodatek.tylkoW as readonly string[]).includes(idPakietu);

export const czy_dodatek_wliczony = (dodatek: (typeof DODATKI)[number], idPakietu: string) =>
  (dodatek.wliczonyW as readonly string[]).includes(idPakietu);

export type PozycjaWyceny = { klucz: string; kwota: number; mnoznik?: number };

// Wycena pakietu: podstawa, dodatkowe podstrony ponad zakres pakietu i wybrane dodatki (bez tych, ktore pakiet juz ma).
export function obliczanie_wyceny(pakiet: PakietKalkulatora, podstrony: number, wybrane: readonly IdDodatku[]) {
  const dodatkowe = Math.max(0, podstrony - pakiet.podstronyOd);
  const pozycje: PozycjaWyceny[] = [{ klucz: 'pakiet', kwota: pakiet.podstawa }];
  if (dodatkowe > 0) pozycje.push({ klucz: 'podstrony', kwota: dodatkowe * STAWKA_ZA_PODSTRONE, mnoznik: dodatkowe });
  for (const dodatek of DODATKI) {
    if (wybrane.includes(dodatek.id) && czy_dodatek_dostepny(dodatek, pakiet.id) && !czy_dodatek_wliczony(dodatek, pakiet.id)) {
      pozycje.push({ klucz: dodatek.id, kwota: dodatek.kwota });
    }
  }
  const od = pozycje.reduce((suma, pozycja) => suma + pozycja.kwota, 0);
  return { pozycje, od, do: Math.ceil((od * ZAPAS_WIDELEK) / 100) * 100 };
}

export const zapisywanie_kwoty = (kwota: number) => String(kwota).replace(/\B(?=(\d{3})+$)/g, ' ');

// Stawki kalkulatora strony internetowej, kwoty netto w zl. Jedyne miejsce, w ktorym sie je zmienia.
// UWAGA: poza podstawa (1500, jak w cenniku) i SEO (600, jak w cenniku) sa to stawki PROPONOWANE.
// Dopoki STAWKI_ZATWIERDZONE ma wartosc false, kalkulator widac tylko lokalnie (npm run dev).
export const STAWKI_ZATWIERDZONE = false;
export const KALKULATOR_WIDOCZNY = STAWKI_ZATWIERDZONE || process.env.NODE_ENV !== 'production';

export const STAWKA_PODSTAWOWA = 1500;
export const STAWKA_ZA_PODSTRONE = 250;
export const NAJWIECEJ_PODSTRON = 15;
// Gorna granica widelek: o tyle drozej moze wyjsc po omowieniu szczegolow.
export const ZAPAS_WIDELEK = 1.3;

export const DODATKI = [
  { id: 'jezyk', kwota: 600 },
  { id: 'panel', kwota: 1000 },
  { id: 'sklep', kwota: 3500 },
  { id: 'teksty', kwota: 500 },
  { id: 'logo', kwota: 600 },
  { id: 'seo', kwota: 600 },
] as const;

export type IdDodatku = (typeof DODATKI)[number]['id'];

export function obliczanie_widelek(podstrony: number, wybrane: readonly IdDodatku[]) {
  const dodatki = DODATKI.filter((dodatek) => wybrane.includes(dodatek.id));
  const od = STAWKA_PODSTAWOWA + podstrony * STAWKA_ZA_PODSTRONE + dodatki.reduce((suma, dodatek) => suma + dodatek.kwota, 0);
  return { od, do: Math.ceil((od * ZAPAS_WIDELEK) / 100) * 100 };
}

export const zapisywanie_kwoty = (kwota: number) => String(kwota).replace(/\B(?=(\d{3})+$)/g, ' ');

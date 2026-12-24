import tresci from './tresci/miasta.pl.json';

// Jedno zrodlo prawdy o miastach z podstronami lokalnymi (/<miasto> oraz /pricing/website/<miasto>).
// Teksty (naglowek pod intencje i akapit odpowiadajacy na te intencje) sa w tresci/miasta.pl.json.
// Bialystok ma wlasna, glowna strone uslugi (/pricing/website), wiec nie ma tu strony uslugi miasta.
export type TekstyStronyUslugi = {
  tytul: string;
  opis: string;
  nadtytul: string;
  pytanie: string;
  odpowiedz: string;
  title: string;
  description: string;
};

export type DaneMiasta = {
  slug: string;
  nazwa: string;
  dopelniacz: string;
  miejscownik: string;
  // Tekst hero pod intencje miasta (naglowek dwuwierszowy i akapit); description to opcjonalny opis do wyszukiwarek.
  home: { linia1: string; linia2: string; opis: string; description?: string };
  strona: TekstyStronyUslugi | null;
};

const SUROWE = tresci.miasta as unknown as Record<string, Omit<DaneMiasta, 'slug'>>;

export const MIASTA: DaneMiasta[] = Object.entries(SUROWE).map(([slug, dane]) => ({ slug, ...dane }));

export function znajdowanie_miasta(slug: string): DaneMiasta | undefined {
  return MIASTA.find((miasto) => miasto.slug === slug.toLowerCase());
}

export const MIASTA_ZE_STRONA_USLUGI: DaneMiasta[] = MIASTA.filter((miasto) => miasto.strona !== null);

export function adres_strony_uslugi(slug: string): string {
  return `/pricing/website/${slug}`;
}

// Wstawia odmienione nazwy miasta w szablon z JSON ({nazwa}, {dopelniacz}, {miejscownik}).
export function wstawianie_miasta(szablon: string, miasto: DaneMiasta): string {
  return szablon
    .replace('{nazwa}', miasto.nazwa)
    .replace('{dopelniacz}', miasto.dopelniacz)
    .replace('{miejscownik}', miasto.miejscownik);
}

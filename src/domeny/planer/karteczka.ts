import { zapis_dnia, zapis_terminu } from "./formatowanie";
import type { Okazja, TerminOkazji } from "./okazje";
import type { TresciPlanera } from "./tresci";

// Karteczka z okazją, którą przycisk "Dodaj na tablicę" wkleja na tablicę: unikalny klucz (okazja + rok), tytuł i linie tekstu.
export type Karteczka = {
  klucz: string;
  tytul: string;
  linie: string[];
};

// Karteczka wysłana na tablicę. Numer odróżnia kolejne kliknięcia w tę samą okazję.
export type DodawanaKarteczka = Karteczka & { numer: number };

// Łamie tekst na linie o zadanej szerokości w znakach, żeby karteczka nie rozciągała się w poziomie.
export function lamanie_tekstu(tekst: string, szerokosc: number, wciecie = ""): string[] {
  const wynik: string[] = [];
  let biezaca = "";
  for (const slowo of tekst.split(" ")) {
    const kandydat = biezaca ? `${biezaca} ${slowo}` : slowo;
    if (kandydat.length > szerokosc && biezaca) {
      wynik.push(biezaca);
      biezaca = `${wciecie}${slowo}`;
    } else {
      biezaca = kandydat;
    }
  }
  if (biezaca) wynik.push(biezaca);
  return wynik;
}

// Karteczka na tablicę: nazwa, termin, start przygotowań i pierwsze trzy pomysły na treści.
export function budowanie_karteczki(
  pozycja: { okazja: Okazja; termin: TerminOkazji },
  t: TresciPlanera,
  rok: number,
): Karteczka {
  const opis = t.okazje[pozycja.okazja.id as keyof typeof t.okazje];
  const { od, do: koniec, start } = pozycja.termin;
  const linie = [
    `${t.karta.termin}: ${zapis_terminu(od, koniec, t.miesiaceDopelniacz)}`,
    `${t.karta.start}: ${zapis_dnia(start, t.miesiaceDopelniacz)}`,
    "",
    `${t.karta.pomysly}:`,
    ...opis.pomysly.slice(0, 3).flatMap((pomysl) => lamanie_tekstu(`- ${pomysl}`, 52, "  ")),
  ];
  return { klucz: `${pozycja.okazja.id}-${rok}`, tytul: opis.nazwa, linie };
}

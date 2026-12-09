// Kalendarz startu strony liczony z dzisiejszej daty: nazwy miesiecy (skrot do kwadratow, dopelniacz do przyciskow "Od ...") i podpis zakresu.
// Zadnych recznie wpisanych miesiecy ani lat w tresciach, wiec nic nie trzeba aktualizowac.
export const LICZBA_MIESIECY = 13;

export type MiesiacKalendarza = { skrot: string; dopelniacz: string; rok: number; numer: number };

const lokalizacja_dla = (jezyk: string) => (jezyk === 'pl' ? 'pl-PL' : 'en-GB');

export function budowanie_miesiecy(dzis: Date, jezyk: string): MiesiacKalendarza[] {
  const lokalizacja = lokalizacja_dla(jezyk);
  const skrot = new Intl.DateTimeFormat(lokalizacja, { month: 'short' });
  const pelny = new Intl.DateTimeFormat(lokalizacja, { day: 'numeric', month: 'long' });
  return Array.from({ length: LICZBA_MIESIECY }, (_, przesuniecie) => {
    const data = new Date(dzis.getFullYear(), dzis.getMonth() + przesuniecie, 1);
    const nazwa_pelna = pelny.formatToParts(data).find((czesc) => czesc.type === 'month')?.value ?? '';
    return { skrot: skrot.format(data).replace('.', ''), dopelniacz: nazwa_pelna, rok: data.getFullYear(), numer: data.getMonth() };
  });
}

export const budowanie_zakresu = (miesiace: MiesiacKalendarza[]) => {
  const pierwszy = miesiace[0];
  const ostatni = miesiace[miesiace.length - 1];
  return `${pierwszy.skrot} ${pierwszy.rok} - ${ostatni.skrot} ${ostatni.rok}`;
};

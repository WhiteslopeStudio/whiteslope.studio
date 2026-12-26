// Dane okazji planera: terminy, branże i usługi. Teksty (nazwy, porady) są w tresci/pl.json pod tym samym identyfikatorem.
export type Branza = 'gastronomia' | 'uroda' | 'handel' | 'uslugi' | 'fitness';
export type KluczUslugi = 'strona' | 'rolki' | 'seo' | 'chatbot';
export type TypOkazji = 'sprzedaz' | 'swieto' | 'sezon';

export const BRANZE: readonly Branza[] = ['gastronomia', 'uroda', 'handel', 'uslugi', 'fitness'];
export const WSZYSTKIE_BRANZE = 'wszystkie';

type Termin =
  | { rodzaj: 'stala'; miesiac: number; dzien: number }
  | { rodzaj: 'wielkanoc'; przesuniecie: number }
  // n-ty dzień tygodnia miesiąca (0 = niedziela), z przesunięciem w dniach
  | { rodzaj: 'dzien_tygodnia'; miesiac: number; dzienTygodnia: number; ktory: number; przesuniecie: number }
  // pierwszy dzień tygodnia po wskazanym dniu miesiąca
  | { rodzaj: 'pierwszy_po'; miesiac: number; po: number; dzienTygodnia: number };

export type Okazja = {
  id: string;
  typ: TypOkazji;
  termin: Termin;
  // ile dni trwa okazja ponad pierwszy dzień
  trwanie: number;
  // ile dni przed terminem warto zacząć przygotowania
  okno: number;
  branze: readonly Branza[];
  usluga: KluczUslugi;
};

const WSZYSTKIE: readonly Branza[] = BRANZE;

export const OKAZJE: readonly Okazja[] = [
  { id: 'nowy_rok', typ: 'swieto', termin: { rodzaj: 'stala', miesiac: 1, dzien: 1 }, trwanie: 0, okno: 14, branze: ['fitness', 'uroda', 'uslugi', 'handel'], usluga: 'rolki' },
  { id: 'dzien_babci_dziadka', typ: 'swieto', termin: { rodzaj: 'stala', miesiac: 1, dzien: 21 }, trwanie: 1, okno: 10, branze: ['gastronomia', 'uroda', 'handel', 'uslugi'], usluga: 'strona' },
  { id: 'walentynki', typ: 'sprzedaz', termin: { rodzaj: 'stala', miesiac: 2, dzien: 14 }, trwanie: 0, okno: 21, branze: ['gastronomia', 'uroda', 'handel', 'fitness'], usluga: 'rolki' },
  { id: 'tlusty_czwartek', typ: 'sprzedaz', termin: { rodzaj: 'wielkanoc', przesuniecie: -52 }, trwanie: 0, okno: 14, branze: ['gastronomia', 'handel'], usluga: 'strona' },
  { id: 'dzien_kobiet', typ: 'sprzedaz', termin: { rodzaj: 'stala', miesiac: 3, dzien: 8 }, trwanie: 0, okno: 21, branze: WSZYSTKIE, usluga: 'strona' },
  { id: 'dzien_mezczyzny', typ: 'swieto', termin: { rodzaj: 'stala', miesiac: 3, dzien: 10 }, trwanie: 0, okno: 10, branze: ['uroda', 'handel', 'gastronomia'], usluga: 'rolki' },
  { id: 'majowka', typ: 'sezon', termin: { rodzaj: 'stala', miesiac: 5, dzien: 1 }, trwanie: 2, okno: 21, branze: ['gastronomia', 'uslugi', 'fitness', 'handel'], usluga: 'chatbot' },
  { id: 'dzien_matki', typ: 'sprzedaz', termin: { rodzaj: 'stala', miesiac: 5, dzien: 26 }, trwanie: 0, okno: 28, branze: WSZYSTKIE, usluga: 'strona' },
  { id: 'dzien_dziecka', typ: 'sprzedaz', termin: { rodzaj: 'stala', miesiac: 6, dzien: 1 }, trwanie: 0, okno: 21, branze: ['gastronomia', 'handel', 'uslugi', 'fitness'], usluga: 'rolki' },
  { id: 'dzien_ojca', typ: 'sprzedaz', termin: { rodzaj: 'stala', miesiac: 6, dzien: 23 }, trwanie: 0, okno: 14, branze: ['gastronomia', 'uroda', 'handel', 'fitness'], usluga: 'rolki' },
  // Koniec roku szkolnego: piątek po 20 czerwca.
  { id: 'koniec_roku_szkolnego', typ: 'sezon', termin: { rodzaj: 'pierwszy_po', miesiac: 6, po: 20, dzienTygodnia: 5 }, trwanie: 0, okno: 14, branze: ['gastronomia', 'fitness', 'uslugi', 'handel'], usluga: 'chatbot' },
  { id: 'letnie_wyprzedaze', typ: 'sprzedaz', termin: { rodzaj: 'stala', miesiac: 7, dzien: 1 }, trwanie: 30, okno: 14, branze: ['handel', 'uroda'], usluga: 'strona' },
  { id: 'sezon_slubny', typ: 'sezon', termin: { rodzaj: 'stala', miesiac: 5, dzien: 1 }, trwanie: 152, okno: 60, branze: ['gastronomia', 'uroda', 'uslugi', 'handel'], usluga: 'seo' },
  { id: 'back_to_school', typ: 'sezon', termin: { rodzaj: 'stala', miesiac: 9, dzien: 1 }, trwanie: 0, okno: 28, branze: ['fitness', 'handel', 'uslugi', 'gastronomia'], usluga: 'strona' },
  { id: 'dzien_chlopaka', typ: 'swieto', termin: { rodzaj: 'stala', miesiac: 9, dzien: 30 }, trwanie: 0, okno: 10, branze: ['uroda', 'gastronomia', 'handel', 'fitness'], usluga: 'rolki' },
  { id: 'dzien_nauczyciela', typ: 'swieto', termin: { rodzaj: 'stala', miesiac: 10, dzien: 14 }, trwanie: 0, okno: 14, branze: ['handel', 'gastronomia'], usluga: 'strona' },
  { id: 'halloween', typ: 'sprzedaz', termin: { rodzaj: 'stala', miesiac: 10, dzien: 31 }, trwanie: 0, okno: 21, branze: ['gastronomia', 'handel', 'uroda'], usluga: 'rolki' },
  // Black Friday: piątek po czwartym czwartku listopada, razem z Cyber Monday.
  { id: 'black_friday', typ: 'sprzedaz', termin: { rodzaj: 'dzien_tygodnia', miesiac: 11, dzienTygodnia: 4, ktory: 4, przesuniecie: 1 }, trwanie: 3, okno: 42, branze: ['handel', 'uroda', 'fitness', 'uslugi'], usluga: 'strona' },
  { id: 'andrzejki', typ: 'swieto', termin: { rodzaj: 'stala', miesiac: 11, dzien: 29 }, trwanie: 0, okno: 21, branze: ['gastronomia', 'uslugi'], usluga: 'chatbot' },
  { id: 'mikolajki', typ: 'sprzedaz', termin: { rodzaj: 'stala', miesiac: 12, dzien: 6 }, trwanie: 0, okno: 21, branze: ['handel', 'gastronomia', 'uroda', 'uslugi'], usluga: 'rolki' },
  { id: 'pierwszy_dzien_wiosny', typ: 'swieto', termin: { rodzaj: 'stala', miesiac: 3, dzien: 21 }, trwanie: 0, okno: 10, branze: WSZYSTKIE, usluga: 'rolki' },
  { id: 'prima_aprilis', typ: 'swieto', termin: { rodzaj: 'stala', miesiac: 4, dzien: 1 }, trwanie: 0, okno: 7, branze: WSZYSTKIE, usluga: 'rolki' },
  { id: 'dzien_ziemi', typ: 'swieto', termin: { rodzaj: 'stala', miesiac: 4, dzien: 22 }, trwanie: 0, okno: 10, branze: WSZYSTKIE, usluga: 'rolki' },
  { id: 'dzien_ksiazki', typ: 'swieto', termin: { rodzaj: 'stala', miesiac: 4, dzien: 23 }, trwanie: 0, okno: 7, branze: ['uslugi', 'handel', 'gastronomia'], usluga: 'rolki' },
  { id: 'dzien_czekolady', typ: 'swieto', termin: { rodzaj: 'stala', miesiac: 7, dzien: 7 }, trwanie: 0, okno: 7, branze: ['gastronomia', 'handel'], usluga: 'rolki' },
  { id: 'dzien_przyjazni', typ: 'swieto', termin: { rodzaj: 'stala', miesiac: 7, dzien: 30 }, trwanie: 0, okno: 7, branze: ['gastronomia', 'fitness', 'uroda', 'uslugi'], usluga: 'rolki' },
  { id: 'dzien_psa', typ: 'swieto', termin: { rodzaj: 'stala', miesiac: 8, dzien: 26 }, trwanie: 0, okno: 7, branze: ['gastronomia', 'handel', 'uslugi'], usluga: 'rolki' },
  { id: 'swiatowy_dzien_turystyki', typ: 'swieto', termin: { rodzaj: 'stala', miesiac: 9, dzien: 27 }, trwanie: 0, okno: 10, branze: ['gastronomia', 'uslugi', 'fitness', 'handel'], usluga: 'seo' },
  { id: 'dzien_kawy', typ: 'swieto', termin: { rodzaj: 'stala', miesiac: 10, dzien: 1 }, trwanie: 0, okno: 10, branze: ['gastronomia', 'handel', 'uslugi'], usluga: 'rolki' },
  { id: 'dzien_zwierzat', typ: 'swieto', termin: { rodzaj: 'stala', miesiac: 10, dzien: 4 }, trwanie: 0, okno: 10, branze: ['handel', 'uslugi', 'gastronomia'], usluga: 'rolki' },
  { id: 'swieto_niepodleglosci', typ: 'swieto', termin: { rodzaj: 'stala', miesiac: 11, dzien: 11 }, trwanie: 0, okno: 10, branze: WSZYSTKIE, usluga: 'seo' },
  { id: 'dzien_singla', typ: 'sprzedaz', termin: { rodzaj: 'stala', miesiac: 11, dzien: 11 }, trwanie: 0, okno: 14, branze: ['handel', 'uroda'], usluga: 'strona' },
  { id: 'sylwester', typ: 'sprzedaz', termin: { rodzaj: 'stala', miesiac: 12, dzien: 31 }, trwanie: 0, okno: 28, branze: ['gastronomia', 'uroda', 'handel', 'fitness'], usluga: 'rolki' },
  { id: 'blue_monday', typ: 'swieto', termin: { rodzaj: 'dzien_tygodnia', miesiac: 1, dzienTygodnia: 1, ktory: 3, przesuniecie: 0 }, trwanie: 0, okno: 7, branze: ['uslugi', 'fitness', 'uroda', 'gastronomia'], usluga: 'rolki' },
  { id: 'dzien_pizzy', typ: 'swieto', termin: { rodzaj: 'stala', miesiac: 1, dzien: 17 }, trwanie: 0, okno: 7, branze: ['gastronomia', 'handel'], usluga: 'rolki' },
  { id: 'dzien_bezpiecznego_internetu', typ: 'swieto', termin: { rodzaj: 'dzien_tygodnia', miesiac: 2, dzienTygodnia: 2, ktory: 2, przesuniecie: 0 }, trwanie: 0, okno: 10, branze: ['uslugi', 'handel'], usluga: 'strona' },
  { id: 'dzien_singla_luty', typ: 'swieto', termin: { rodzaj: 'stala', miesiac: 2, dzien: 15 }, trwanie: 0, okno: 10, branze: ['gastronomia', 'uroda', 'handel', 'fitness'], usluga: 'rolki' },
  { id: 'dzien_kota', typ: 'swieto', termin: { rodzaj: 'stala', miesiac: 2, dzien: 17 }, trwanie: 0, okno: 7, branze: ['handel', 'uslugi'], usluga: 'rolki' },
  { id: 'dzien_doceniania_pracownika', typ: 'swieto', termin: { rodzaj: 'dzien_tygodnia', miesiac: 3, dzienTygodnia: 5, ktory: 1, przesuniecie: 0 }, trwanie: 0, okno: 10, branze: ['uslugi', 'gastronomia', 'fitness'], usluga: 'strona' },
  { id: 'dzien_sw_patryka', typ: 'swieto', termin: { rodzaj: 'stala', miesiac: 3, dzien: 17 }, trwanie: 0, okno: 14, branze: ['gastronomia', 'uslugi', 'handel'], usluga: 'rolki' },
  { id: 'dzien_backupu', typ: 'swieto', termin: { rodzaj: 'stala', miesiac: 3, dzien: 31 }, trwanie: 0, okno: 7, branze: ['uslugi', 'handel'], usluga: 'strona' },
  { id: 'dzien_zdrowia', typ: 'swieto', termin: { rodzaj: 'stala', miesiac: 4, dzien: 7 }, trwanie: 0, okno: 10, branze: ['fitness', 'uroda', 'uslugi'], usluga: 'seo' },
  { id: 'dzien_grafika', typ: 'swieto', termin: { rodzaj: 'stala', miesiac: 4, dzien: 27 }, trwanie: 0, okno: 10, branze: ['uslugi', 'handel'], usluga: 'strona' },
  { id: 'dzien_uczciwosci', typ: 'swieto', termin: { rodzaj: 'stala', miesiac: 4, dzien: 30 }, trwanie: 0, okno: 7, branze: ['uslugi', 'handel'], usluga: 'strona' },
  { id: 'dzien_tanca', typ: 'swieto', termin: { rodzaj: 'stala', miesiac: 4, dzien: 29 }, trwanie: 0, okno: 10, branze: ['fitness', 'uroda', 'uslugi'], usluga: 'rolki' },
  { id: 'dzien_bez_diety', typ: 'swieto', termin: { rodzaj: 'stala', miesiac: 5, dzien: 6 }, trwanie: 0, okno: 10, branze: ['gastronomia', 'fitness', 'uroda'], usluga: 'rolki' },
  { id: 'dzien_sasiada', typ: 'swieto', termin: { rodzaj: 'pierwszy_po', miesiac: 5, po: 24, dzienTygodnia: 5 }, trwanie: 0, okno: 14, branze: ['gastronomia', 'uroda', 'handel', 'uslugi', 'fitness'], usluga: 'seo' },
  { id: 'dzien_herbaty', typ: 'swieto', termin: { rodzaj: 'stala', miesiac: 5, dzien: 21 }, trwanie: 0, okno: 7, branze: ['gastronomia', 'handel'], usluga: 'rolki' },
  { id: 'dzien_roweru', typ: 'swieto', termin: { rodzaj: 'stala', miesiac: 6, dzien: 3 }, trwanie: 0, okno: 14, branze: ['handel', 'fitness', 'uslugi'], usluga: 'strona' },
  { id: 'dzien_srodowiska', typ: 'swieto', termin: { rodzaj: 'stala', miesiac: 6, dzien: 5 }, trwanie: 0, okno: 10, branze: WSZYSTKIE, usluga: 'seo' },
  { id: 'dzien_wellness', typ: 'swieto', termin: { rodzaj: 'dzien_tygodnia', miesiac: 6, dzienTygodnia: 6, ktory: 2, przesuniecie: 0 }, trwanie: 0, okno: 10, branze: ['uroda', 'fitness'], usluga: 'rolki' },
  { id: 'dzien_sushi', typ: 'swieto', termin: { rodzaj: 'stala', miesiac: 6, dzien: 18 }, trwanie: 0, okno: 7, branze: ['gastronomia'], usluga: 'rolki' },
  { id: 'dzien_krwiodawstwa', typ: 'swieto', termin: { rodzaj: 'stala', miesiac: 6, dzien: 14 }, trwanie: 0, okno: 14, branze: ['uslugi', 'fitness'], usluga: 'strona' },
  { id: 'dzien_msp', typ: 'swieto', termin: { rodzaj: 'stala', miesiac: 6, dzien: 27 }, trwanie: 0, okno: 10, branze: ['uslugi', 'handel'], usluga: 'strona' },
  { id: 'dzien_lodow', typ: 'swieto', termin: { rodzaj: 'dzien_tygodnia', miesiac: 7, dzienTygodnia: 0, ktory: 3, przesuniecie: 0 }, trwanie: 0, okno: 10, branze: ['gastronomia', 'handel'], usluga: 'rolki' },
  { id: 'dzien_cioci_wujka', typ: 'swieto', termin: { rodzaj: 'stala', miesiac: 7, dzien: 26 }, trwanie: 0, okno: 10, branze: ['handel', 'gastronomia', 'uroda'], usluga: 'rolki' },
  { id: 'dzien_arbuza', typ: 'swieto', termin: { rodzaj: 'stala', miesiac: 8, dzien: 3 }, trwanie: 0, okno: 7, branze: ['gastronomia', 'handel'], usluga: 'rolki' },
  { id: 'dzien_fotografii', typ: 'swieto', termin: { rodzaj: 'stala', miesiac: 8, dzien: 19 }, trwanie: 0, okno: 10, branze: ['uslugi', 'handel'], usluga: 'strona' },
  { id: 'dzien_kropki', typ: 'swieto', termin: { rodzaj: 'stala', miesiac: 9, dzien: 15 }, trwanie: 0, okno: 7, branze: ['uslugi', 'handel'], usluga: 'strona' },
  { id: 'dzien_pierwszej_pomocy', typ: 'swieto', termin: { rodzaj: 'dzien_tygodnia', miesiac: 9, dzienTygodnia: 6, ktory: 2, przesuniecie: 0 }, trwanie: 0, okno: 10, branze: ['fitness', 'uslugi', 'uroda'], usluga: 'seo' },
  { id: 'dzien_jezykow', typ: 'swieto', termin: { rodzaj: 'stala', miesiac: 9, dzien: 26 }, trwanie: 0, okno: 10, branze: ['uslugi', 'handel'], usluga: 'strona' },
  { id: 'dzien_osob_starszych', typ: 'swieto', termin: { rodzaj: 'stala', miesiac: 10, dzien: 1 }, trwanie: 0, okno: 14, branze: ['uslugi', 'handel', 'gastronomia', 'uroda'], usluga: 'strona' },
  { id: 'dzien_zdrowia_psychicznego', typ: 'swieto', termin: { rodzaj: 'stala', miesiac: 10, dzien: 10 }, trwanie: 0, okno: 10, branze: ['fitness', 'uroda', 'uslugi'], usluga: 'seo' },
  { id: 'dzien_szefa', typ: 'swieto', termin: { rodzaj: 'stala', miesiac: 10, dzien: 16 }, trwanie: 0, okno: 10, branze: ['uslugi', 'gastronomia'], usluga: 'rolki' },
  { id: 'zmiana_czasu_zimowy', typ: 'swieto', termin: { rodzaj: 'pierwszy_po', miesiac: 10, po: 24, dzienTygodnia: 0 }, trwanie: 0, okno: 10, branze: ['gastronomia', 'fitness', 'uslugi', 'handel'], usluga: 'chatbot' },
  { id: 'dzien_postaci_z_bajek', typ: 'swieto', termin: { rodzaj: 'stala', miesiac: 11, dzien: 5 }, trwanie: 0, okno: 10, branze: ['handel', 'gastronomia'], usluga: 'rolki' },
  { id: 'dzien_zyczliwosci', typ: 'swieto', termin: { rodzaj: 'stala', miesiac: 11, dzien: 13 }, trwanie: 0, okno: 10, branze: WSZYSTKIE, usluga: 'rolki' },
  { id: 'dzien_studenta', typ: 'swieto', termin: { rodzaj: 'stala', miesiac: 11, dzien: 17 }, trwanie: 0, okno: 10, branze: ['gastronomia', 'fitness', 'handel', 'uslugi'], usluga: 'rolki' },
  { id: 'dzien_przedsiebiorczosci_kobiet', typ: 'swieto', termin: { rodzaj: 'stala', miesiac: 11, dzien: 19 }, trwanie: 0, okno: 10, branze: ['uslugi', 'uroda', 'handel'], usluga: 'strona' },
  { id: 'dzien_wolontariusza', typ: 'swieto', termin: { rodzaj: 'stala', miesiac: 12, dzien: 5 }, trwanie: 0, okno: 10, branze: ['uslugi', 'fitness', 'gastronomia'], usluga: 'strona' },
  { id: 'dzien_herbaty_grudzien', typ: 'swieto', termin: { rodzaj: 'stala', miesiac: 12, dzien: 15 }, trwanie: 0, okno: 7, branze: ['gastronomia', 'handel'], usluga: 'rolki' },
];

const DZIEN_MS = 24 * 60 * 60 * 1000;

// Niedziela Wielkanocna (algorytm Meeusa, Jonesa i Butchera dla kalendarza gregoriańskiego).
export function liczenie_wielkanocy(rok: number): Date {
  const a = rok % 19;
  const b = Math.floor(rok / 100);
  const c = rok % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const miesiac = Math.floor((h + l - 7 * m + 114) / 31);
  const dzien = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(Date.UTC(rok, miesiac - 1, dzien));
}

const dodawanie_dni = (data: Date, dni: number) => new Date(data.getTime() + dni * DZIEN_MS);

function liczenie_poczatku(termin: Termin, rok: number): Date {
  switch (termin.rodzaj) {
    case 'stala':
      return new Date(Date.UTC(rok, termin.miesiac - 1, termin.dzien));
    case 'wielkanoc':
      return dodawanie_dni(liczenie_wielkanocy(rok), termin.przesuniecie);
    case 'dzien_tygodnia': {
      const pierwszy = new Date(Date.UTC(rok, termin.miesiac - 1, 1));
      const przesuniecieDoDnia = (termin.dzienTygodnia - pierwszy.getUTCDay() + 7) % 7;
      const dzien = 1 + przesuniecieDoDnia + (termin.ktory - 1) * 7;
      return dodawanie_dni(new Date(Date.UTC(rok, termin.miesiac - 1, dzien)), termin.przesuniecie);
    }
    case 'pierwszy_po': {
      const po = new Date(Date.UTC(rok, termin.miesiac - 1, termin.po + 1));
      return dodawanie_dni(po, (termin.dzienTygodnia - po.getUTCDay() + 7) % 7);
    }
  }
}

export type TerminOkazji = { od: Date; do: Date; start: Date };

export function liczenie_terminu(okazja: Okazja, rok: number): TerminOkazji {
  const od = liczenie_poczatku(okazja.termin, rok);
  return { od, do: dodawanie_dni(od, okazja.trwanie), start: dodawanie_dni(od, -okazja.okno) };
}

export function czy_pasuje_do_branzy(okazja: Okazja, branza: Branza | typeof WSZYSTKIE_BRANZE): boolean {
  return branza === WSZYSTKIE_BRANZE || okazja.branze.includes(branza);
}

// Okazje wybranego roku z terminami, posortowane po dacie, tylko dla wybranej branży.
export function lista_okazji_roku(rok: number, branza: Branza | typeof WSZYSTKIE_BRANZE) {
  return OKAZJE.filter((okazja) => czy_pasuje_do_branzy(okazja, branza))
    .map((okazja) => ({ okazja, termin: liczenie_terminu(okazja, rok) }))
    .sort((a, b) => a.termin.od.getTime() - b.termin.od.getTime());
}

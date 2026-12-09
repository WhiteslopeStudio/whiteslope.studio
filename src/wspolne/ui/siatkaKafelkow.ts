// Logika ozywionego wzoru z kafelkow na styku sekcji (komponent NachodzaceKsztalty).
// Kafelki leza w kwadratowej siatce o dwoch wierszach i jada razem jak tasma: co krok wszystkie przesuwaja sie o jedno pole w prawo.
// Tasma jest zamknieta w petle o dlugosci widocznych kolumn plus trzy pola ukryte poza ramka, wiec kafelki zachowuja stale odstepy
// i nigdy na siebie nie nachodza. Gdy kafelek wyjedzie z prawej strony, wraca z lewej jako nowy ksztalt (kazdy obieg to zmiana ksztaltu).
// Funkcje sa czyste (nie dotykaja drzewa React), a losowanie mozna podmienic w testach.

export type RodzajKsztaltu = 'trojkat' | 'kolo' | 'cwiartka' | 'pierscien' | 'kwadrat';

export type Kafelek = {
  id: string;
  // Pozycja pierwszej kolumny kafelka na tasmie. Ujemna lub rowna liczbie kolumn oznacza, ze kafelek stoi poza ramka.
  pozycja: number;
  bok: 1 | 2;
  rodzaj: RodzajKsztaltu;
  // Obrot narasta o wielokrotnosci 90 stopni, dzieki czemu animacja zawsze idzie w jedna strone.
  obrot: number;
  // Rosnie przy zmianie ksztaltu i sluzy do ponownego odtworzenia animacji pojawiania.
  wersja: number;
  // Prawda w kroku, w ktorym kafelek wraca na poczatek tasmy: wtedy skacze bez animacji przesuniecia (jest poza ramka).
  skok: boolean;
};

export type Losowanie = () => number;

export const LICZBA_WIERSZY = 2;
export const MIN_KOLUMN = 10;
const UKRYTE_POLA = 3;

const RODZAJE_DLA_BOKU: Record<1 | 2, readonly RodzajKsztaltu[]> = {
  1: ['trojkat', 'kolo', 'cwiartka', 'kwadrat'],
  2: ['trojkat', 'pierscien', 'cwiartka'],
};

export function liczenie_kolumn(szerokosc: number, bok_bazowy: number) {
  return Math.max(MIN_KOLUMN, Math.round(szerokosc / bok_bazowy));
}

export function dlugosc_petli(kolumny: number) {
  return kolumny + UKRYTE_POLA;
}

// Uklad wyjsciowy: z lewej dwa duze trojkaty i maly, z prawej kolko, maly trojkat i cwiartka pierscienia, a pomiedzy nimi wolne miejsce.
export function budowanie_ukladu_poczatkowego(kolumny: number): Kafelek[] {
  const bazowy = { obrot: 0, wersja: 0, skok: false };
  return [
    { id: 'lewy-duzy-1', pozycja: 0, bok: 2, rodzaj: 'trojkat', ...bazowy },
    { id: 'lewy-duzy-2', pozycja: 2, bok: 2, rodzaj: 'trojkat', ...bazowy },
    { id: 'lewy-maly', pozycja: 4, bok: 1, rodzaj: 'trojkat', ...bazowy },
    { id: 'prawy-kolko', pozycja: kolumny - 4, bok: 1, rodzaj: 'kolo', ...bazowy },
    { id: 'prawy-maly', pozycja: kolumny - 3, bok: 1, rodzaj: 'trojkat', ...bazowy },
    { id: 'prawy-duzy', pozycja: kolumny - 2, bok: 2, rodzaj: 'pierscien', ...bazowy },
  ];
}

function losowanie_elementu<T>(lista: readonly T[], losowanie: Losowanie): T {
  return lista[Math.min(lista.length - 1, Math.floor(losowanie() * lista.length))];
}

// Nowy ksztalt kafelka po przejsciu obiegu: inny rodzaj, dozwolony dla jego rozmiaru, i losowy obrot.
function zmienianie_ksztaltu(kafelek: Kafelek, losowanie: Losowanie): Kafelek {
  const inne_rodzaje = RODZAJE_DLA_BOKU[kafelek.bok].filter((rodzaj) => rodzaj !== kafelek.rodzaj);
  return {
    ...kafelek,
    rodzaj: losowanie_elementu(inne_rodzaje, losowanie),
    obrot: kafelek.obrot + 90 * Math.floor(losowanie() * 4),
    wersja: kafelek.wersja + 1,
  };
}

// Jeden krok tasmy: kazdy kafelek jedzie o pole w prawo. Kafelek, ktory dojechal poza prawa krawedz, w tym samym kroku wraca
// na poczatek petli (poza ramka z lewej) jako nowy ksztalt, wiec zachowuje swoje miejsce wzgledem pozostalych.
export function krok_tasmy(kafelki: readonly Kafelek[], kolumny: number, losowanie: Losowanie = Math.random): Kafelek[] {
  const petla = dlugosc_petli(kolumny);
  return kafelki.map((kafelek) => {
    if (kafelek.pozycja >= kolumny) {
      return { ...zmienianie_ksztaltu(kafelek, losowanie), pozycja: kafelek.pozycja + 1 - petla, skok: true };
    }
    return { ...kafelek, pozycja: kafelek.pozycja + 1, skok: false };
  });
}

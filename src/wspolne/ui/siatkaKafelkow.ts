// Logika siatki kafelkow ozywiajacej ksztalty na styku sekcji (komponent NachodzaceKsztalty).
// Siatka ma stala liczbe wierszy, a kafelki to kwadraty o boku 1 albo 2 pola. Kafelek moze przesunac sie tylko o jedno pole,
// i tylko na wolne pola, wiec zadne dwa kafelki nigdy na siebie nie nachodza. Co jakis czas kafelek zamiast ruchu obraca sie albo zmienia ksztalt.
// Funkcje sa czyste (nie dotykaja drzewa React), a losowanie mozna podmienic w testach.

export type RodzajKsztaltu = 'trojkat' | 'kolo' | 'cwiartka' | 'pierscien' | 'kwadrat';

export type Kafelek = {
  id: string;
  kolumna: number;
  wiersz: number;
  bok: 1 | 2;
  rodzaj: RodzajKsztaltu;
  // Obrot narasta o 90 stopni przy kazdym obrocie, dzieki czemu animacja zawsze idzie w jedna strone.
  obrot: number;
  // Rosnie przy zmianie ksztaltu i sluzy do ponownego odtworzenia animacji pojawiania.
  wersja: number;
};

export type Losowanie = () => number;

export const LICZBA_WIERSZY = 2;
export const MIN_KOLUMN = 10;
const SZANSA_RUCHU = 0.7;
const PROBY_RUCHU = 14;

const RODZAJE_DLA_BOKU: Record<1 | 2, readonly RodzajKsztaltu[]> = {
  1: ['trojkat', 'kolo', 'cwiartka', 'kwadrat'],
  2: ['trojkat', 'pierscien', 'cwiartka'],
};

const KIERUNKI = [
  { kolumny: -1, wiersze: 0 },
  { kolumny: 1, wiersze: 0 },
  { kolumny: 0, wiersze: -1 },
  { kolumny: 0, wiersze: 1 },
] as const;

export function liczenie_kolumn(szerokosc: number, bok_bazowy: number) {
  return Math.max(MIN_KOLUMN, Math.round(szerokosc / bok_bazowy));
}

// Uklad wyjsciowy: z lewej dwa duze trojkaty i maly, z prawej cwiartka pierscienia, maly trojkat i kolko, wszystko przy gornej krawedzi.
export function budowanie_ukladu_poczatkowego(kolumny: number): Kafelek[] {
  const bazowy = { wiersz: 0, obrot: 0, wersja: 0 };
  return [
    { id: 'lewy-duzy-1', kolumna: 0, bok: 2, rodzaj: 'trojkat', ...bazowy },
    { id: 'lewy-duzy-2', kolumna: 2, bok: 2, rodzaj: 'trojkat', ...bazowy },
    { id: 'lewy-maly', kolumna: 4, bok: 1, rodzaj: 'trojkat', ...bazowy },
    { id: 'prawy-kolko', kolumna: kolumny - 4, bok: 1, rodzaj: 'kolo', ...bazowy },
    { id: 'prawy-maly', kolumna: kolumny - 3, bok: 1, rodzaj: 'trojkat', ...bazowy },
    { id: 'prawy-duzy', kolumna: kolumny - 2, bok: 2, rodzaj: 'pierscien', ...bazowy },
  ];
}

function klucz_pola(kolumna: number, wiersz: number) {
  return `${kolumna},${wiersz}`;
}

function zajete_pola(kafelki: readonly Kafelek[], pomijany_id: string) {
  const pola = new Set<string>();
  for (const kafelek of kafelki) {
    if (kafelek.id === pomijany_id) continue;
    for (let w = 0; w < kafelek.bok; w += 1) {
      for (let k = 0; k < kafelek.bok; k += 1) pola.add(klucz_pola(kafelek.kolumna + k, kafelek.wiersz + w));
    }
  }
  return pola;
}

export function sprawdzanie_wolnego_miejsca(kafelki: readonly Kafelek[], kafelek: Kafelek, kolumna: number, wiersz: number, kolumny: number) {
  if (kolumna < 0 || wiersz < 0 || kolumna + kafelek.bok > kolumny || wiersz + kafelek.bok > LICZBA_WIERSZY) return false;
  const zajete = zajete_pola(kafelki, kafelek.id);
  for (let w = 0; w < kafelek.bok; w += 1) {
    for (let k = 0; k < kafelek.bok; k += 1) {
      if (zajete.has(klucz_pola(kolumna + k, wiersz + w))) return false;
    }
  }
  return true;
}

function losowanie_elementu<T>(lista: readonly T[], losowanie: Losowanie): T {
  return lista[Math.min(lista.length - 1, Math.floor(losowanie() * lista.length))];
}

// Zwraca nowy uklad z jednym kafelkiem przesunietym o pole albo null, gdy po kilku probach nie znaleziono wolnego miejsca.
export function losowanie_ruchu(kafelki: readonly Kafelek[], kolumny: number, losowanie: Losowanie = Math.random): Kafelek[] | null {
  for (let proba = 0; proba < PROBY_RUCHU; proba += 1) {
    const kafelek = losowanie_elementu(kafelki, losowanie);
    const kierunek = losowanie_elementu(KIERUNKI, losowanie);
    const kolumna = kafelek.kolumna + kierunek.kolumny;
    const wiersz = kafelek.wiersz + kierunek.wiersze;
    if (sprawdzanie_wolnego_miejsca(kafelki, kafelek, kolumna, wiersz, kolumny)) {
      return kafelki.map((inny) => (inny.id === kafelek.id ? { ...inny, kolumna, wiersz } : inny));
    }
  }
  return null;
}

// Zwraca nowy uklad, w ktorym jeden kafelek obrocil sie o 90 stopni albo zmienil ksztalt na inny, dozwolony dla jego rozmiaru.
export function losowanie_zmiany(kafelki: readonly Kafelek[], losowanie: Losowanie = Math.random): Kafelek[] {
  const kafelek = losowanie_elementu(kafelki, losowanie);
  const obrot_zamiast_zmiany = losowanie() < 0.5;
  const inne_rodzaje = RODZAJE_DLA_BOKU[kafelek.bok].filter((rodzaj) => rodzaj !== kafelek.rodzaj);
  const nowy = obrot_zamiast_zmiany
    ? { ...kafelek, obrot: kafelek.obrot + 90 }
    : { ...kafelek, rodzaj: losowanie_elementu(inne_rodzaje, losowanie), wersja: kafelek.wersja + 1 };
  return kafelki.map((inny) => (inny.id === kafelek.id ? nowy : inny));
}

// Jeden krok animacji: najczesciej ruch, a gdy nie ma gdzie ruszyc albo wypadnie zmiana, obrot lub zmiana ksztaltu.
export function losowanie_kroku(kafelki: readonly Kafelek[], kolumny: number, losowanie: Losowanie = Math.random): Kafelek[] {
  if (losowanie() < SZANSA_RUCHU) {
    const po_ruchu = losowanie_ruchu(kafelki, kolumny, losowanie);
    if (po_ruchu) return po_ruchu;
  }
  return losowanie_zmiany(kafelki, losowanie);
}

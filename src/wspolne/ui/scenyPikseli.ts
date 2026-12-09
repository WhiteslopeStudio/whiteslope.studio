// Sceny ozywionej tablicy z kwadratowych pikseli (komponent TablicaPikseli). Kazda scena to krotka animacja w JEDNYM kolorze
// (niebieski, czarny, karmazynowy albo bialy), zeby kolory sie nie mieszaly. Scena jest czysta funkcja czasu: dostaje czas od jej poczatku
// oraz rozmiar tablicy i zwraca liste zapalonych pol [kolumna, wiersz, przezroczystosc]. Rysowaniem zajmuje sie komponent.

export type KomorkaSceny = readonly [kolumna: number, wiersz: number, alfa: number];
export type KolorSceny = 'niebieski' | 'czarny' | 'karmazyn' | 'bialy' | 'szary';

export type Scena = {
  nazwa: string;
  kolor: KolorSceny;
  czas_ms: number;
  rysowanie: (czas_ms: number, kolumny: number, wiersze: number) => KomorkaSceny[];
};

export const LICZBA_WIERSZY_TABLICY = 11;

function wygladzanie(x: number) {
  const ogr = Math.min(1, Math.max(0, x));
  return ogr * ogr * (3 - 2 * ogr);
}

// Powtarzalne "losowanie" z numeru, zeby kolejne klatki dawaly ten sam wynik.
function los(numer: number) {
  const x = Math.sin(numer * 127.1) * 43758.5453;
  return x - Math.floor(x);
}

function pola_szkicu(szkic: readonly string[]) {
  const pola: [number, number][] = [];
  szkic.forEach((wiersz, y) => [...wiersz].forEach((znak, x) => znak === '#' && pola.push([x, y])));
  return pola;
}

function stawianie_szkicu(pola: readonly (readonly [number, number])[], x0: number, y0: number, alfa = 1): KomorkaSceny[] {
  return pola.map(([x, y]) => [Math.round(x0) + x, Math.round(y0) + y, alfa] as const);
}

const STRZALKA = pola_szkicu([
  '.......#...',
  '........#..',
  '.........#.',
  '###########',
  '.........#.',
  '........#..',
  '.......#...',
]);

const PTASZEK = pola_szkicu([
  '..........#',
  '.........##',
  '#.......##.',
  '##.....##..',
  '.##...##...',
  '..##.##....',
  '...###.....',
  '....#......',
]);

const OKNO = pola_szkicu([
  '#############',
  '#.#.#.......#',
  '#############',
  '#...........#',
  '#.#####.....#',
  '#...........#',
  '#.###.#####.#',
  '#...........#',
  '#############',
]);

const KURSOR = pola_szkicu([
  '#.....',
  '##....',
  '###...',
  '####..',
  '#####.',
  '######',
  '####..',
  '#..#..',
  '...##.',
]);

// Strzalka dwa razy przelatuje przez cala tablice z lewej do prawej, za nia ciagnie sie blady slad.
const strzalka: Scena = {
  nazwa: 'strzalka',
  kolor: 'niebieski',
  czas_ms: 5200,
  rysowanie(czas_ms, kolumny, wiersze) {
    const faza = (czas_ms / (this.czas_ms / 2)) % 1;
    const x = -11 + (kolumny + 11) * wygladzanie(faza);
    const y0 = (wiersze - 7) / 2;
    return [
      ...stawianie_szkicu(STRZALKA, x - 6, y0, 0.18),
      ...stawianie_szkicu(STRZALKA, x - 3, y0, 0.4),
      ...stawianie_szkicu(STRZALKA, x, y0),
    ];
  },
};

// Obracajacy sie pierscien z ogonem na srodku i pasek postepu na dole.
const ladowanie: Scena = {
  nazwa: 'ladowanie',
  kolor: 'czarny',
  czas_ms: 5200,
  rysowanie(czas_ms, kolumny, wiersze) {
    const komorki: KomorkaSceny[] = [];
    const sx = kolumny / 2 - 0.5;
    const sy = (wiersze - 3) / 2 - 0.5;
    const glowa = (czas_ms / 1100) * 12;
    for (let k = 0; k < 12; k += 1) {
      const kat = (k / 12) * Math.PI * 2 - Math.PI / 2;
      const ogon = (((glowa - k) % 12) + 12) % 12;
      const alfa = Math.max(0.12, 1 - ogon / 8);
      komorki.push([Math.round(sx + Math.cos(kat) * 3.4), Math.round(sy + Math.sin(kat) * 3.4), alfa]);
    }
    const postep = wygladzanie((czas_ms % 2600) / 2600) * kolumny;
    for (let x = 0; x < postep; x += 1) komorki.push([x, wiersze - 2, 1]);
    return komorki;
  },
};

// Ptaszek rysuje sie od lewej, chwile stoi i na koniec mruga.
const ptaszek: Scena = {
  nazwa: 'ptaszek',
  kolor: 'karmazyn',
  czas_ms: 4400,
  rysowanie(czas_ms, kolumny, wiersze) {
    const postep = Math.min(1, czas_ms / (this.czas_ms * 0.4));
    const widoczne = PTASZEK.filter(([x]) => x / 11 <= postep);
    const mruganie = czas_ms > this.czas_ms * 0.78 && Math.floor(czas_ms / 220) % 2 === 0;
    return mruganie ? [] : stawianie_szkicu(widoczne, kolumny / 2 - 5.5, (wiersze - 8) / 2);
  },
};

// Biala fala biegnie po skosie przez cala tablice.
const fala: Scena = {
  nazwa: 'fala',
  kolor: 'bialy',
  czas_ms: 4200,
  rysowanie(czas_ms, kolumny, wiersze) {
    const komorki: KomorkaSceny[] = [];
    const zasieg = kolumny + wiersze * 2 + 10;
    const polozenie = (czas_ms / this.czas_ms) * zasieg - 5;
    for (let y = 0; y < wiersze; y += 1) {
      for (let x = 0; x < kolumny; x += 1) {
        const alfa = 1 - Math.abs(x + y * 2 - polozenie) / 4;
        if (alfa > 0) komorki.push([x, y, alfa]);
      }
    }
    return komorki;
  },
};

// Okno przegladarki rysuje sie wiersz po wierszu, a potem mruga.
const okno: Scena = {
  nazwa: 'okno',
  kolor: 'niebieski',
  czas_ms: 4800,
  rysowanie(czas_ms, kolumny, wiersze) {
    const postep = Math.min(1, czas_ms / (this.czas_ms * 0.55));
    const widoczne = OKNO.filter(([, y]) => y / 9 <= postep);
    const mruganie = czas_ms > this.czas_ms * 0.8 && Math.floor(czas_ms / 240) % 2 === 0;
    return mruganie ? [] : stawianie_szkicu(widoczne, kolumny / 2 - 6.5, (wiersze - 9) / 2);
  },
};

// Kursor odwiedza kilka miejsc tablicy i w kazdym klika, a po kliknieciu rozchodzi sie kwadratowa fala.
const SCIEZKA_KURSORA = [
  [0.14, 0.22],
  [0.38, 0.66],
  [0.62, 0.26],
  [0.84, 0.62],
  [0.5, 0.42],
] as const;

const kursor: Scena = {
  nazwa: 'kursor',
  kolor: 'czarny',
  czas_ms: 6000,
  rysowanie(czas_ms, kolumny, wiersze) {
    const odcinek_ms = this.czas_ms / SCIEZKA_KURSORA.length;
    const numer = Math.min(SCIEZKA_KURSORA.length - 1, Math.floor(czas_ms / odcinek_ms));
    const faza = (czas_ms - numer * odcinek_ms) / odcinek_ms;
    const cel = SCIEZKA_KURSORA[numer];
    const start = SCIEZKA_KURSORA[(numer + SCIEZKA_KURSORA.length - 1) % SCIEZKA_KURSORA.length];
    const ruch = wygladzanie(faza / 0.6);
    const px = Math.round((start[0] + (cel[0] - start[0]) * ruch) * kolumny);
    const py = Math.round((start[1] + (cel[1] - start[1]) * ruch) * (wiersze - 9));
    const komorki: KomorkaSceny[] = stawianie_szkicu(KURSOR, px, py);
    if (faza > 0.62) {
      const promien = Math.floor(((faza - 0.62) / 0.38) * 5) + 1;
      const cx = Math.round(cel[0] * kolumny);
      const cy = Math.round(cel[1] * (wiersze - 9));
      for (let y = cy - promien; y <= cy + promien; y += 1) {
        for (let x = cx - promien; x <= cx + promien; x += 1) {
          if (Math.max(Math.abs(x - cx), Math.abs(y - cy)) === promien) komorki.push([x, y, 0.55 - promien * 0.08]);
        }
      }
    }
    return komorki;
  },
};

// Deszcz: w czesci kolumn spadaja krotkie smugi z blednacym ogonem.
const deszcz: Scena = {
  nazwa: 'deszcz',
  kolor: 'karmazyn',
  czas_ms: 5200,
  rysowanie(czas_ms, kolumny, wiersze) {
    const komorki: KomorkaSceny[] = [];
    const droga = wiersze + 8;
    for (let x = 0; x < kolumny; x += 1) {
      if (los(x * 3.1) < 0.4) continue;
      const predkosc = 3 + los(x) * 5;
      const glowa = ((czas_ms / 1000) * predkosc + los(x + 9) * droga) % droga - 2;
      for (let k = 0; k < 4; k += 1) {
        const y = Math.round(glowa) - k;
        if (y >= 0 && y < wiersze) komorki.push([x, y, 1 - k * 0.25]);
      }
    }
    return komorki;
  },
};


// Grube strzalki (szewrony ">") w prawo: grubosc 4 pola, rozstaw 8 pol.
const GRUBOSC_SZEWRONU = 4;
const ROZSTAW_SZEWRONOW = 8;

// Etapy wspolpracy (te same, co w sekcji "Jak wyglada wspolpraca"): kazdy ma wlasna krotka animacje w oknie 21 x 11 pol po prawej stronie tablicy.
// Sceny etapow dostaja postep p (0 - 1) i zwracaja pola we wspolrzednych okna.
const SZEROKOSC_OKNA = 21;
const WYSOKOSC_OKNA = 11;
const CZAS_ETAPU_MS = 3600;
const CZAS_BLENDY_ETAPU_MS = 480;

const CYFRA_4 = pola_szkicu(['#.#', '#.#', '###', '..#', '..#']);
const CYFRA_8 = pola_szkicu(['###', '#.#', '###', '#.#', '###']);
const RAKIETA = pola_szkicu(['..#..', '.###.', '.###.', '.###.', '#####', '#.#.#']);

function ramka(x: number, y: number, szerokosc: number, wysokosc: number, alfa = 1): KomorkaSceny[] {
  const komorki: KomorkaSceny[] = [];
  for (let i = 0; i < szerokosc; i += 1) komorki.push([x + i, y, alfa], [x + i, y + wysokosc - 1, alfa]);
  for (let i = 1; i < wysokosc - 1; i += 1) komorki.push([x, y + i, alfa], [x + szerokosc - 1, y + i, alfa]);
  return komorki;
}

function pelny_prostokat(x: number, y: number, szerokosc: number, wysokosc: number, alfa = 1): KomorkaSceny[] {
  const komorki: KomorkaSceny[] = [];
  for (let j = 0; j < wysokosc; j += 1) for (let i = 0; i < szerokosc; i += 1) komorki.push([x + i, y + j, alfa]);
  return komorki;
}

function odcinek_poziomy(x: number, y: number, dlugosc: number, alfa = 1): KomorkaSceny[] {
  return pelny_prostokat(x, y, Math.max(0, Math.floor(dlugosc)), 1, alfa);
}

// Pojawianie sie w przedziale postepu: 0 przed poczatkiem, 1 po koncu.
function pojawianie(p: number, od: number, czas: number) {
  return wygladzanie((p - od) / czas);
}

// Etap 1: "Opisujesz projekt" - formularz, w ktorym pisze sie linie tekstu, a na koncu wciska sie przycisk.
function etap_formularz(p: number, czas_ms: number): KomorkaSceny[] {
  const komorki: KomorkaSceny[] = ramka(1, 0, 19, 11);
  let kursor_y = 2;
  for (let i = 0; i < 3; i += 1) {
    const postep = Math.min(1, Math.max(0, (p - 0.06 - i * 0.2) / 0.2));
    komorki.push(...odcinek_poziomy(3, 2 + i * 2, 15 * postep));
    if (postep > 0 && postep < 1) kursor_y = 2 + i * 2;
  }
  if (p < 0.7 && Math.floor(czas_ms / 260) % 2 === 0) komorki.push([3 + Math.floor(15 * Math.min(1, Math.max(0, (p - 0.06 - ((kursor_y - 2) / 2) * 0.2) / 0.2))), kursor_y, 1]);
  const nacisk = p > 0.8 && p < 0.88 ? 0.5 : 1;
  if (p > 0.72) komorki.push(...pelny_prostokat(11, 8, 7, 2, nacisk * pojawianie(p, 0.72, 0.06)));
  return komorki;
}

// Etap 2: "Wycena do 48 godzin" - zegar z obracajaca sie wskazowka i napis 48.
function etap_wycena(p: number): KomorkaSceny[] {
  const komorki: KomorkaSceny[] = [];
  const cx = 5;
  const cy = 5;
  for (let y = 0; y < 11; y += 1) {
    for (let x = 0; x < 11; x += 1) {
      const odleglosc = Math.hypot(x - cx, y - cy);
      if (Math.abs(odleglosc - 4.6) < 0.62) komorki.push([x, y, 1]);
    }
  }
  const kat = p * Math.PI * 2 * 3;
  for (let k = 0; k <= 3; k += 1) komorki.push([Math.round(cx + Math.sin(kat) * k), Math.round(cy - Math.cos(kat) * k), 1]);
  komorki.push(...stawianie_szkicu(CYFRA_4, 13, 3, pojawianie(p, 0.12, 0.15)));
  komorki.push(...stawianie_szkicu(CYFRA_8, 17, 3, pojawianie(p, 0.3, 0.15)));
  return komorki;
}

// Etap 3: "Wizualizacja przy ofercie specjalnej" - szkic strony budowany element po elemencie.
function etap_wizualizacja(p: number): KomorkaSceny[] {
  const komorki: KomorkaSceny[] = ramka(1, 0, 19, 11, pojawianie(p, 0, 0.1));
  komorki.push(...odcinek_poziomy(2, 2, 17, pojawianie(p, 0.12, 0.12)), [3, 1, pojawianie(p, 0.12, 0.12)], [5, 1, pojawianie(p, 0.12, 0.12)]);
  komorki.push(...ramka(3, 4, 7, 5, pojawianie(p, 0.3, 0.15)));
  komorki.push([4, 7, pojawianie(p, 0.4, 0.1)], [5, 6, pojawianie(p, 0.4, 0.1)], [6, 7, pojawianie(p, 0.4, 0.1)], [8, 5, pojawianie(p, 0.45, 0.1)]);
  komorki.push(...odcinek_poziomy(12, 4, 6, pojawianie(p, 0.55, 0.12)));
  komorki.push(...odcinek_poziomy(12, 6, 6, pojawianie(p, 0.68, 0.12)));
  komorki.push(...odcinek_poziomy(12, 8, 4, pojawianie(p, 0.8, 0.12)));
  return komorki;
}

// Etap 4: "Tresci, materialy i projekt" - zdjecie, tekst i film pojawiaja sie kolejno.
function etap_tresci(p: number): KomorkaSceny[] {
  const komorki: KomorkaSceny[] = [];
  const zdjecie = pojawianie(p, 0.08, 0.18);
  komorki.push(...ramka(0, 2, 7, 7, zdjecie), [5, 4, zdjecie], [1, 7, zdjecie], [2, 6, zdjecie], [3, 5, zdjecie], [4, 6, zdjecie], [5, 7, zdjecie]);
  const tekst = pojawianie(p, 0.38, 0.18);
  komorki.push(...odcinek_poziomy(8, 3, 6, tekst), ...odcinek_poziomy(8, 5, 6, tekst), ...odcinek_poziomy(8, 7, 4, tekst));
  const film = pojawianie(p, 0.68, 0.18);
  komorki.push(...ramka(15, 2, 6, 7, film));
  for (let y = 3; y <= 7; y += 1) komorki.push([17, y, film]);
  for (let y = 4; y <= 6; y += 1) komorki.push([18, y, film]);
  komorki.push([19, 5, film]);
  return komorki;
}

// Etap 5: "SEO i wdrozenie" - slupki rosna jeden po drugim, na koncu pojawia sie strzalka w gore.
function etap_seo(p: number): KomorkaSceny[] {
  const komorki: KomorkaSceny[] = [...odcinek_poziomy(0, 10, 21)];
  const wysokosci = [3, 5, 7, 9];
  wysokosci.forEach((wysokosc, numer) => {
    const wzrost = Math.round(wysokosc * pojawianie(p, 0.08 + numer * 0.16, 0.2));
    komorki.push(...pelny_prostokat(1 + numer * 4, 10 - wzrost, 3, wzrost));
  });
  const strzalka = pojawianie(p, 0.72, 0.12);
  const unoszenie = Math.floor(p * 10) % 2;
  const gora = 1 + unoszenie;
  komorki.push([19, gora, strzalka], [18, gora + 1, strzalka], [20, gora + 1, strzalka], [17, gora + 2, strzalka], [21, gora + 2, strzalka]);
  for (let y = gora + 1; y <= gora + 6; y += 1) komorki.push([19, y, strzalka]);
  return komorki;
}

// Etap 6: "Start i wsparcie" - rakieta startuje w gore, a obok rysuje sie ptaszek.
function etap_start(p: number, czas_ms: number): KomorkaSceny[] {
  const komorki: KomorkaSceny[] = [];
  const wzlot = wygladzanie(p / 0.7);
  const y = 11 - wzlot * 22;
  komorki.push(...stawianie_szkicu(RAKIETA, 3, y));
  if (p < 0.7) komorki.push([4, Math.round(y) + 6, Math.floor(czas_ms / 90) % 2 ? 1 : 0.5], [5, Math.round(y) + 6, 1], [5, Math.round(y) + 7, 0.5]);
  const znak = Math.min(1, Math.max(0, (p - 0.5) / 0.35));
  komorki.push(...stawianie_szkicu(PTASZEK.filter(([x]) => x / 11 <= znak), 10, 1));
  return komorki;
}

const ETAPY_DROGI: readonly ((p: number, czas_ms: number) => KomorkaSceny[])[] = [etap_formularz, etap_wycena, etap_wizualizacja, etap_tresci, etap_seo, etap_start];

// Droga: etapy wspolpracy graja po kolei, nigdy razem. Na srodku tablicy odtwarza sie animacja etapu n, potem od lewej do prawej przelatuje pas grubych strzalek,
// potem na srodku odtwarza sie etap n+1 i tak do konca, a na koncu cala droga zaczyna sie od nowa.
const CZAS_PRZEJSCIA_STRZALEK_MS = 2800;
const PREDKOSC_STRZALEK_POL_NA_SEKUNDE = 10;
const OKRES_ETAPU_MS = CZAS_ETAPU_MS + CZAS_PRZEJSCIA_STRZALEK_MS;

const droga: Scena = {
  nazwa: 'droga',
  kolor: 'szary',
  czas_ms: ETAPY_DROGI.length * OKRES_ETAPU_MS,
  rysowanie(czas_ms, kolumny, wiersze) {
    const komorki: KomorkaSceny[] = [];
    const numer = Math.min(ETAPY_DROGI.length - 1, Math.floor(czas_ms / OKRES_ETAPU_MS));
    const lokalny = czas_ms - numer * OKRES_ETAPU_MS;
    if (lokalny < CZAS_ETAPU_MS) {
      const x_okna = Math.round((kolumny - SZEROKOSC_OKNA) / 2);
      const y_okna = Math.floor((wiersze - WYSOKOSC_OKNA) / 2);
      const mnoznik = Math.min(1, lokalny / CZAS_BLENDY_ETAPU_MS, (CZAS_ETAPU_MS - lokalny) / CZAS_BLENDY_ETAPU_MS);
      for (const [x, y, alfa] of ETAPY_DROGI[numer](lokalny / CZAS_ETAPU_MS, lokalny)) {
        komorki.push([x_okna + Math.round(x), y_okna + Math.round(y), alfa * mnoznik]);
      }
      return komorki;
    }
    // Grube strzalki wyplywaja z lewej strony i laduja tablice jak pasek postepu: najpierw front napelnia ja od lewej do prawej, potem tylna krawedz
    // wymiata strzalki w prawo. Wzor caly czas plynie w prawo, a oba brzegi ruszaja i hamuja lagodnie.
    const faza = (lokalny - CZAS_ETAPU_MS) / CZAS_PRZEJSCIA_STRZALEK_MS;
    const zasieg = kolumny + 1;
    const front = wygladzanie(faza * 2) * zasieg;
    const ogon = wygladzanie(faza * 2 - 1) * zasieg;
    const przesuniecie = (czas_ms / 1000) * PREDKOSC_STRZALEK_POL_NA_SEKUNDE;
    for (let y = 0; y < wiersze; y += 1) {
      const odleglosc = Math.min(y, wiersze - 1 - y);
      for (let x = Math.max(0, Math.floor(ogon)); x < Math.min(kolumny, Math.ceil(front)); x += 1) {
        const polozenie = Math.round(x - przesuniecie) - odleglosc;
        if ((((polozenie % ROZSTAW_SZEWRONOW) + ROZSTAW_SZEWRONOW) % ROZSTAW_SZEWRONOW) < GRUBOSC_SZEWRONU) komorki.push([x, y, 1]);
      }
    }
    return komorki;
  },
};

// Na razie tablica pokazuje tylko "droge"; pozostale sceny zostaja w kodzie do pozniejszego uzycia.
export const WSZYSTKIE_SCENY_TABLICY: readonly Scena[] = [strzalka, ladowanie, ptaszek, fala, okno, kursor, deszcz];
export const SCENY_TABLICY: readonly Scena[] = [droga];
export const CZAS_PRZEJSCIA_MS = 320;

// Wybiera scene dla czasu od startu petli i zwraca jej lokalny czas oraz mnoznik przezroczystosci (plynne wejscie i wyjscie).
export function wybieranie_sceny(czas_ms: number, sceny: readonly Scena[] = SCENY_TABLICY) {
  const calosc = sceny.reduce((suma, scena) => suma + scena.czas_ms, 0);
  let reszta = czas_ms % calosc;
  for (const scena of sceny) {
    if (reszta < scena.czas_ms) {
      const mnoznik = Math.min(1, reszta / CZAS_PRZEJSCIA_MS, (scena.czas_ms - reszta) / CZAS_PRZEJSCIA_MS);
      return { scena, czas_ms: reszta, mnoznik };
    }
    reszta -= scena.czas_ms;
  }
  return { scena: sceny[0], czas_ms: 0, mnoznik: 1 };
}

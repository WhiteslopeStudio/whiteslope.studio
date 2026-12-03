// Dekoracja po prawej: mozaika małych kwadratów bez odstępów, przyklejona do górnej krawędzi
// pasa i sięgająca daleko w lewo (ok. 80% szerokości).
// Najwyższy rząd to głębsze odcienie niebieskiego (bez czerni), a niżej kwadraty są w kolorach marki (niebieskie w różnych
// odcieniach i białe), coraz jaśniejsze i rzadsze ku dołowi, więc mozaika rozpuszcza się w tle.
// Układ jest wyliczany deterministycznie (bez losowania), żeby serwer i przeglądarka
// wyrenderowały to samo.
const KOLUMNY_KWADRATOW = 52;
const WIERSZE_KWADRATOW = 8;
const BOK_KWADRATU_PX = 24;

// Palety kwadratów: im niżej w kolumnie, tym jaśniejsze kolory (zlewają się z błękitem tła).
// Kolory marki: niebieskie w kilku odcieniach i biały, bez czerni.
const PALETA_GORNA = ['#2447d6', '#3561ff', '#0070ff', '#2f6bff', '#4d7bff'];
const PALETA_MOCNA = ['#0070ff', '#0070ff', '#3561ff', '#3561ff', '#ffffff', '#ffffff'];
const PALETA_SREDNIA = ['#5b84ff', '#7d9bff', '#0070ff', '#ffffff', '#ffffff', '#3561ff'];
const PALETA_JASNA = ['#a9bbff', '#c8d4ff', '#ffffff', '#e6ecff', '#b4c3ff', '#ffffff'];

const KWADRATY = Array.from({ length: KOLUMNY_KWADRATOW * WIERSZE_KWADRATOW }, (_, n) => {
  const kolumna = n % KOLUMNY_KWADRATOW;
  const wiersz = Math.floor(n / KOLUMNY_KWADRATOW);
  const losowa = ((kolumna * 37 + wiersz * 91 + kolumna * wiersz * 13 + 17) % 100) / 100;
  const drugaLosowa = ((kolumna * 53 + wiersz * 29 + kolumna * wiersz * 7 + 41) % 100) / 100;
  const polozenie = kolumna / (KOLUMNY_KWADRATOW - 1); // 0 przy lewym końcu, 1 przy prawym
  const glebokosc = 1.5 + (WIERSZE_KWADRATOW - 2.5) * Math.pow(polozenie, 1.25);
  const udzial = wiersz / glebokosc; // 0 na górze kolumny, 1 na jej dole

  // Górny rząd zawsze obecny; niżej kwadratów ubywa
  const obecny = wiersz === 0 || (udzial < 1 && losowa > udzial * 0.85);
  if (!obecny) return { n, kolor: 'transparent' };

  if (wiersz === 0) return { n, kolor: PALETA_GORNA[Math.floor(drugaLosowa * 100) % PALETA_GORNA.length] };

  const paleta = udzial < 0.35 ? PALETA_MOCNA : udzial < 0.7 ? PALETA_SREDNIA : PALETA_JASNA;
  return { n, kolor: paleta[Math.floor(drugaLosowa * 100) % paleta.length] };
});

// Miejsce mozaiki: zawsze u gory z prawej, rozni sie tylko szerokosc.
const POLOZENIA = {
  goraPrawy: 'right-0 top-0 w-[80%]',
  goraPrawyWaski: 'right-0 top-0 w-[45%]',
} as const;

// Rodzic musi miec "relative" i "overflow-hidden".
export function MozaikaKwadratow({ polozenie = 'goraPrawy' }: { polozenie?: keyof typeof POLOZENIA }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute hidden justify-end overflow-hidden lg:flex ${POLOZENIA[polozenie]}`}
    >
      <div
        className="grid shrink-0 opacity-30"
        style={{ gridTemplateColumns: `repeat(${KOLUMNY_KWADRATOW}, ${BOK_KWADRATU_PX}px)` }}
      >
        {KWADRATY.map((kwadrat) => (
          <span
            key={kwadrat.n}
            className="block"
            style={{
              width: BOK_KWADRATU_PX,
              height: BOK_KWADRATU_PX,
              backgroundColor: kwadrat.kolor,
            }}
          />
        ))}
      </div>
    </div>
  );
}

import type { ReactNode } from 'react';

// Rozbudowany rysunek liniowy na tlo sekcji albo panelu (jak ilustracje na stronach agencji): okna przegladarki,
// telefon, kursor, siatka konstrukcyjna. Wszystko rysowane w kodzie, jedna cienka linia (1 px, niezalezna od skalowania).
// Kolor linii bierze sie z koloru tekstu rodzica (np. text-marka-chaber/30), wiec jasnosc ustala miejsce uzycia.
// "motyw" to kolor wypelnienia okien: ma byc taki jak tlo, zeby linie z tylu nie przeswitywaly przez okna z przodu.
// "akcent": czesc elementow w kolorze marka-niebieski (przelamanie jednokolorowego rysunku).
// Rodzic musi miec "relative" i "overflow-hidden". Rysunek jest dekoracja, wiec nie ma tekstu alternatywnego.
const WYPELNIENIA = {
  mgielka: 'fill-marka-mgielka-jasna',
  biel: 'fill-marka-biel',
  czern: 'fill-marka-czern',
} as const;

type Motyw = keyof typeof WYPELNIENIA;

// Zanik: rysunek rozpuszcza sie przy jednej krawedzi, zeby nie wchodzil na tekst.
const ZANIKI = {
  brak: '',
  lewo: '[mask-image:linear-gradient(to_right,transparent,black_55%)]',
  dol: '[mask-image:linear-gradient(to_bottom,black_35%,transparent)]',
} as const;

// Siatka krzyzykow (male plusy) o zadanym rozmiarze: rzedy i kolumny co "krok".
function krzyzyki(x: number, y: number, kolumny: number, rzedy: number, krok: number, bok = 5) {
  const odcinki: string[] = [];
  for (let wiersz = 0; wiersz < rzedy; wiersz += 1) {
    for (let kolumna = 0; kolumna < kolumny; kolumna += 1) {
      const sx = x + kolumna * krok;
      const sy = y + wiersz * krok;
      odcinki.push(`M${sx - bok} ${sy}h${bok * 2}M${sx} ${sy - bok}v${bok * 2}`);
    }
  }
  return odcinki.join('');
}

// Kreski podzialki na okregu (co 7,5 stopnia, naprzemiennie dluzsze i krotsze).
function podzialka(cx: number, cy: number, promien: number) {
  const odcinki: string[] = [];
  for (let numer = 0; numer < 48; numer += 1) {
    const kat = (numer * 7.5 * Math.PI) / 180;
    const dlugosc = numer % 2 === 0 ? 12 : 6;
    const x1 = cx + Math.cos(kat) * promien;
    const y1 = cy + Math.sin(kat) * promien;
    const x2 = cx + Math.cos(kat) * (promien + dlugosc);
    const y2 = cy + Math.sin(kat) * (promien + dlugosc);
    odcinki.push(`M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}`);
  }
  return odcinki.join('');
}

// Linie siatki konstrukcyjnej co "krok" na calym polu rysunku.
function siatka(szerokosc: number, wysokosc: number, krok: number) {
  const odcinki: string[] = [];
  for (let x = krok; x < szerokosc; x += krok) odcinki.push(`M${x} 0V${wysokosc}`);
  for (let y = krok; y < wysokosc; y += krok) odcinki.push(`M0 ${y}H${szerokosc}`);
  return odcinki.join('');
}

const KRZYZYKI_DOLNE = krzyzyki(60, 520, 7, 3, 36);
const KRZYZYKI_GORNE = krzyzyki(700, 40, 5, 2, 36);
const SIATKA = siatka(1200, 640, 80);
const PODZIALKA = podzialka(900, 320, 232);
const KRZYZYKI_PLANU = krzyzyki(80, 80, 14, 7, 80, 4);

// Okno przegladarki: obrys, pasek z trzema kropkami i polem adresu. Zawartosc dorysowuje wywolujacy.
function Okno({ x, y, szerokosc, wysokosc, children }: { x: number; y: number; szerokosc: number; wysokosc: number; children?: ReactNode }) {
  return (
    <g>
      <rect x={x} y={y} width={szerokosc} height={wysokosc} rx="8" />
      <path d={`M${x} ${y + 34}H${x + szerokosc}`} />
      <circle cx={x + 20} cy={y + 17} r="4.5" />
      <circle cx={x + 38} cy={y + 17} r="4.5" />
      <circle cx={x + 56} cy={y + 17} r="4.5" />
      <rect x={x + 86} y={y + 8} width={Math.min(240, szerokosc - 180)} height="18" rx="9" />
      {children}
    </g>
  );
}

// Pole na zdjecie: prostokat z przekatnymi.
function Zdjecie({ x, y, szerokosc, wysokosc }: { x: number; y: number; szerokosc: number; wysokosc: number }) {
  return (
    <g>
      <rect x={x} y={y} width={szerokosc} height={wysokosc} rx="4" />
      <path d={`M${x} ${y}L${x + szerokosc} ${y + wysokosc}M${x + szerokosc} ${y}L${x} ${y + wysokosc}`} />
    </g>
  );
}

// Akcent: wybrane fragmenty (kursor, okregi, telefon, przyciski) w kolorze marka-niebieski zamiast koloru linii.
const AKCENT = 'text-marka-niebieski';

function Przegladarki({ motyw, akcent }: { motyw: Motyw; akcent: boolean }) {
  const a = akcent ? AKCENT : '';
  return (
    <>
      <path d={KRZYZYKI_DOLNE} />
      <path d={KRZYZYKI_GORNE} />
      <g className={a}>
        <circle cx="1090" cy="60" r="44" />
        <circle cx="1090" cy="60" r="88" />
        <circle cx="1090" cy="60" r="132" strokeDasharray="3 7" />
      </g>
      <circle cx="1010" cy="520" r="116" strokeDasharray="3 7" />
      <path d="M720 640L1200 360M780 640L1200 400" />

      <g className={WYPELNIENIA[motyw]}>
        <Okno x={420} y={230} szerokosc={520} wysokosc={360}>
          <rect x="450" y="286" width="460" height="120" rx="4" />
          <path d="M450 406c60-50 110-50 170 0s110 50 170 0 90-30 120-10" />
          <path d="M470 440h140M470 458h100M640 440h110M640 458h80M780 440h110M780 458h90" />
          <rect x="450" y="490" width="140" height="70" rx="4" />
          <rect x="610" y="490" width="140" height="70" rx="4" />
          <rect x="770" y="490" width="140" height="70" rx="4" />
        </Okno>

        <Okno x={40} y={60} szerokosc={560} wysokosc={380}>
          <path d="M70 104h56M432 104h38M486 104h38M540 104h38" />
          <path d="M70 156h232M70 180h176M70 214h196M70 230h150" />
          <rect x="70" y="256" width="100" height="28" rx="14" className={akcent ? `${AKCENT} fill-marka-niebieski` : ""} />
          <Zdjecie x={340} y={134} szerokosc={230} wysokosc={150} />
          <circle cx="455" cy="209" r="26" />
          <rect x="70" y="320" width="150" height="92" rx="4" />
          <rect x="235" y="320" width="150" height="92" rx="4" />
          <rect x="400" y="320" width="170" height="92" rx="4" />
          <path d="M86 342h62M86 358h104M86 376h70M251 342h62M251 358h104M251 376h70M416 342h62M416 358h122M416 376h80" />
        </Okno>

        <g className={a}>
          <rect x="980" y="96" width="150" height="290" rx="24" />
          <path d="M1034 114h42" />
          <Zdjecie x={998} y={146} szerokosc={114} wysokosc={80} />
          <path d="M998 246h114M998 264h86M998 282h100" />
          <rect x="998" y="316" width="114" height="30" rx="15" className={akcent ? "fill-marka-niebieski" : ""} />
        </g>
      </g>

      <path d="M940 268C962 236 962 214 980 196" strokeDasharray="4 6" />
      <path d="M40 474H600M40 464v20M600 464v20" />
      <rect x="296" y="466" width="48" height="16" rx="3" />
      <g className={a}>
        <path d="M884 424v36l9-9 9 19 9-4-9-18 13-2z" className={akcent ? "fill-marka-niebieski" : ""} />
        <circle cx="884" cy="424" r="16" strokeDasharray="3 5" />
        <circle cx="884" cy="424" r="30" strokeDasharray="3 5" />
      </g>

    </>
  );
}

function Plan() {
  return (
    <>
      <path d={SIATKA} strokeOpacity="0.5" />
      <path d={KRZYZYKI_PLANU} />
      <circle cx="900" cy="320" r="90" />
      <circle cx="900" cy="320" r="160" strokeDasharray="3 7" />
      <circle cx="900" cy="320" r="232" />
      <path d={PODZIALKA} />
      <path d="M900 40V600M600 320H1200" strokeDasharray="2 8" />
      <path d="M640 200l78 45v90l-78 45-78-45v-90z" />
      <path d="M640 290l78-45M640 290l-78-45M640 290v90" />
      <Okno x={200} y={110} szerokosc={260} wysokosc={170}>
        <path d="M222 168h110M222 190h80" />
        <Zdjecie x={350} y={150} szerokosc={90} wysokosc={64} />
        <rect x="222" y="224" width="70" height="22" rx="11" />
      </Okno>
      <path d="M0 520C180 420 360 600 600 480S920 400 1200 470" />
      <path d="M0 560C200 470 380 630 620 520S940 450 1200 510" strokeDasharray="4 6" />
      <path d="M120 600V560M420 600V560M120 580H420" />
      <path d="M700 600A90 90 0 0 1 790 510" />
      <path d="M700 600H790M700 600V510" strokeDasharray="3 6" />
    </>
  );
}

export function RysunekTla({
  rodzaj = 'przegladarki', motyw = 'mgielka', zanik = 'brak', akcent = false, className = '',
}: {
  rodzaj?: 'przegladarki' | 'plan';
  motyw?: Motyw;
  zanik?: keyof typeof ZANIKI;
  akcent?: boolean;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 640"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`pointer-events-none absolute inset-0 h-full w-full [&_*]:[vector-effect:non-scaling-stroke] ${ZANIKI[zanik]} ${className}`}
    >
      {rodzaj === 'przegladarki' ? <Przegladarki motyw={motyw} akcent={akcent} /> : <Plan />}
    </svg>
  );
}

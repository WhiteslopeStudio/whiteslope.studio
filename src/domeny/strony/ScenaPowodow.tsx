import Image from 'next/image';
import type { CSSProperties } from 'react';
import { PlytkaIkony, type NazwaIkony } from '@/wspolne/ui/IkonyLinii';

// Scena "Dlaczego Whiteslope": zdjecie zespolu (Bartek i Patryk w bibliotece) na srodku, po lewej trzy powody, po prawej trzy.
// Od kazdego powodu biegnie pozioma przerywana linia do niebieskiej kropki na zdjeciu (kropki na lewej i prawej krawedzi zdjecia).
// Od lg: polozenie liczone w siatce o szerokosci 1000 jednostek (ta sama dla ramki, kropek, linii i podpisow), scena na cala szerokosc ekranu (max 1600 px).
// Ponizej lg: sama ramka (86% szerokosci, max 420 px), a powody w liscie nad nia (DlaczegoMy).
export type PowodSceny = { id: string; tytul: string; opis: string };

const SZEROKOSC = 1000;
// Ramka: 380 jednostek szerokosci, proporcje 10:11, rogi rounded-panel; cala ramka miesci sie w scenie.
const RAMKA = { lewo: 310, szerokosc: 380, gora: 20 };
const PROPORCJA_RAMKI = 1.1; // wysokosc ramki wzgledem szerokosci (10:11)
const WYSOKOSC_RAMKI = RAMKA.szerokosc * PROPORCJA_RAMKI;
const WYSOKOSC = Math.round(RAMKA.gora + WYSOKOSC_RAMKI);
// Kropki w procentach ramki (x, y): trzy dokladnie na lewej krawedzi ramki i trzy na prawej (srodek kropki na brzegu zdjecia).
// Wysokosc kropki to wysokosc podpisu, wiec linia jest pozioma.
const KROPKI = [
  { x: 0, y: 20, strona: 'lewa' },
  { x: 0, y: 50, strona: 'lewa' },
  { x: 0, y: 80, strona: 'lewa' },
  { x: 100, y: 20, strona: 'prawa' },
  { x: 100, y: 50, strona: 'prawa' },
  { x: 100, y: 80, strona: 'prawa' },
] as const;
// Podpisy to proste bloki bez zaokraglen (jak naglowki pakietow): cienki niebieski pasek u gory, jasnoniebieski naglowek z czarnym tytulem, pod nim biale pole z opisem. Lewy konczy sie 60 jednostek przed ramka, prawy zaczyna 60 jednostek za nia.
const PODPIS = { szerokosc: 235, odstep: 60 };
const KRAWEDZ_LEWEGO = RAMKA.lewo - PODPIS.odstep;
const KRAWEDZ_PRAWEGO = RAMKA.lewo + RAMKA.szerokosc + PODPIS.odstep;

const procent = (wartosc: number, calosc: number) => `${(wartosc / calosc) * 100}%`;
const punkt = (kropka: (typeof KROPKI)[number]) => ({
  x: RAMKA.lewo + (kropka.x / 100) * RAMKA.szerokosc,
  y: RAMKA.gora + (kropka.y / 100) * WYSOKOSC_RAMKI,
});

// Ramka ze zdjeciem: rogi rounded-panel, zdjecie wypelnia ramke (object-cover), kadr z osobami u gory.
function RamkaZdjecia({ zdjecie, opisZdjecia, rozmiary, className = '', style }: { zdjecie: string; opisZdjecia: string; rozmiary: string; className?: string; style?: CSSProperties }) {
  return (
    <div className={`absolute aspect-[10/11] overflow-hidden rounded-panel bg-marka-mgielka-jasna ${className}`} style={style}>
      <Image src={zdjecie} alt={opisZdjecia} fill sizes={rozmiary} className="object-cover object-[50%_50%]" />
    </div>
  );
}

function Podpis({ powod, kropka }: { powod: PowodSceny; kropka: (typeof KROPKI)[number] }) {
  const lewa = kropka.strona === 'lewa';
  return (
    <div
      className="absolute -translate-y-1/2 border-t-2 border-marka-niebieski text-left"
      style={{
        top: procent(punkt(kropka).y, WYSOKOSC),
        width: procent(PODPIS.szerokosc, SZEROKOSC),
        left: procent(lewa ? KRAWEDZ_LEWEGO - PODPIS.szerokosc : KRAWEDZ_PRAWEGO, SZEROKOSC),
      }}
    >
      <h3 className="hero-mobile-h1 bg-marka-mgielka-jasna px-4 py-3 text-[clamp(16px,1.5vw,22px)] leading-[1.2] tracking-tight text-balance text-marka-czern">{powod.tytul}</h3>
      <p className="border border-t-0 border-marka-czern/10 bg-marka-biel px-4 py-3 text-[clamp(12.5px,1vw,15px)] leading-snug text-marka-czern/70">{powod.opis}</p>
    </div>
  );
}

export function ScenaPowodow({ powody, zdjecie, opisZdjecia }: { powody: PowodSceny[]; zdjecie: string; opisZdjecia: string }) {
  return (
    <>
      {/* telefon i tablet: sama ramka; proporcje jak na desktopie */}
      <div className="relative mx-auto mt-12 w-[86%] max-w-[420px] lg:hidden" style={{ aspectRatio: `1 / ${PROPORCJA_RAMKI}` }}>
        <RamkaZdjecia zdjecie={zdjecie} opisZdjecia={opisZdjecia} rozmiary="(min-width: 1024px) 0px, 86vw" className="inset-x-0 top-0" />
      </div>

      {/* od lg: zdjecie na srodku, po bokach powody z liniami do kropek */}
      <div className="relative left-1/2 hidden w-screen max-w-[1600px] -translate-x-1/2 lg:block" style={{ aspectRatio: `${SZEROKOSC} / ${WYSOKOSC}` }}>
        <RamkaZdjecia
          zdjecie={zdjecie}
          opisZdjecia={opisZdjecia}
          rozmiary="(min-width: 1024px) 608px, 0px"
          style={{ left: procent(RAMKA.lewo, SZEROKOSC), width: procent(RAMKA.szerokosc, SZEROKOSC), top: procent(RAMKA.gora, WYSOKOSC) }}
        />
        <svg aria-hidden viewBox={`0 0 ${SZEROKOSC} ${WYSOKOSC}`} className="pointer-events-none absolute inset-0 h-full w-full overflow-visible">
          {KROPKI.map((kropka, numer) => {
            const { x, y } = punkt(kropka);
            const lewa = kropka.strona === 'lewa';
            const poczatek = lewa ? KRAWEDZ_LEWEGO + 8 : KRAWEDZ_PRAWEGO - 8;
            const brzeg = lewa ? RAMKA.lewo : RAMKA.lewo + RAMKA.szerokosc;
            return (
              <g key={numer}>
                {/* poza zdjeciem: chlodna szarosc, na zdjeciu: biala (czytelna na ciemnych i jasnych miejscach) */}
                <line x1={poczatek} y1={y} x2={brzeg} y2={y} stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" strokeDasharray="1 7" />
                <line x1={brzeg} y1={y} x2={x} y2={y} stroke="#FFFFFF" strokeOpacity="0.95" strokeWidth="2" strokeLinecap="round" strokeDasharray="1 7" />
                <circle cx={x} cy={y} r="15" className="fill-marka-niebieski" fillOpacity="0.28" />
                <circle cx={x} cy={y} r="8" className="fill-marka-niebieski" stroke="#FFFFFF" strokeWidth="2.5" />
              </g>
            );
          })}
        </svg>
        {powody.slice(0, 6).map((powod, numer) => <Podpis key={powod.id} powod={powod} kropka={KROPKI[numer]} />)}
      </div>
    </>
  );
}

// Lista powodow pod scena (tylko ponizej lg): ikona na plytce, tytul i opis.
export function ListaPowodowMobilna({ powody, ikony }: { powody: PowodSceny[]; ikony: Record<string, NazwaIkony> }) {
  return (
    <ul className="mt-14 grid gap-y-12 sm:grid-cols-2 lg:hidden">
      {powody.map((powod) => (
        <li key={powod.id} className="flex flex-col border-l border-marka-czern/15 pl-6 pr-4 md:pl-8 md:pr-6">
          <PlytkaIkony nazwa={ikony[powod.id]} />
          <h3 className="hero-mobile-h1 mt-7 text-[clamp(20px,1.7vw,24px)] leading-[1.2] tracking-tight text-balance">{powod.tytul}</h3>
          <p className="mt-3 text-[15px] leading-relaxed text-marka-czern/70">{powod.opis}</p>
        </li>
      ))}
    </ul>
  );
}

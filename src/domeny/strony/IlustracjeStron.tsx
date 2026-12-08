// Ilustracje rysowane w kodzie, w palecie marki z cienkimi liniami i lekkim ruchem (klasy "il-*" i "ruch-*" w marka.css).
// Motyw dobiera sie do tla karty: "jasny" (biala karta) albo "ciemny" (czarny pas). Nie ma obramowan wokol ilustracji.
// Gwiazdki stoja w miejscu, a ruch dostaja tylko cienkie linie i pojedyncze ksztalty (nic grubego nie pulsuje).
import type { ReactNode } from 'react';

export type NazwaIlustracji =
  | 'zapytania' | 'telefon' | 'szybkosc' | 'seo' | 'zaufanie' | 'panel'
  | 'wycena' | 'szkic' | 'start' | 'rozmowa' | 'faktura' | 'platnosc'
  | 'pakietJedna' | 'pakietFirma' | 'pakietPortal';

export type MotywIlustracji = 'jasny' | 'ciemny';

// Gwiazdka o promieniu ok. 8, rysowana wokol punktu (0, 0).
const GWIAZDKA = 'M0 -8l2.4 5 5.6.8-4 3.9.9 5.5L0 4.4l-4.9 2.8.9-5.5-4-3.9 5.6-.8z';

function Gwiazdki({ liczba, x, y, odstep }: { liczba: number; x: number; y: number; odstep: number }) {
  return (
    <>
      {Array.from({ length: liczba }, (_, numer) => (
        <path key={numer} d={GWIAZDKA} transform={`translate(${x + numer * odstep} ${y})`} className="il-a" />
      ))}
    </>
  );
}

const ILUSTRACJE: Record<NazwaIlustracji, { rozmiar: string; tresc: ReactNode }> = {
  // Strona prowadzi do formularza, a z niego leci wiadomosc.
  zapytania: {
    rozmiar: '0 0 320 200',
    tresc: (
      <>
        <circle cx="214" cy="100" r="84" className="il-b" />
        <rect x="34" y="30" width="176" height="140" rx="12" className="il-p" />
        <path d="M34 56H210" className="il-k" />
        {[48, 60, 72].map((x) => <circle key={x} cx={x} cy="43" r="3.5" className="il-a" />)}
        <rect x="52" y="72" width="92" height="10" rx="5" className="il-a" />
        <rect x="52" y="92" width="120" height="6" rx="3" className="il-c" />
        <rect x="52" y="104" width="86" height="6" rx="3" className="il-c" />
        <rect x="52" y="122" width="96" height="16" rx="6" className="il-p" />
        <rect x="52" y="146" width="62" height="16" rx="8" className="il-a ruch-puls" />
        <path d="M122 154C150 156 168 140 188 126" className="il-ak ruch-przebieg" />
        <g className="ruch-unoszenie">
          <rect x="188" y="84" width="82" height="54" rx="9" className="il-p" />
          <path d="M190 90l39 28 39-28" className="il-k" />
          <circle cx="268" cy="86" r="12" className="il-a" />
          <path d="M262 86l4 4 7-8" className="il-m" />
        </g>
      </>
    ),
  },
  // Ten sam uklad na telefonie i na komputerze.
  telefon: {
    rozmiar: '0 0 320 250',
    tresc: (
      <>
        <circle cx="176" cy="132" r="104" className="il-b" />
        <rect x="144" y="86" width="150" height="100" rx="9" className="il-p" />
        <path d="M130 190h178l-8 12H138z" className="il-p" />
        <rect x="158" y="102" width="62" height="9" rx="4.5" className="il-a" />
        <rect x="158" y="120" width="86" height="6" rx="3" className="il-c" />
        <rect x="158" y="132" width="66" height="6" rx="3" className="il-c" />
        <rect x="236" y="104" width="44" height="40" rx="6" className="il-c" />
        <rect x="158" y="150" width="46" height="16" rx="8" className="il-a" />
        <g className="ruch-unoszenie">
          <rect x="50" y="52" width="86" height="168" rx="16" className="il-p" />
          <path d="M82 63h22" className="il-k" />
          <rect x="62" y="80" width="62" height="44" rx="7" className="il-c" />
          <path d="M66 118l16-16 12 10 10-8 16 14" className="il-k" />
          <rect x="62" y="134" width="46" height="8" rx="4" className="il-a" />
          <rect x="62" y="150" width="62" height="6" rx="3" className="il-c" />
          <rect x="62" y="162" width="50" height="6" rx="3" className="il-c" />
          <rect x="62" y="184" width="62" height="20" rx="10" className="il-a" />
        </g>
        <path d="M150 66a20 20 0 0 1 20 20" className="il-ak ruch-puls" />
        <path d="M150 46a40 40 0 0 1 40 40" className="il-k ruch-puls" style={{ animationDelay: '0.5s' }} />
      </>
    ),
  },
  // Wskaznik szybkosci wychyla sie w prawo, a z lewej uciekaja kreski.
  szybkosc: {
    rozmiar: '0 0 320 190',
    tresc: (
      <>
        <circle cx="160" cy="106" r="92" className="il-b" />
        <path d="M64 148A96 96 0 0 1 256 148" className="il-k" strokeWidth="16" style={{ opacity: 0.3 }} />
        <path d="M64 148A96 96 0 0 1 228 80" className="il-ak" strokeWidth="16" />
        <g className="ruch-wahadlo" style={{ transformOrigin: '160px 148px' }}>
          <path d="M160 148V80" className="il-k" strokeWidth="4" />
        </g>
        <circle cx="160" cy="148" r="11" className="il-a" />
        <circle cx="160" cy="148" r="4" fill="#ffffff" />
        <path d="M18 92h42M30 110h36M22 128h30" className="il-k ruch-przebieg" />
        <rect x="104" y="164" width="112" height="10" rx="5" className="il-c" />
      </>
    ),
  },
  // Wyszukiwarka, wyniki i rosnacy wykres.
  seo: {
    rozmiar: '0 0 320 250',
    tresc: (
      <>
        <circle cx="190" cy="124" r="90" className="il-b" />
        <rect x="34" y="28" width="212" height="36" rx="18" className="il-p" />
        <circle cx="58" cy="45" r="7" className="il-k" />
        <path d="M63 50l6 6" className="il-k" />
        <rect x="80" y="41" width="100" height="8" rx="4" className="il-c" />
        {[0, 1, 2].map((numer) => (
          <g key={numer}>
            <rect x="34" y={80 + numer * 50} width="190" height="40" rx="9" className="il-p" />
            <circle cx="54" cy={100 + numer * 50} r="9" className={numer === 0 ? 'il-a' : 'il-c'} />
            <rect x="72" y={92 + numer * 50} width="100" height="7" rx="3.5" className={numer === 0 ? 'il-a' : 'il-c'} />
            <rect x="72" y={106 + numer * 50} width="130" height="5" rx="2.5" className="il-c" />
          </g>
        ))}
        <path d="M49 100l3.5 3.5 6.5-7.5" className="il-m" />
        <path d="M236 234h70" className="il-k" />
        {[[244, 40, 0.45], [266, 70, 0.7], [288, 104, 1]].map(([x, wysokosc, krycie], numer) => (
          <rect key={x} x={x} y={234 - wysokosc} width="14" height={wysokosc} rx="4" className="il-a ruch-rosniecie" style={{ opacity: krycie, animationDelay: `${numer * 0.25}s` }} />
        ))}
        <path d="M242 118l22-18 14 10 24-26" className="il-ak" />
      </>
    ),
  },
  // Opinia z gwiazdkami i twarze ludzi za firma.
  zaufanie: {
    rozmiar: '0 0 320 210',
    tresc: (
      <>
        <circle cx="160" cy="106" r="92" className="il-b" />
        <path d="M96 110l-6 22 28-22z" className="il-p" />
        <rect x="52" y="26" width="216" height="84" rx="16" className="il-p" />
        <Gwiazdki liczba={5} x={76} y={50} odstep={22} />
        <rect x="68" y="70" width="150" height="7" rx="3.5" className="il-c" />
        <rect x="68" y="84" width="110" height="7" rx="3.5" className="il-c" />
        {[112, 160, 208].map((x, numer) => (
          <g key={x} className={numer === 1 ? 'ruch-unoszenie' : undefined}>
            <circle cx={x} cy="168" r="26" className="il-p" />
            <circle cx={x} cy="161" r="8" className="il-c" />
            <path d={`M${x - 14} 184a14 12 0 0 1 28 0`} className="il-c" />
          </g>
        ))}
      </>
    ),
  },
  // Okno edytora tresci z przelacznikiem i kursorem.
  panel: {
    rozmiar: '0 0 320 220',
    tresc: (
      <>
        <circle cx="170" cy="112" r="92" className="il-b" />
        <rect x="34" y="28" width="252" height="164" rx="12" className="il-p" />
        <path d="M104 28v164" className="il-k" style={{ opacity: 0.4 }} />
        <rect x="46" y="48" width="44" height="8" rx="4" className="il-a" />
        <rect x="46" y="68" width="38" height="6" rx="3" className="il-c" />
        <rect x="46" y="84" width="44" height="6" rx="3" className="il-c" />
        <rect x="46" y="100" width="30" height="6" rx="3" className="il-c" />
        <rect x="118" y="48" width="96" height="10" rx="5" className="il-a" />
        <rect x="118" y="70" width="150" height="6" rx="3" className="il-c" />
        <rect x="118" y="82" width="130" height="6" rx="3" className="il-c" />
        <rect x="118" y="94" width="140" height="6" rx="3" className="il-c" />
        <rect x="118" y="120" width="40" height="20" rx="10" className="il-p" />
        <circle cx="128" cy="130" r="7" className="il-a ruch-przelacznik" />
        <rect x="166" y="126" width="60" height="8" rx="4" className="il-c" />
        <rect x="218" y="158" width="56" height="20" rx="10" className="il-a" />
        <g className="ruch-kursor">
          <path d="M190 104v16l4-4 4 9 3-1-4-9h6z" className="il-p" />
        </g>
      </>
    ),
  },
  // Zegar i metka z cena: wycena do 48 godzin.
  wycena: {
    rozmiar: '0 0 320 200',
    tresc: (
      <>
        <circle cx="150" cy="100" r="88" className="il-b" />
        <circle cx="110" cy="100" r="58" className="il-p" />
        {Array.from({ length: 12 }, (_, numer) => {
          const kat = (numer * Math.PI) / 6;
          // Zaokraglone, bo surowe wartosci sin/cos roznia sie ostatnimi cyframi miedzy serwerem a przegladarka
          const punkt = (promien: number) => `${(110 + Math.sin(kat) * promien).toFixed(2)} ${(100 - Math.cos(kat) * promien).toFixed(2)}`;
          return <path key={numer} d={`M${punkt(48)}L${punkt(53)}`} className="il-k" />;
        })}
        <g className="ruch-obrot" style={{ transformOrigin: '110px 100px' }}>
          <path d="M110 100V60" className="il-k" strokeWidth="3" />
        </g>
        <path d="M110 100l20 12" className="il-ak" />
        <circle cx="110" cy="100" r="5" className="il-a" />
        <text x="110" y="136" textAnchor="middle" fontSize="13" fontWeight="700" className="il-a">48 h</text>
        <g className="ruch-unoszenie">
          <rect x="196" y="52" width="86" height="104" rx="12" className="il-p" />
          <circle cx="239" cy="70" r="6" className="il-c" />
          <rect x="212" y="94" width="54" height="9" rx="4.5" className="il-a" />
          <rect x="212" y="114" width="40" height="6" rx="3" className="il-c" />
          <rect x="212" y="128" width="48" height="6" rx="3" className="il-c" />
        </g>
      </>
    ),
  },
  // Szkic strony, ktory sam sie buduje: wizualizacja przed zakupem.
  szkic: {
    rozmiar: '0 0 320 200',
    tresc: (
      <>
        <circle cx="160" cy="100" r="90" className="il-b" />
        <rect x="36" y="22" width="248" height="156" rx="12" className="il-p" />
        <path d="M36 44H284" className="il-k" />
        {[50, 61, 72].map((x) => <circle key={x} cx={x} cy="33" r="3" className="il-a" />)}
        <rect x="50" y="52" width="220" height="10" rx="5" className="il-c ruch-pojawianie" />
        <rect x="50" y="70" width="220" height="44" rx="8" className="il-c ruch-pojawianie" style={{ animationDelay: '0.5s' }} />
        <rect x="64" y="80" width="100" height="9" rx="4.5" className="il-a ruch-pojawianie" style={{ animationDelay: '0.9s' }} />
        <rect x="64" y="96" width="44" height="12" rx="6" className="il-a ruch-pojawianie" style={{ animationDelay: '1.2s' }} />
        {[50, 126, 202].map((x, numer) => (
          <rect key={x} x={x} y="124" width="68" height="40" rx="8" className="il-p ruch-pojawianie" style={{ animationDelay: `${1.5 + numer * 0.3}s` }} />
        ))}
      </>
    ),
  },
  // Start strony: rakieta z plomieniem.
  start: {
    rozmiar: '0 0 320 210',
    tresc: (
      <>
        <circle cx="160" cy="108" r="90" className="il-b" />
        {[[60, 52], [262, 72], [240, 164], [78, 152]].map(([x, y], numer) => (
          <path key={x} d={`M${x - 5} ${y}h10M${x} ${y - 5}v10`} className="il-k ruch-puls" style={{ animationDelay: `${numer * 0.4}s` }} />
        ))}
        <g className="ruch-unoszenie">
          <path d="M142 112l-24 30 26-6z" className="il-a" />
          <path d="M178 112l24 30-26-6z" className="il-a" />
          <path d="M160 28c28 28 32 80 18 114h-36c-14-34-10-86 18-114z" className="il-p" />
          <circle cx="160" cy="84" r="12" className="il-c" />
          <circle cx="160" cy="84" r="12" className="il-k" />
          <path d="M150 148c4 14 6 22 10 30 4-8 6-16 10-30z" className="il-a ruch-puls" />
        </g>
      </>
    ),
  },
  // Rozmowa: dwie banki i kropki "pisze...".
  rozmowa: {
    rozmiar: '0 0 320 190',
    tresc: (
      <>
        <circle cx="170" cy="96" r="84" className="il-b" />
        <g className="ruch-unoszenie">
          <rect x="34" y="30" width="170" height="52" rx="16" className="il-p" />
          <rect x="52" y="46" width="104" height="7" rx="3.5" className="il-c" />
          <rect x="52" y="60" width="72" height="7" rx="3.5" className="il-c" />
        </g>
        <rect x="116" y="96" width="170" height="52" rx="16" className="il-a" />
        <rect x="134" y="112" width="110" height="7" rx="3.5" className="il-f" style={{ opacity: 0.9 }} />
        <rect x="134" y="126" width="64" height="7" rx="3.5" className="il-f" style={{ opacity: 0.6 }} />
        <rect x="34" y="150" width="70" height="28" rx="14" className="il-p" />
        {[56, 69, 82].map((x, numer) => (
          <circle key={x} cx={x} cy="164" r="4" className="il-a ruch-puls" style={{ animationDelay: `${numer * 0.25}s` }} />
        ))}
      </>
    ),
  },
  // Faktura: kartka z pozycjami, suma i pieczatka.
  faktura: {
    rozmiar: '0 0 320 200',
    tresc: (
      <>
        <circle cx="160" cy="100" r="88" className="il-b" />
        <g className="ruch-unoszenie">
          <rect x="94" y="22" width="132" height="156" rx="10" className="il-p" />
          <rect x="110" y="38" width="46" height="9" rx="4.5" className="il-a" />
          <rect x="110" y="56" width="72" height="5" rx="2.5" className="il-c" />
          {[78, 94, 110].map((y) => (
            <g key={y}>
              <rect x="110" y={y} width="62" height="6" rx="3" className="il-c" />
              <rect x="186" y={y} width="24" height="6" rx="3" className="il-c" />
            </g>
          ))}
          <path d="M110 130H210" className="il-k" />
          <rect x="110" y="142" width="38" height="8" rx="4" className="il-a" />
          <rect x="172" y="140" width="38" height="12" rx="6" className="il-a" />
        </g>
        <g className="ruch-puls">
          <circle cx="236" cy="150" r="26" className="il-a" />
          <path d="M224 150l8 8 14-16" className="il-m" fill="none" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </>
    ),
  },
  // Platnosc po realizacji: duzy znacznik "zrobione".
  platnosc: {
    rozmiar: '0 0 320 190',
    tresc: (
      <>
        <circle cx="160" cy="96" r="52" className="il-a" />
        <circle cx="160" cy="96" r="52" className="il-k ruch-puls" strokeWidth="3" style={{ fill: 'none' }} />
        <circle cx="160" cy="96" r="76" className="il-k ruch-puls" strokeWidth="2" style={{ fill: 'none', animationDelay: '0.8s' }} />
        <path d="M136 98l17 17 32-36" className="il-m" fill="none" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        {[[52, 40], [270, 54], [264, 148], [58, 142]].map(([x, y], numer) => (
          <path key={x} d={`M${x - 5} ${y}h10M${x} ${y - 5}v10`} className="il-k ruch-puls" style={{ animationDelay: `${numer * 0.4}s` }} />
        ))}
      </>
    ),
  },
  // Miniatury pakietow: jedna strona, kilka podstron, portal z integracjami.
  pakietJedna: {
    rozmiar: '0 0 280 120',
    tresc: (
      <g className="ruch-unoszenie">
        <rect x="100" y="10" width="80" height="100" rx="10" className="il-p" />
        <rect x="112" y="24" width="40" height="8" rx="4" className="il-a" />
        <rect x="112" y="40" width="56" height="20" rx="5" className="il-c" />
        <rect x="112" y="68" width="56" height="5" rx="2.5" className="il-c" />
        <rect x="112" y="78" width="44" height="5" rx="2.5" className="il-c" />
        <rect x="112" y="90" width="26" height="10" rx="5" className="il-a" />
      </g>
    ),
  },
  pakietFirma: {
    rozmiar: '0 0 280 120',
    tresc: (
      <g className="ruch-unoszenie">
        <rect x="52" y="22" width="76" height="88" rx="10" className="il-p" transform="rotate(-9 90 66)" />
        <rect x="152" y="22" width="76" height="88" rx="10" className="il-p" transform="rotate(9 190 66)" />
        <rect x="100" y="8" width="80" height="104" rx="10" className="il-p" />
        <rect x="112" y="20" width="56" height="7" rx="3.5" className="il-c" />
        <rect x="112" y="34" width="40" height="8" rx="4" className="il-a" />
        <rect x="112" y="50" width="56" height="22" rx="5" className="il-c" />
        <rect x="112" y="80" width="56" height="5" rx="2.5" className="il-c" />
        <rect x="112" y="91" width="34" height="9" rx="4.5" className="il-a" />
      </g>
    ),
  },
  pakietPortal: {
    rozmiar: '0 0 280 120',
    tresc: (
      <>
        <g className="ruch-unoszenie">
          <rect x="40" y="10" width="170" height="100" rx="10" className="il-p" />
          <path d="M82 10v100" className="il-k" style={{ opacity: 0.4 }} />
          <rect x="50" y="22" width="22" height="6" rx="3" className="il-a" />
          <rect x="50" y="36" width="20" height="5" rx="2.5" className="il-c" />
          <rect x="50" y="46" width="22" height="5" rx="2.5" className="il-c" />
          {[[96, 28], [120, 46], [144, 20], [168, 38]].map(([x, wysokosc], numer) => (
            <rect key={x} x={x} y={96 - wysokosc * 1.6} width="16" height={wysokosc * 1.6} rx="4" className="il-a" style={{ opacity: 0.45 + numer * 0.18 }} />
          ))}
        </g>
        <path d="M212 42h20M212 76h20M232 42v34" className="il-ak ruch-przebieg" />
        <circle cx="244" cy="38" r="9" className="il-a" />
        <circle cx="244" cy="80" r="9" className="il-p" />
      </>
    ),
  },
};

export function IlustracjaStron({ nazwa, motyw = 'jasny', className = '' }: { nazwa: NazwaIlustracji; motyw?: MotywIlustracji; className?: string }) {
  const { rozmiar, tresc } = ILUSTRACJE[nazwa];

  return (
    <svg aria-hidden="true" viewBox={rozmiar} className={`il-${motyw} ${className}`}>
      {tresc}
    </svg>
  );
}

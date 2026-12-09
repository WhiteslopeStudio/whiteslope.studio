// Ilustracje etapow wspolpracy ("Jak wyglada wspolpraca"), rysowane w kodzie, jedna na etap, akceptowane po kolei.
// Wspolna paleta: niebieski marki (#0070ff), jasne odcienie niebieskiego i szarosc linii. Pole rysunku 400 x 240 (proporcje 5:3), bez tekstu w grafice.
// Ruch tylko w pojedynczych elementach (klasy "ruch-*" z marka.css, wylaczane przez prefers-reduced-motion).
import type { ReactNode } from 'react';

const NIEBIESKI = '#0070ff';
const JASNY = '#e6f1ff';
const SREDNI = '#bcd9ff';
const LINIA = '#d4e4fb';
const SZARY = '#dfe3ea';

// Etap 1: "Opisujesz projekt" - krotki formularz: wpisane pole, wybrany zakres (chipy) i pole opisu, a obok kursor przed wyslaniem.
function Etap1() {
  return (
    <>
      <circle cx="338" cy="44" r="70" fill={JASNY} />
      <circle cx="52" cy="206" r="54" fill={JASNY} />
      <g style={{ filter: 'drop-shadow(0 8px 14px rgba(0,112,255,0.14))' }}>
        <rect x="56" y="24" width="288" height="192" rx="10" fill="#fff" stroke={LINIA} />
      </g>
      <path d="M56 50H344" stroke={LINIA} />
      {[72, 84, 96].map((x) => <circle key={x} cx={x} cy="37" r="3.5" fill={SREDNI} />)}

      <rect x="76" y="64" width="54" height="6" rx="3" fill={SZARY} />
      <rect x="76" y="76" width="248" height="24" rx="6" fill="#fff" stroke={SREDNI} />
      <rect x="86" y="85" width="112" height="6" rx="3" fill={NIEBIESKI} />
      <rect x="204" y="82" width="2.5" height="12" rx="1.25" fill={NIEBIESKI} className="ruch-puls" />

      <rect x="76" y="112" width="40" height="6" rx="3" fill={SZARY} />
      <rect x="76" y="124" width="70" height="20" rx="10" fill={NIEBIESKI} />
      <path d="M88 134l4 4 7-8" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="152" y="124" width="64" height="20" rx="10" fill="#fff" stroke={SREDNI} />
      <rect x="222" y="124" width="78" height="20" rx="10" fill="#fff" stroke={SREDNI} />

      <rect x="76" y="156" width="64" height="6" rx="3" fill={SZARY} />
      <rect x="76" y="168" width="170" height="6" rx="3" fill={SREDNI} />
      <rect x="76" y="180" width="124" height="6" rx="3" fill={SREDNI} />

      <rect x="262" y="172" width="62" height="24" rx="12" fill={NIEBIESKI} />
      <rect x="276" y="181" width="26" height="6" rx="3" fill="#fff" />
      <path d="M308 184h8m-3-3l3 3-3 3" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />

      <g className="ruch-unoszenie">
        <path d="M296 196l0 22 6-5.5 4.5 9 4-2-4.5-9 8-.5z" fill={NIEBIESKI} stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
      </g>
      <g className="ruch-unoszenie">
        <circle cx="352" cy="46" r="18" fill={NIEBIESKI} />
        <path d="M344 46.5l5.5 5.5 10-11" fill="none" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </>
  );
}

// Etap 2: "Wycena do 48 godzin" - arkusz wyceny (pozycje z kwotami i podsumowanie) oraz zegar z lukiem czasu, ktory sie "ladue", i znaczek gotowej wyceny.
function Etap2() {
  return (
    <>
      <circle cx="64" cy="48" r="64" fill={JASNY} />
      <circle cx="352" cy="214" r="62" fill={JASNY} />
      <g style={{ filter: 'drop-shadow(0 8px 14px rgba(0,112,255,0.14))' }}>
        <rect x="50" y="22" width="206" height="196" rx="10" fill="#fff" stroke={LINIA} />
      </g>
      <rect x="68" y="40" width="70" height="8" rx="4" fill={NIEBIESKI} />
      <rect x="68" y="56" width="104" height="5" rx="2.5" fill={SZARY} />
      {[84, 112, 140].map((y, numer) => (
        <g key={y}>
          <rect x="68" y={y} width="14" height="14" rx="4" fill={numer === 2 ? '#fff' : JASNY} stroke={SREDNI} />
          {numer < 2 && <path d={`M71 ${y + 7}l3 3 5-6`} fill="none" stroke={NIEBIESKI} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />}
          <rect x="90" y={y + 4} width={numer === 1 ? 74 : 92} height="6" rx="3" fill={SREDNI} />
          <rect x="204" y={y + 4} width="36" height="6" rx="3" fill={SZARY} />
        </g>
      ))}
      <path d="M68 168H238" stroke={LINIA} />
      <rect x="68" y="180" width="40" height="7" rx="3.5" fill={SZARY} />
      <rect x="170" y="176" width="70" height="16" rx="8" fill={NIEBIESKI} />
      <rect x="182" y="182" width="46" height="4" rx="2" fill="#fff" />
      <rect x="68" y="198" width="86" height="5" rx="2.5" fill={SREDNI} />

      <g className="ruch-unoszenie">
        <circle cx="300" cy="112" r="56" fill="#fff" stroke={LINIA} style={{ filter: 'drop-shadow(0 8px 14px rgba(0,112,255,0.18))' }} />
        <circle cx="300" cy="112" r="44" fill="none" stroke={JASNY} strokeWidth="8" />
        <circle cx="300" cy="112" r="44" fill="none" stroke={NIEBIESKI} strokeWidth="8" strokeLinecap="round" strokeDasharray="207 70" transform="rotate(-90 300 112)" />
        {[0, 90, 180, 270].map((kat) => (
          <path key={kat} d="M300 74v6" stroke={SREDNI} strokeWidth="2" strokeLinecap="round" transform={`rotate(${kat} 300 112)`} />
        ))}
        <path d="M300 112V92" stroke={NIEBIESKI} strokeWidth="3.5" strokeLinecap="round" />
        <path d="M300 112l14 9" stroke={NIEBIESKI} strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="300" cy="112" r="4.5" fill={NIEBIESKI} />
      </g>
      <g className="ruch-puls">
        <circle cx="346" cy="162" r="15" fill={NIEBIESKI} />
        <path d="M339 162.5l5 5 9-10" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </>
  );
}

// Etap 3: "Wizualizacja przy ofercie specjalnej" - gotowy podglad strony w oknie przegladarki (naglowek, zdjecie, kafelki), gwiazdka "gratis" na rogu i oko oznaczajace "zobaczysz przed zakupem".
function Etap3() {
  return (
    <>
      <circle cx="340" cy="40" r="66" fill={JASNY} />
      <circle cx="46" cy="212" r="58" fill={JASNY} />
      <g style={{ filter: 'drop-shadow(0 8px 14px rgba(0,112,255,0.14))' }}>
        <rect x="48" y="24" width="274" height="190" rx="10" fill="#fff" stroke={LINIA} />
      </g>
      <path d="M48 50H322" stroke={LINIA} />
      {[64, 76, 88].map((x) => <circle key={x} cx={x} cy="37" r="3.5" fill={SREDNI} />)}
      <rect x="110" y="31" width="120" height="12" rx="6" fill={JASNY} />

      <rect x="64" y="64" width="62" height="8" rx="4" fill={SZARY} />
      <rect x="64" y="82" width="104" height="10" rx="5" fill={NIEBIESKI} />
      <rect x="64" y="98" width="84" height="10" rx="5" fill={NIEBIESKI} />
      <rect x="64" y="118" width="100" height="5" rx="2.5" fill={SREDNI} />
      <rect x="64" y="128" width="76" height="5" rx="2.5" fill={SREDNI} />
      <rect x="64" y="142" width="54" height="18" rx="9" fill={NIEBIESKI} />
      <rect x="74" y="149" width="34" height="4" rx="2" fill="#fff" />

      <rect x="184" y="64" width="122" height="96" rx="8" fill={JASNY} />
      <circle cx="270" cy="92" r="11" fill="#fff" />
      <path d="M184 160V138l36-30 28 22 18-14 40 32v12z" fill={SREDNI} />
      <path d="M184 160V150l34-26 26 20 22-16 40 28v4z" fill={NIEBIESKI} opacity="0.85" />

      {[64, 140, 216].map((x) => (
        <g key={x}>
          <rect x={x} y="174" width="78" height="28" rx="6" fill="#fff" stroke={LINIA} />
          <rect x={x + 8} y="182" width="22" height="5" rx="2.5" fill={NIEBIESKI} />
          <rect x={x + 8} y="191" width="50" height="4" rx="2" fill={SZARY} />
        </g>
      ))}

      <g className="ruch-unoszenie">
        <circle cx="338" cy="196" r="26" fill={NIEBIESKI} />
        <path d="M319 196c7-11 31-11 38 0-7 11-31 11-38 0z" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinejoin="round" />
        <circle cx="338" cy="196" r="5.5" fill="#fff" />
      </g>
      <g className="ruch-puls">
        <path d="M344 28l5.6 11.4 12.6 1.8-9.1 8.9 2.1 12.5L344 56.5l-11.2 6.1 2.1-12.5-9.1-8.9 12.6-1.8z" fill="#fff" stroke={NIEBIESKI} strokeWidth="2.4" strokeLinejoin="round" />
      </g>
    </>
  );
}

// Etap 4: "Tresci, materialy i projekt" - uklad strony jako drzewo (start prowadzi do "o nas", oferty i kontaktu), a pod nim trzy rodzaje materialow: zdjecie, film i grafika.
function Etap4() {
  const podstrony = [28, 152, 276];
  return (
    <>
      <circle cx="350" cy="36" r="62" fill={JASNY} />
      <circle cx="44" cy="206" r="56" fill={JASNY} />
      <path d="M200 66V90M76 90H324M76 90V108M200 90V108M324 90V108" fill="none" stroke={SREDNI} strokeWidth="2" strokeLinejoin="round" className="ruch-przebieg" />

      <g style={{ filter: 'drop-shadow(0 6px 12px rgba(0,112,255,0.16))' }}>
        <rect x="150" y="16" width="100" height="50" rx="8" fill="#fff" stroke={LINIA} />
      </g>
      <rect x="150" y="16" width="100" height="14" rx="8" fill={NIEBIESKI} />
      <rect x="160" y="39" width="52" height="6" rx="3" fill={NIEBIESKI} />
      <rect x="160" y="50" width="76" height="5" rx="2.5" fill={SREDNI} />

      {podstrony.map((x) => (
        <g key={x}>
          <g style={{ filter: 'drop-shadow(0 5px 10px rgba(0,112,255,0.12))' }}>
            <rect x={x} y="108" width="96" height="62" rx="8" fill="#fff" stroke={LINIA} />
          </g>
          <rect x={x} y="108" width="96" height="12" rx="8" fill={JASNY} />
        </g>
      ))}
      <circle cx="50" cy="138" r="9" fill={SREDNI} />
      <rect x="64" y="134" width="46" height="5" rx="2.5" fill={SZARY} />
      <rect x="40" y="152" width="68" height="5" rx="2.5" fill={SREDNI} />
      <rect x="164" y="128" width="32" height="32" rx="5" fill={JASNY} stroke={SREDNI} />
      <rect x="202" y="128" width="32" height="32" rx="5" fill={JASNY} stroke={SREDNI} />
      <rect x="170" y="144" width="20" height="4" rx="2" fill={NIEBIESKI} />
      <rect x="208" y="144" width="20" height="4" rx="2" fill={NIEBIESKI} />
      <rect x="288" y="130" width="64" height="5" rx="2.5" fill={SZARY} />
      <rect x="288" y="141" width="48" height="5" rx="2.5" fill={SREDNI} />
      <rect x="288" y="152" width="40" height="12" rx="6" fill={NIEBIESKI} />

      <g>
        <rect x="64" y="190" width="82" height="36" rx="8" fill="#fff" stroke={LINIA} />
        <rect x="72" y="198" width="26" height="20" rx="4" fill={JASNY} />
        <path d="M72 218v-6l8-7 6 4 5-4 7 6v7z" fill={NIEBIESKI} />
        <circle cx="92" cy="203" r="2.6" fill="#fff" />
        <rect x="104" y="202" width="34" height="5" rx="2.5" fill={SREDNI} />
        <rect x="104" y="212" width="22" height="4" rx="2" fill={SZARY} />
      </g>
      <g>
        <rect x="159" y="190" width="82" height="36" rx="8" fill="#fff" stroke={LINIA} />
        <rect x="167" y="198" width="26" height="20" rx="4" fill={NIEBIESKI} />
        <path d="M176 203l9 5-9 5z" fill="#fff" />
        <rect x="199" y="202" width="34" height="5" rx="2.5" fill={SREDNI} />
        <rect x="199" y="212" width="22" height="4" rx="2" fill={SZARY} />
      </g>
      <g>
        <rect x="254" y="190" width="82" height="36" rx="8" fill="#fff" stroke={LINIA} />
        <rect x="262" y="198" width="26" height="20" rx="4" fill={JASNY} />
        <circle cx="271" cy="208" r="5" fill={SREDNI} />
        <rect x="275" y="207" width="9" height="9" rx="2" fill={NIEBIESKI} />
        <rect x="294" y="202" width="34" height="5" rx="2.5" fill={SREDNI} />
        <rect x="294" y="212" width="22" height="4" rx="2" fill={SZARY} />
      </g>
      <g className="ruch-puls">
        <circle cx="340" cy="190" r="12" fill={NIEBIESKI} />
        <path d="M334.5 190l4 4 7-8" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </>
  );
}

// Etap 5: "SEO i wdrozenie" - wyniki wyszukiwania z naszą strona na pierwszym miejscu, szybkosc (zegar-miernik) i domena (globus) jako znak uruchomienia strony.
function Etap5() {
  return (
    <>
      <circle cx="56" cy="40" r="62" fill={JASNY} />
      <circle cx="352" cy="214" r="64" fill={JASNY} />
      <g style={{ filter: 'drop-shadow(0 8px 14px rgba(0,112,255,0.14))' }}>
        <rect x="40" y="22" width="222" height="196" rx="10" fill="#fff" stroke={LINIA} />
      </g>
      <rect x="54" y="36" width="194" height="24" rx="12" fill="#fff" stroke={SREDNI} />
      <circle cx="70" cy="48" r="5.5" fill="none" stroke={NIEBIESKI} strokeWidth="2" />
      <path d="M74 52l5 5" stroke={NIEBIESKI} strokeWidth="2" strokeLinecap="round" />
      <rect x="88" y="45" width="84" height="6" rx="3" fill={SREDNI} />
      <rect x="54" y="72" width="194" height="52" rx="8" fill={JASNY} stroke={NIEBIESKI} strokeWidth="1.6" />
      <rect x="64" y="82" width="28" height="5" rx="2.5" fill={SREDNI} />
      <rect x="64" y="93" width="118" height="8" rx="4" fill={NIEBIESKI} />
      <rect x="64" y="107" width="150" height="4" rx="2" fill={SREDNI} />
      <rect x="64" y="115" width="104" height="4" rx="2" fill={SREDNI} />
      <g className="ruch-puls">
        <circle cx="236" cy="80" r="11" fill={NIEBIESKI} />
        <path d="M230 82l6-8 6 8" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {[136, 176].map((y) => (
        <g key={y}>
          <rect x="54" y={y} width="28" height="5" rx="2.5" fill={SZARY} />
          <rect x="54" y={y + 11} width="118" height="7" rx="3.5" fill={SREDNI} />
          <rect x="54" y={y + 24} width="150" height="4" rx="2" fill={SZARY} />
          <rect x="54" y={y + 32} width="96" height="4" rx="2" fill={SZARY} />
        </g>
      ))}

      <g className="ruch-unoszenie">
        <circle cx="318" cy="148" r="52" fill="#fff" stroke={LINIA} style={{ filter: 'drop-shadow(0 8px 14px rgba(0,112,255,0.18))' }} />
        <path d="M280 164a40 40 0 0 1 76 0" fill="none" stroke={JASNY} strokeWidth="9" strokeLinecap="round" />
        <path d="M280 164a40 40 0 0 1 62-33" fill="none" stroke={NIEBIESKI} strokeWidth="9" strokeLinecap="round" />
        <path d="M318 164l22-30" stroke={NIEBIESKI} strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="318" cy="164" r="5.5" fill={NIEBIESKI} />
        <rect x="298" y="176" width="40" height="5" rx="2.5" fill={SREDNI} />
      </g>
      <g className="ruch-puls">
        <circle cx="338" cy="48" r="24" fill={NIEBIESKI} />
        <circle cx="338" cy="48" r="14" fill="none" stroke="#fff" strokeWidth="2" />
        <ellipse cx="338" cy="48" rx="6" ry="14" fill="none" stroke="#fff" strokeWidth="2" />
        <path d="M324 48h28" stroke="#fff" strokeWidth="2" />
      </g>
    </>
  );
}

// Etap 6: "Start i wsparcie" - strona na zywo (okno z kontrolka "online" i flaga startu) oraz kalendarz wsparcia po wdrozeniu z zaznaczonym zakresem i dymkiem rozmowy.
// Pole etapu 6 jest niebieskie (karta zamykajaca), wiec elementy sa biale, a akcenty niebieskie.
function Etap6() {
  return (
    <>
      <circle cx="46" cy="40" r="58" fill="#fff" opacity="0.12" />
      <circle cx="356" cy="214" r="64" fill="#fff" opacity="0.12" />
      <g style={{ filter: 'drop-shadow(0 8px 14px rgba(0,40,120,0.28))' }}>
        <rect x="36" y="40" width="196" height="160" rx="10" fill="#fff" />
      </g>
      <path d="M36 66H232" stroke={LINIA} />
      {[50, 62, 74].map((x) => <circle key={x} cx={x} cy="53" r="3.5" fill={SREDNI} />)}
      <rect x="146" y="46" width="76" height="14" rx="7" fill={JASNY} />
      <circle cx="157" cy="53" r="3.5" fill={NIEBIESKI} className="ruch-puls" />
      <rect x="166" y="51" width="46" height="4" rx="2" fill={NIEBIESKI} />
      <rect x="52" y="80" width="56" height="7" rx="3.5" fill={SZARY} />
      <rect x="52" y="94" width="92" height="10" rx="5" fill={NIEBIESKI} />
      <rect x="52" y="110" width="74" height="10" rx="5" fill={NIEBIESKI} />
      <rect x="52" y="130" width="96" height="5" rx="2.5" fill={SREDNI} />
      <rect x="52" y="140" width="70" height="5" rx="2.5" fill={SREDNI} />
      <rect x="52" y="156" width="50" height="18" rx="9" fill={NIEBIESKI} />
      <rect x="62" y="163" width="30" height="4" rx="2" fill="#fff" />
      <rect x="150" y="80" width="68" height="94" rx="8" fill={JASNY} />
      <path d="M150 174v-18l22-20 18 14 14-12 14 14v22z" fill={SREDNI} />
      <path d="M170 28V10l30 8-30 8" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="170" cy="30" r="4" fill="#fff" />

      <g className="ruch-unoszenie">
        <g style={{ filter: 'drop-shadow(0 8px 14px rgba(0,40,120,0.28))' }}>
          <rect x="250" y="76" width="118" height="124" rx="10" fill="#fff" />
        </g>
        <rect x="250" y="76" width="118" height="22" rx="10" fill={JASNY} />
        <rect x="262" y="84" width="40" height="6" rx="3" fill={NIEBIESKI} />
        <rect x="262" y="112" width="94" height="16" rx="8" fill={SREDNI} />
        {[0, 1, 2, 3].map((kolumna) => [0, 1, 2].map((wiersz) => (
          <rect key={`${kolumna}-${wiersz}`} x={262 + kolumna * 24} y={136 + wiersz * 18} width="14" height="10" rx="3" fill={wiersz === 0 ? NIEBIESKI : SZARY} opacity={wiersz === 0 ? 1 : 0.8} />
        )))}
      </g>
      <g className="ruch-puls">
        <path d="M262 22h74a8 8 0 0 1 8 8v22a8 8 0 0 1-8 8h-46l-12 12v-12h-16a8 8 0 0 1-8-8V30a8 8 0 0 1 8-8z" fill="#fff" />
        {[286, 300, 314].map((x) => <circle key={x} cx={x} cy="41" r="3.5" fill={NIEBIESKI} />)}
      </g>
    </>
  );
}

const ETAPY: Record<number, () => ReactNode> = {
  1: Etap1,
  2: Etap2,
  3: Etap3,
  4: Etap4,
  5: Etap5,
  6: Etap6,
};

// Zwraca ilustracje etapu o danym numerze (od 1) albo null, gdy etap jeszcze jej nie ma.
export function IlustracjaEtapu({ numer, className = '' }: { numer: number; className?: string }) {
  const Etap = ETAPY[numer];
  if (!Etap) return null;
  return (
    <svg aria-hidden="true" viewBox="0 0 400 240" className={className}>
      <Etap />
    </svg>
  );
}

export function czy_etap_ma_ilustracje(numer: number): boolean {
  return numer in ETAPY;
}

import type { ReactNode } from 'react';

// Ikony w cienkiej linii (1,5 px), narysowane w kodzie na siatce 48 x 48. Kazda ma "baze" w kolorze tekstu
// i "akcent" w niebieskim marki (jasniejszym na czarnym tle). Zastepuja zdjecia i duze ilustracje w plaskich sekcjach.
const IKONY: Record<string, { baza: ReactNode; akcent: ReactNode }> = {
  zapytania: {
    baza: (<><rect x="6" y="12" width="36" height="26" rx="3" /><path d="M7.5 14.5L24 27l16.5-12.5" /></>),
    akcent: (<circle cx="39" cy="11" r="4.5" />),
  },
  telefon: {
    baza: (<><rect x="4" y="9" width="25" height="19" rx="2" /><path d="M10 36h13M16.5 28v8" /><rect x="32" y="17" width="12" height="24" rx="3" /></>),
    akcent: (<path d="M36 37h4" />),
  },
  szybkosc: {
    baza: (<><circle cx="24" cy="27" r="15" /><path d="M20 6h8M24 6v6M24 14.5v2M10.5 27h2M35.5 27h2" /></>),
    akcent: (<><path d="M24 27l6.5-6.5" /><circle cx="24" cy="27" r="1.6" /></>),
  },
  seo: {
    baza: (<><circle cx="21" cy="21" r="13" /><path d="M31 31l11 11" /></>),
    akcent: (<path d="M15.5 26v-4M21 26v-9M26.5 26v-6" />),
  },
  zaufanie: {
    baza: (<path d="M24 5l15 5.5v11.5c0 10-6.2 17.2-15 21C15.2 39.2 9 32 9 22V10.5z" />),
    akcent: (<path d="M17 23.5l5 5 9.5-10" />),
  },
  panel: {
    baza: (<><rect x="6" y="8" width="36" height="32" rx="3" /><path d="M6 16h36M13 24h22M13 32h22" /></>),
    akcent: (<><circle cx="19" cy="24" r="2.8" /><circle cx="30" cy="32" r="2.8" /></>),
  },
  wizualizacja: {
    baza: (<><rect x="5" y="9" width="38" height="30" rx="3" /><path d="M11 24c4.5-6.5 8.5-9 13-9s8.5 2.5 13 9c-4.5 6.5-8.5 9-13 9s-8.5-2.5-13-9z" /></>),
    akcent: (<circle cx="24" cy="24" r="3.8" />),
  },
  platnosc: {
    baza: (<><rect x="5" y="11" width="38" height="26" rx="3" /><path d="M5 19h38" /></>),
    akcent: (<path d="M12.5 29.5l3.5 3.5 7-8M30 30h8" />),
  },
  marka: {
    baza: (<><circle cx="18" cy="18" r="10" /><circle cx="30" cy="18" r="10" /></>),
    akcent: (<circle cx="24" cy="29" r="10" />),
  },
  ekipa: {
    baza: (<><circle cx="24" cy="16" r="6" /><path d="M12.5 41c0-8.5 5-13.5 11.5-13.5S35.5 32.5 35.5 41" /></>),
    akcent: (<><circle cx="9.5" cy="21" r="4" /><circle cx="38.5" cy="21" r="4" /><path d="M3 38c0-5 2.8-8.2 6.5-8.2M45 38c0-5-2.8-8.2-6.5-8.2" /></>),
  },
  kontakt: {
    baza: (<><path d="M7 8h22a3 3 0 013 3v13a3 3 0 01-3 3H17l-7 6v-6H7a3 3 0 01-3-3V11a3 3 0 013-3z" /><path d="M10 15h16M10 21h9" /></>),
    akcent: (<path d="M21 27v7a3 3 0 003 3h9l5 5v-5h4a3 3 0 003-3V23a3 3 0 00-3-3H32" />),
  },
  pakietJedna: {
    baza: (<><rect x="11" y="5" width="26" height="38" rx="3" /><path d="M17 14h14M17 21h14" /></>),
    akcent: (<rect x="17" y="30" width="14" height="6" rx="3" />),
  },
  pakietFirma: {
    baza: (<><rect x="8" y="12" width="26" height="32" rx="3" /><path d="M14 12V9a3 3 0 013-3h21a3 3 0 013 3v26a3 3 0 01-3 3h-4" /></>),
    akcent: (<path d="M14 22h14M14 29h14M14 36h8" />),
  },
  pakietPortal: {
    baza: (<><rect x="5" y="8" width="38" height="32" rx="3" /><path d="M5 16h38M15 16v24" /></>),
    akcent: (<path d="M22 34v-5M28 34v-9M34 34v-13" />),
  },
  faktura: {
    baza: (<><path d="M12 5h18l8 8v30H12z" /><path d="M30 5v8h8M17 22h16M17 28h16" /></>),
    akcent: (<path d="M17 35h9" />),
  },
};

export type NazwaIkony = keyof typeof IKONY;

export function IkonaLinii({ nazwa, ciemna = false, className = 'h-11 w-11', grubosc = 1.5 }: { nazwa: NazwaIkony; ciemna?: boolean; className?: string; grubosc?: number }) {
  const ikona = IKONY[nazwa];
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={grubosc}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${ciemna ? 'text-marka-biel' : 'text-marka-czern'} ${className}`}
    >
      {ikona.baza}
      <g className={ciemna ? 'stroke-marka-blekit' : 'stroke-marka-niebieski'}>{ikona.akcent}</g>
    </svg>
  );
}

// Ikona na kwadratowej plytce (zamiast czerni na malych elementach): domyslnie ciemny granat marki z bialymi liniami i akcentem w jasnym blekicie; tlo="biale" daje biala plytke z czarna ikona (na ciemnych sekcjach).
export function PlytkaIkony({ nazwa, tlo = 'granat', className = '' }: { nazwa: NazwaIkony; tlo?: 'granat' | 'biale'; className?: string }) {
  const biale = tlo === 'biale';
  return (
    <span className={`inline-flex h-14 w-14 shrink-0 items-center justify-center ${biale ? 'bg-marka-biel' : 'bg-marka-granat'} ${className}`}>
      <IkonaLinii nazwa={nazwa} ciemna={!biale} className="h-8 w-8" grubosc={2.1} />
    </span>
  );
}

import type { ReactNode } from 'react';

// Wspolny styl rysunkow w poradniku (pierwszy krok, drugi krok, widocznosc w AI): biale karty z cieniem, jasne kola w tle, niebieski akcent marki.
// Pole rysunku 400 x 240, bez tekstu w grafice. Rysunki kazdej sekcji leza w osobnych plikach i korzystaja tylko z tych elementow.
export const NIEBIESKI = '#0070ff';
export const JASNY = '#e6f1ff';
export const SREDNI = '#bcd9ff';
export const LINIA = '#d4e4fb';
export const SZARY = '#dfe3ea';
export const CIEN = { filter: 'drop-shadow(0 8px 14px rgba(0,112,255,0.14))' } as const;

// Biala karta z cieniem; wspolna dla wszystkich rysunkow.
export function Karta({ x, y, w, h, r = 10 }: { x: number; y: number; w: number; h: number; r?: number }) {
  return (
    <g style={CIEN}>
      <rect x={x} y={y} width={w} height={h} rx={r} fill="#fff" stroke={LINIA} />
    </g>
  );
}

// Gwiazdka o promieniu r ze srodkiem w (cx, cy), jako lista punktow dla polygon.
export const punkty_gwiazdki = (cx: number, cy: number, r: number) =>
  Array.from({ length: 10 }, (_, numer) => {
    const kat = (Math.PI / 5) * numer - Math.PI / 2;
    const promien = numer % 2 === 0 ? r : r * 0.42;
    return `${(cx + promien * Math.cos(kat)).toFixed(1)},${(cy + promien * Math.sin(kat)).toFixed(1)}`;
  }).join(' ');

// Ramka z lekkim gradientem (konczy sie na bialym albo szarym tle karty) i ukladem svg; dzieci to sam rysunek w polu 400 x 240.
const DOLY_POLA = { biale: 'to-marka-biel', szare: 'to-zinc-100' } as const;
export type TloPola = keyof typeof DOLY_POLA;

export function PoleIlustracji({ children, className = '', tlo = 'biale' }: { children: ReactNode; className?: string; tlo?: TloPola }) {
  return (
    <div className={`relative flex h-56 items-center justify-center overflow-hidden bg-gradient-to-b from-marka-mgielka-jasna/60 ${DOLY_POLA[tlo]} ${className}`}>
      <svg aria-hidden="true" viewBox="0 0 400 240" className="h-full w-full">
        {children}
      </svg>
    </div>
  );
}

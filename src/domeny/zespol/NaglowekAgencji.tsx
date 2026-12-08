'use client';

import { useTresciZespolu } from './tresci';

// Naglowek sekcji o zespole: od razu mowi, kim jestesmy. Ten sam na komputerze i telefonie.
// Podstrona moze podac wlasny tytul i podtytul ("tresci"), zeby nie powtarzac tekstu ze strony glownej.
export function NaglowekAgencji({ className = '', tresci }: { className?: string; tresci?: { tytul: string; podtytul: string } }) {
  const domyslne = useTresciZespolu();
  const { tytul, podtytul } = tresci ?? domyslne;

  return (
    <h2 className={`hero-mobile-h1 text-balance text-[clamp(23px,6.1vw,28px)] leading-[1.25] tracking-tight text-white md:text-[clamp(28px,2.6vw,40px)] ${className}`}>
      {tytul}{' '}
      <span aria-hidden="true" className="mx-[0.2em] inline-block h-[0.22em] w-[0.22em] bg-marka-niebieski align-middle" />{' '}
      {podtytul}
    </h2>
  );
}

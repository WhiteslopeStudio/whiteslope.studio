'use client';

import { useTresciHero } from './tresci';

// Naglowek karty formularza "bezplatna wizualizacja": ten sam na komputerze (karta w rogu hero)
// i na telefonie (formularz pod hero). Rozmiar liczony od szerokosci karty (cqw), zeby tytul
// i zdanie zawsze miescily sie w jednej linii.
export function NaglowekFormularza({ ciemny = false }: { ciemny?: boolean }) {
  const { formularz } = useTresciHero();
  return (
    <div className="@container">
      <p className={`mb-2 flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.06em] ${ciemny ? 'text-zinc-400' : 'text-zinc-500'}`}>
        <span aria-hidden="true" className="h-2 w-2 bg-marka-pomarancz" />
        {formularz.nadtytul}
      </p>
      <h2 className={`hero-mobile-h1 mb-1.5 whitespace-nowrap text-[min(26px,6.4cqw)] leading-[1.15] tracking-tight ${ciemny ? 'text-white' : 'text-zinc-950'}`}>
        {formularz.tytul}
      </h2>
      <p className={`whitespace-nowrap text-[min(15px,3.7cqw)] leading-snug ${ciemny ? 'text-zinc-400' : 'text-zinc-600'}`}>{formularz.opis}</p>
    </div>
  );
}

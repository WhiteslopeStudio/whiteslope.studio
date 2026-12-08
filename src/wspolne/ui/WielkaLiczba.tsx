import type { ComponentProps } from 'react';
import { Karta } from './Karta';

// Jeden duzy napis (liczba albo krotkie haslo w jednej linii, np. "od 1500 zl") z krotkim wyjasnieniem. Liczba ma zwykla wage naglowkow marki (bez pogrubienia).
// "plaska": sam tekst bez karty, do siatki z cienkimi liniami (SiatkaZLiniami). Styl tekstow: docs/ZASADY_COPY.md.
export function WielkaLiczba({
  liczba, opis, nadtytul, tlo = 'ciemne', plaska = false,
}: {
  liczba: string;
  opis: string;
  nadtytul?: string;
  tlo?: ComponentProps<typeof Karta>['tlo'];
  plaska?: boolean;
}) {
  const tresc = (
    <>
      <p className="text-[15px] opacity-65">{nadtytul}</p>
      <p className="hero-mobile-h1 mt-6 text-[clamp(32px,3.1vw,48px)] leading-none tracking-tight">{liczba}</p>
      <p className="mt-4 text-[16px] leading-snug opacity-80">{opis}</p>
    </>
  );

  if (plaska) return <div className="flex flex-col">{tresc}</div>;
  return <Karta tlo={tlo} className="flex flex-col">{tresc}</Karta>;
}

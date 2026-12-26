'use client';

import { HeroPodstrony } from '@/wspolne/ui/HeroPodstrony';
import type { StronaAktualnosci } from './SekcjaAktualnosci';
import { useTresciAktualnosci } from './tresci';

// Mały hero podstron Stories, Blog i YouTube: jasny, sam nagłówek i jedno zdanie (hero 2)
export function HeroAktualnosci({ strona }: { strona: StronaAktualnosci }) {
  const t = useTresciAktualnosci().strony[strona];
  return <HeroPodstrony rozmiar="maly" tlo="przezroczyste" nadtytul={t.heroNadtytul} tytul={t.heroTytul} opis={t.heroOpis} />;
}

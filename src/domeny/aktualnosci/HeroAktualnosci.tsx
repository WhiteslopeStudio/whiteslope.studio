'use client';

import { HeroPodstrony } from '@/wspolne/ui/HeroPodstrony';
import { useTresciAktualnosci } from './tresci';

// Mały hero podstrony /blog: jasny, sam nagłówek i jedno zdanie (hero 2)
export function HeroAktualnosci() {
  const t = useTresciAktualnosci();
  return <HeroPodstrony rozmiar="maly" tlo="przezroczyste" nadtytul={t.heroNadtytul} tytul={t.heroTytul} opis={t.heroOpis} />;
}

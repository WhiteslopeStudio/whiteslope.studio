'use client';

import { tworzenie_tresci } from '@/wspolne/i18n/tresci';
import pl from './tresci/pl.json';
import en from './tresci/en.json';

export const useTresciHero = tworzenie_tresci({ pl, en });

// Zamiennik tekstu hero (np. na stronach miast): naglowek pod intencje wyszukiwania i akapit, ktory na nia odpowiada.
export type TekstHero = {
  naglowekPierwszy: string;
  naglowekDrugi: string;
  opis: string;
};

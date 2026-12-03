'use client';

import { usePathname } from 'next/navigation';
import { rozpoznawanie_jezyka, type Jezyk } from './jezyki';

// Typ wymusza, żeby plik angielski miał te same pola co polski. Brak pola zatrzymuje build.
export function tworzenie_tresci<T>(tresci: Record<Jezyk, T> & { pl: T; en: NoInfer<T> }) {
  return function useTresci(): T {
    return tresci[rozpoznawanie_jezyka(usePathname())];
  };
}

'use client';

import { tworzenie_tresci } from '@/wspolne/i18n/tresci';
import pl from './tresci/pl.json';

// Wersja angielska planera jeszcze nie istnieje (brak podstrony /en/planer-marketingowy), więc obie wersje czytają polskie teksty.
// Po tłumaczeniu wystarczy dodać en.json i podmienić drugi argument.
export const useTresciPlanera = tworzenie_tresci({ pl, en: pl });
export type TresciPlanera = typeof pl;

'use client';

import { tworzenie_tresci } from '@/wspolne/i18n/tresci';
import en from './tresci/en.json';
import pl from './tresci/pl.json';

export const useTresciAktualnosci = tworzenie_tresci({ pl, en });

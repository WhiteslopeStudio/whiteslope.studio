'use client';

import { tworzenie_tresci } from '@/wspolne/i18n/tresci';
import pl from './tresci/pl.json';
import en from './tresci/en.json';

export const useTresciAutomatyzacji = tworzenie_tresci({ pl, en });

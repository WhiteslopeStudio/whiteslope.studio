'use client';

import { tworzenie_tresci } from '@/wspolne/i18n/tresci';
import pl from './tresci/usluga.pl.json';
import en from './tresci/usluga.en.json';

export const useTresciUslugiStron = tworzenie_tresci({ pl, en });

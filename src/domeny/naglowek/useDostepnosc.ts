'use client';

import { useEffect, useState } from 'react';

// Studio jest dostepne od poniedzialku do piatku, od 9:00 do 20:00 czasu polskiego.
const GODZINA_OTWARCIA = 9;
const GODZINA_ZAMKNIECIA = 20;
const DNI_ROBOCZE = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];

export type Powrot = 'dzis' | 'jutro' | 'poniedzialek';
export type Dostepnosc = 'otwarte' | Powrot;

export function sprawdzanie_dostepnosci(teraz: Date): Dostepnosc {
  const czesci = new Intl.DateTimeFormat('en-GB', {
    weekday: 'short', hour: '2-digit', hourCycle: 'h23', timeZone: 'Europe/Warsaw',
  }).formatToParts(teraz);
  const odczyt = (rodzaj: Intl.DateTimeFormatPartTypes) => czesci.find((czesc) => czesc.type === rodzaj)?.value ?? '';
  const dzien = odczyt('weekday');
  const godzina = Number(odczyt('hour'));
  const roboczy = DNI_ROBOCZE.includes(dzien);

  if (roboczy && godzina < GODZINA_OTWARCIA) return 'dzis';
  if (roboczy && godzina < GODZINA_ZAMKNIECIA) return 'otwarte';
  // W piatek po godzinach i w sobote najblizszy dzien pracy to poniedzialek. W niedziele jest to juz jutro.
  return dzien === 'Fri' || dzien === 'Sat' ? 'poniedzialek' : 'jutro';
}

// null do czasu zaladowania w przegladarce, zeby serwer nie wpisal na stale swojej godziny.
export function useDostepnosc() {
  const [dostepnosc, ustawianie_dostepnosci] = useState<Dostepnosc | null>(null);

  useEffect(() => {
    const odswiezanie = () => ustawianie_dostepnosci(sprawdzanie_dostepnosci(new Date()));
    odswiezanie();
    const licznik = window.setInterval(odswiezanie, 60_000);
    return () => window.clearInterval(licznik);
  }, []);

  return dostepnosc;
}

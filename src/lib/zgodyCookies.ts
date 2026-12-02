'use client';

import { useEffect, useState } from 'react';

export interface ZgodyCookies {
  necessary: true;
  analytics: boolean;
  maps: boolean;
}

const KLUCZ_ZGODY = 'cookie_consent';
const KLUCZ_DATY = 'cookie_consent_date';
const ZDARZENIE_ZMIANY = 'zgody-cookies:zmiana';
export const ZDARZENIE_OTWARCIA = 'zgody-cookies:otwarcie';

export function odczytywanie_zgod(): ZgodyCookies | null {
  try {
    const zapis = JSON.parse(localStorage.getItem(KLUCZ_ZGODY) ?? 'null');
    // Zapis w starym formacie (bez pola "maps") oznacza, że trzeba zapytać ponownie.
    if (typeof zapis?.maps !== 'boolean') return null;
    return { necessary: true, analytics: zapis.analytics === true, maps: zapis.maps };
  } catch {
    return null;
  }
}

export function zapisywanie_zgod(wybor: { analytics: boolean; maps: boolean }) {
  try {
    localStorage.setItem(KLUCZ_ZGODY, JSON.stringify({ necessary: true, ...wybor }));
    localStorage.setItem(KLUCZ_DATY, new Date().toISOString());
  } catch {
    // Przeglądarka bez dostępu do localStorage: wybór nie zostanie zapamiętany.
  }
  window.dispatchEvent(new CustomEvent(ZDARZENIE_ZMIANY, { detail: { necessary: true, ...wybor } }));
}

export function otwieranie_ustawien_cookies() {
  window.dispatchEvent(new Event(ZDARZENIE_OTWARCIA));
}

export function useZgodyCookies(): ZgodyCookies | null {
  const [zgody, ustawianie_zgod] = useState<ZgodyCookies | null>(null);

  useEffect(() => {
    const reagowanie_na_zmiane = (zdarzenie: Event) =>
      ustawianie_zgod((zdarzenie as CustomEvent<ZgodyCookies>).detail);

    ustawianie_zgod(odczytywanie_zgod());
    window.addEventListener(ZDARZENIE_ZMIANY, reagowanie_na_zmiane);
    return () => window.removeEventListener(ZDARZENIE_ZMIANY, reagowanie_na_zmiane);
  }, []);

  return zgody;
}

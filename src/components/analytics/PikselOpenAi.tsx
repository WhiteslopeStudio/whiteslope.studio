'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { useZgodyCookies } from '@/lib/zgodyCookies';

// Piksel reklamowy OpenAI (reklamy w ChatGPT). Identyfikator piksela jest publiczny, jak w kazdym pikselu.
// Laduje sie dopiero po zgodzie na cookies statystyczne, tak samo jak Google Analytics (GtagLoader).
const ID_PIKSELA = '2RxvWm2P9dscFoAwZQFLcA';
const ADRES_SKRYPTU = 'https://bzrcdn.openai.com/sdk/oaiq.min.js';

type Oaiq = ((...argumenty: unknown[]) => void) & { q?: unknown[][] };

declare global {
  interface Window {
    oaiq?: Oaiq;
  }
}

function ladowanie_piksela() {
  if (window.oaiq) return;
  // Kolejka polecen: skrypt OpenAI odczyta ja po zaladowaniu.
  const kolejka: unknown[][] = [];
  const oaiq: Oaiq = (...argumenty) => {
    kolejka.push(argumenty);
  };
  oaiq.q = kolejka;
  window.oaiq = oaiq;

  const skrypt = document.createElement('script');
  skrypt.async = true;
  skrypt.src = ADRES_SKRYPTU;
  document.head.appendChild(skrypt);

  oaiq('init', { pixelId: ID_PIKSELA });
}

export default function PikselOpenAi() {
  const zgodaNaStatystyki = useZgodyCookies()?.analytics ?? false;
  const sciezka = usePathname();
  const ostatnioZmierzona = useRef<string | null>(null);

  useEffect(() => {
    if (!zgodaNaStatystyki) return;
    ladowanie_piksela();
    // Zdarzenie "obejrzano tresc" przy kazdym wejsciu na podstrone (takze przy przejsciach bez przeladowania).
    if (ostatnioZmierzona.current === sciezka) return;
    ostatnioZmierzona.current = sciezka;
    window.oaiq?.('measure', 'contents_viewed', { type: 'contents' });
  }, [zgodaNaStatystyki, sciezka]);

  return null;
}

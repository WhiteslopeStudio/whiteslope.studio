'use client';

import { WyborDziedziny } from '@/domeny/cennik/WyborDziedziny';
import TrustOverlay from '@/components/ui/TrustOverlay';

// Strona cennika: telefon i komputer pokazują ten sam układ (nagłówek i kafelki dziedzin).
// Kafelki ustawiają się w jednej kolumnie na wąskim ekranie, a ceny są na osobnych stronach dziedzin.
export function StronaCennika() {
  return (
    <main className="min-h-screen bg-white">
      <WyborDziedziny />
      <TrustOverlay />
    </main>
  );
}

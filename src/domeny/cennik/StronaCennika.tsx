'use client';

import { useEffect, useState } from 'react';
import { CennikNaTelefonie } from '@/domeny/cennik/CennikNaTelefonie';
import { WyborDziedziny } from '@/domeny/cennik/WyborDziedziny';
import TrustOverlay from '@/components/ui/TrustOverlay';

// Wybor wersji strony cennika zaleznie od szerokosci ekranu.
export function StronaCennika() {
  // Przed sprawdzeniem szerokosci w HTML sa obie wersje, a o widocznosci decyduje CSS.
  const [telefon, ustawianie_telefonu] = useState<boolean | null>(null);

  useEffect(() => {
    const sprawdzanie_szerokosci = () => ustawianie_telefonu(window.innerWidth < 768);
    sprawdzanie_szerokosci();
    window.addEventListener('resize', sprawdzanie_szerokosci);
    return () => window.removeEventListener('resize', sprawdzanie_szerokosci);
  }, []);

  return (
    <>
      {telefon !== false && (
        <div className="md:hidden">
          <CennikNaTelefonie />
        </div>
      )}
      {telefon !== true && (
        <main className="hidden min-h-screen bg-white md:block">
          <WyborDziedziny />
          <TrustOverlay />
        </main>
      )}
    </>
  );
}

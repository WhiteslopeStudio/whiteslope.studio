'use client';

import { useRef, useState } from 'react';
import { FormularzHeroKarta } from './FormularzHeroKarta';

// Ile pikseli karty widać, gdy formularz jest schowany (nagłówek z podtytułem)
const WYSOKOSC_PODGLADU_PX = 172;
const ODSTEP_OD_DOLU_PO_ROZWINIECIU_PX = 40;
const OPOZNIENIE_ZWIJANIA_MS = 350;

// Formularz w prawym dolnym rogu hero na komputerze. Domyślnie schowany pod dolną krawędzią sekcji
// (widać tylko nagłówek, reszta ginie pod czarną maską). Najechanie, kliknięcie albo fokus w polu
// wysuwa go do góry. Zwija się, gdy kursor odjedzie, a w formularzu nie ma fokusu.
export function FormularzHeroWysuwany() {
  const [rozwiniety, ustawianie_rozwinietego] = useState(false);
  const [fokus, ustawianie_fokusu] = useState(false);
  const odliczanie = useRef<ReturnType<typeof setTimeout> | null>(null);

  const rozwijanie = () => {
    if (odliczanie.current) clearTimeout(odliczanie.current);
    ustawianie_rozwinietego(true);
  };
  const zwijanie_z_opoznieniem = () => {
    if (odliczanie.current) clearTimeout(odliczanie.current);
    odliczanie.current = setTimeout(() => ustawianie_rozwinietego(false), OPOZNIENIE_ZWIJANIA_MS);
  };

  const otwarty = rozwiniety || fokus;

  return (
    <div
      onMouseEnter={rozwijanie}
      onMouseLeave={zwijanie_z_opoznieniem}
      onFocus={() => ustawianie_fokusu(true)}
      onBlur={(zdarzenie) => {
        if (!zdarzenie.currentTarget.contains(zdarzenie.relatedTarget)) ustawianie_fokusu(false);
      }}
      onClick={rozwijanie}
      className="absolute bottom-0 right-12 hidden w-[460px] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:block"
      style={{
        transform: otwarty
          ? `translateY(-${ODSTEP_OD_DOLU_PO_ROZWINIECIU_PX}px)`
          : `translateY(calc(100% - ${WYSOKOSC_PODGLADU_PX}px))`,
      }}
    >
      <FormularzHeroKarta />

      {/* Czarna maska: zasłania dół widocznego fragmentu, znika po rozwinięciu */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 rounded-b-[6px] transition-opacity duration-500 ${otwarty ? 'opacity-0' : 'opacity-100'}`}
        style={{
          top: WYSOKOSC_PODGLADU_PX - 90,
          height: 90,
          background: 'linear-gradient(to bottom, rgba(0,0,0,0), #000000)',
        }}
      />

      {/* Własna strzałka w górę: podpowiedź, że formularz się wysuwa */}
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="none"
        className={`pointer-events-none absolute right-5 top-4 h-5 w-5 text-zinc-500 transition-opacity duration-300 ${otwarty ? 'opacity-0' : 'opacity-100'}`}
      >
        <path d="M4.5 12.5 10 7l5.5 5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

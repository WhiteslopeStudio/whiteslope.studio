'use client';

import { useState, type ReactNode } from 'react';
import { StrzalkaRozwijania } from './StrzalkaRozwijania';

// Na telefonie długą treść skraca do "wysokoscZwinieta" px (z wygaszeniem na dole) i pokazuje pod nią
// napis ze strzałką do rozwinięcia, na środku. Od md treść jest zawsze w całości, bez przycisku.
// "tlo" to kolor, w który wygasa treść (musi pasować do tła sekcji).
export function RozwijanaZawartosc({
  children,
  wysokoscZwinieta = 220,
  etykietaWiecej,
  etykietaMniej,
  tlo = '#000000',
  jasneNapisy = true,
}: {
  children: ReactNode;
  wysokoscZwinieta?: number;
  etykietaWiecej: string;
  etykietaMniej: string;
  tlo?: string;
  jasneNapisy?: boolean;
}) {
  const [rozwinieta, ustawianie_rozwinieta] = useState(false);

  return (
    <div>
      <div
        className={`relative overflow-hidden transition-[max-height] duration-500 md:max-h-none! ${rozwinieta ? 'max-h-[3000px]' : 'max-h-(--zwinieta)'}`}
        style={{ ['--zwinieta' as string]: `${wysokoscZwinieta}px` }}
      >
        {children}
        {!rozwinieta && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 md:hidden"
            style={{ background: `linear-gradient(to bottom, transparent, ${tlo})` }}
          />
        )}
      </div>
      <button
        type="button"
        onClick={() => ustawianie_rozwinieta((stan) => !stan)}
        aria-expanded={rozwinieta}
        className={`mx-auto mt-3 flex cursor-pointer flex-col items-center transition-colors md:hidden ${jasneNapisy ? 'text-white/70 active:text-white' : 'text-black/70 active:text-black'}`}
      >
        <span className="text-[13px] font-medium">{rozwinieta ? etykietaMniej : etykietaWiecej}</span>
        <StrzalkaRozwijania rozwinieta={rozwinieta} className="-mt-0.5 h-5 w-5" />
      </button>
    </div>
  );
}

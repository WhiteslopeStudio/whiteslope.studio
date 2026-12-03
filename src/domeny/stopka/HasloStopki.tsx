'use client';

import { Barlow_Condensed } from 'next/font/google';
import { useTresciStopki } from './tresci';

// Gruba, waska i pochylona czcionka w sportowym stylu, tylko dla hasla marki.
const czcionkaHasla = Barlow_Condensed({ weight: '900', style: 'italic', subsets: ['latin', 'latin-ext'] });

// Haslo marki na dole stopki, w jezyku wynikajacym z adresu strony.
// Dopisek stoi w prawym dolnym rogu hasla i konczy sie rowno z nim. Ma zwykla czcionke strony, dla kontrastu z haslem.
export function HasloStopki({ className = '' }: { className?: string }) {
  const { haslo, dopisek } = useTresciStopki();
  return (
    <div className={`text-center uppercase tracking-tight text-white ${className}`}>
      <div className="inline-flex flex-col items-end">
        <p className={`${czcionkaHasla.className} leading-[0.9]`}>{haslo}</p>
        <p className="mt-[0.5em] pr-1 text-[max(15px,0.17em)] font-medium normal-case leading-none tracking-normal text-white/70">{dopisek}</p>
      </div>
    </div>
  );
}

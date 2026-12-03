'use client';

import Link from 'next/link';
import { useTresciKontaktu } from './tresci';

export type Zgody = { kontakt: boolean; marketing: boolean };
export const BRAK_ZGOD: Zgody = { kontakt: false, marketing: false };

// Dwie osobne zgody, zadna nie jest zaznaczona z gory. Wymagana jest tylko zgoda na kontakt w sprawie
// zgloszenia; zgoda na informacje handlowe jest dobrowolna i nie moze byc z nia polaczona.
export function ZgodyFormularza({ id, zgody, zmienianie, blad, ciemne = false }: {
  id: string;
  zgody: Zgody;
  zmienianie: (zgody: Zgody) => void;
  blad?: string;
  // dla formularzy na ciemnym tle (okno rezerwacji)
  ciemne?: boolean;
}) {
  const tekst = ciemne ? 'text-zinc-300' : 'text-zinc-600';
  const dopisek = ciemne ? 'text-zinc-400' : 'text-zinc-500';
  const tresci = useTresciKontaktu().zgody;
  return (
    <fieldset className="space-y-2.5">
      <legend className="sr-only">{tresci.naglowek}</legend>
      {(['kontakt', 'marketing'] as const).map((rodzaj) => (
        <label key={rodzaj} className={`flex cursor-pointer items-start gap-3 text-[13px] leading-snug ${tekst}`}>
          <input
            id={`${id}-zgoda-${rodzaj}`}
            type="checkbox"
            checked={zgody[rodzaj]}
            onChange={(e) => zmienianie({ ...zgody, [rodzaj]: e.target.checked })}
            aria-required={rodzaj === 'kontakt' ? true : undefined}
            aria-invalid={rodzaj === 'kontakt' && blad ? true : undefined}
            aria-describedby={rodzaj === 'kontakt' && blad ? `${id}-zgoda-blad` : undefined}
            className={`mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded-[3px] ${ciemne ? 'accent-marka-chaber' : 'accent-black'}`}
          />
          <span>
            {tresci[rodzaj]}{'\u00a0'}
            {rodzaj === 'kontakt'
              ? <span aria-hidden="true" className="text-marka-chaber">*</span>
              : <span className={dopisek}>{tresci.dobrowolna}</span>}
          </span>
        </label>
      ))}
      {blad && <p id={`${id}-zgoda-blad`} role="alert" className={`text-[13px] ${ciemne ? 'text-red-400' : 'text-red-700'}`}>{blad}</p>}
      <p className={`text-[13px] ${tekst}`}>
        {tresci.dane}{' '}
        <Link href="/privacy&cookies/privacyPolicy" className={`underline underline-offset-2 ${ciemne ? 'hover:text-white' : 'hover:text-zinc-950'}`}>{tresci.polityka}</Link>.
      </p>
    </fieldset>
  );
}

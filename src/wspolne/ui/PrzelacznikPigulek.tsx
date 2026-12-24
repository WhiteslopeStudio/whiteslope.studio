'use client';

import { useId } from 'react';
import { SunacePodswietlenie } from './SunacePodswietlenie';

// Rzad pigulek do przelaczania tresci. Tlo wybranej przelatuje miedzy pozycjami.
const WYGLADY = {
  // Jedna podluzna biala ramka wokol wszystkich pozycji
  obrys: {
    ramka: 'w-fit max-w-full gap-1 rounded-[32px] border border-zinc-300 bg-marka-biel p-1.5 shadow-karta-na-bieli',
    rozmiar: 'px-6 py-2.5 text-[15px]',
    tlo: 'group-hover:bg-zinc-100',
    tekst: 'text-zinc-950',
    wybranyTekst: 'text-white',
    podswietlenie: 'bg-zinc-950',
  },
  jasny: {
    ramka: 'gap-2',
    rozmiar: 'px-4 py-2 text-[14px]',
    tlo: 'bg-zinc-950/[0.07] group-hover:bg-zinc-950/[0.12]',
    tekst: 'text-zinc-700',
    wybranyTekst: 'text-white',
    podswietlenie: 'bg-zinc-950',
  },
  ciemny: {
    ramka: 'gap-2',
    rozmiar: 'px-4 py-2 text-[14px]',
    tlo: 'bg-white/10 group-hover:bg-white/20',
    tekst: 'text-gray-300',
    wybranyTekst: 'text-black',
    podswietlenie: 'bg-white',
  },
  // Mniejsze pigułki (sekcje usług na komputerze): mniejszy napis, niższe i węższe
  jasnyMaly: {
    ramka: 'gap-1.5',
    rozmiar: 'px-3 py-1 text-[12.5px]',
    tlo: 'bg-zinc-950/[0.07] group-hover:bg-zinc-950/[0.12]',
    tekst: 'text-zinc-700',
    wybranyTekst: 'text-white',
    podswietlenie: 'bg-zinc-950',
  },
  ciemnyMaly: {
    ramka: 'gap-1.5',
    rozmiar: 'px-3 py-1 text-[12.5px]',
    tlo: 'bg-white/10 group-hover:bg-white/20',
    tekst: 'text-gray-300',
    wybranyTekst: 'text-black',
    podswietlenie: 'bg-white',
  },
} as const;

type Wlasciwosci<Id extends string> = {
  pozycje: readonly { id: Id; nazwa: string }[];
  wybrana: Id;
  wybieranie: (id: Id) => void;
  wyglad: keyof typeof WYGLADY;
  etykieta?: string;
  className?: string;
};

export function PrzelacznikPigulek<Id extends string>({ pozycje, wybrana, wybieranie, wyglad, etykieta, className = '' }: Wlasciwosci<Id>) {
  const grupa = useId();
  const klasy = WYGLADY[wyglad];

  return (
    <div role="tablist" aria-label={etykieta} className={`relative isolate flex flex-wrap ${klasy.ramka} ${className}`}>
      {pozycje.map(({ id, nazwa }) => {
        const czyWybrana = id === wybrana;
        return (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={czyWybrana}
            onClick={() => wybieranie(id)}
            className={`group relative cursor-pointer rounded-full font-medium transition-colors duration-300 ${klasy.rozmiar} ${czyWybrana ? klasy.wybranyTekst : klasy.tekst}`}
          >
            <span aria-hidden="true" className={`absolute inset-0 -z-20 rounded-full transition-colors ${klasy.tlo}`} />
            {czyWybrana && <SunacePodswietlenie grupa={grupa} className={klasy.podswietlenie} />}
            {nazwa}
          </button>
        );
      })}
    </div>
  );
}

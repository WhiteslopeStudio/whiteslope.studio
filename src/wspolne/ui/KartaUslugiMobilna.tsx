'use client';

import { useState, type ReactNode } from 'react';
import Image from 'next/image';
import { LinkJezykowy } from '@/wspolne/i18n/LinkJezykowy';
import { PrzelacznikPigulek } from './PrzelacznikPigulek';

type Usluga = { id: string; nazwa: string; opis: string };

// Karta działu na telefonie (Strony, Automatyzacje, Marketing): u góry grafika albo karuzela,
// niżej logo działu i małe znaczniki, nagłówek, krótki opis, pigułki z usługami (każda ma własny opis)
// i dwa przyciski w jednym wierszu. Małe litery, wspólne dla wszystkich trzech działów.
// Jedyny komponent kart usług na telefonie: nowe działy dodajemy przez niego.
export function KartaUslugiMobilna({
  ciemna = false,
  media,
  logo,
  znaczniki,
  klasyZnacznikow,
  naglowek,
  opis,
  dodatek,
  usluga_etykieta,
  uslugi,
  glowny,
  wycena,
}: {
  ciemna?: boolean;
  media: ReactNode;
  logo: { src: string; szerokosc: number; wysokosc: number; opis: string; klasa: string };
  znaczniki: readonly string[];
  klasyZnacznikow: readonly string[];
  naglowek: string;
  opis: string;
  dodatek?: ReactNode;
  usluga_etykieta: string;
  uslugi: readonly Usluga[];
  glowny: { href: string; tekst: string };
  wycena: { href: string; tekst: string };
}) {
  const [aktywna, ustawianie_aktywnej] = useState(uslugi[0].id);
  const wybrana = uslugi.find((u) => u.id === aktywna) ?? uslugi[0];

  return (
    <div
      className={`w-full overflow-hidden rounded-panel ${ciemna ? 'border border-white/10 bg-[#0c0c0c]' : 'bg-white shadow-karta-na-bieli'}`}
    >
      {media}
      <div className="flex flex-col items-start px-5 pb-5 pt-5 text-left">
        <Image
          src={logo.src}
          width={logo.szerokosc}
          height={logo.wysokosc}
          sizes="200px"
          alt={logo.opis}
          className={`mb-4 w-auto object-contain ${logo.klasa}`}
        />
        <div className="mb-6 flex flex-wrap items-center gap-1.5">
          {znaczniki.map((nazwa, indeks) => (
            <span key={nazwa} className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${klasyZnacznikow[indeks]}`}>
              {nazwa}
            </span>
          ))}
        </div>

        <h2 className={`hero-mobile-h1 mb-2 text-balance text-[27px] leading-[1.2] tracking-tight ${ciemna ? 'text-white' : 'text-zinc-950'}`}>
          {naglowek}
        </h2>
        <p className={`mb-4 text-balance text-[13px] leading-relaxed ${ciemna ? 'text-gray-400' : 'text-zinc-600'}`}>{opis}</p>
        {dodatek}

        <PrzelacznikPigulek
          wyglad={ciemna ? 'ciemnyMaly' : 'jasnyMaly'}
          etykieta={usluga_etykieta}
          pozycje={uslugi}
          wybrana={aktywna}
          wybieranie={ustawianie_aktywnej}
          className="mb-3"
        />
        <p className={`mb-5 min-h-[100px] text-[13px] leading-relaxed ${ciemna ? 'text-gray-400' : 'text-zinc-600'}`}>{wybrana.opis}</p>

        <div className="grid w-full grid-cols-2 gap-2">
          <LinkJezykowy
            href={glowny.href}
            prefetch={false}
            className="flex items-center justify-center whitespace-nowrap rounded-full bg-[#3561ff] px-4 py-2.5 text-[13px] font-medium text-white transition-transform active:scale-95"
          >
            {glowny.tekst}
          </LinkJezykowy>
          <LinkJezykowy
            href={wycena.href}
            prefetch={false}
            className="flex items-center justify-center whitespace-nowrap rounded-full border border-[#3561ff] px-4 py-2.5 text-[13px] font-medium text-[#3561ff] transition-transform active:scale-95"
          >
            {wycena.tekst}
          </LinkJezykowy>
        </div>
      </div>
    </div>
  );
}

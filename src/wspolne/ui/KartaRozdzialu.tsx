'use client';

import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useWidocznosc } from '@/wspolne/hooki/useWidocznosc';
import { POWIEKSZANIE_PRZY_NAJECHANIU } from './powiekszanie';
import { PrzyciemnienieZdjecia } from './PrzyciemnienieZdjecia';
import { CienieNaDwochTlach } from './SzaryDol';

// Ciemna karta ze zdjeciem w tle, uzywana w case studies.
// Z "adres" jest odnosnikiem, z "klikanie" przyciskiem.
export function KartaRozdzialu({
  indeks, tlo, ikona, logo, nazwa, etykieta, haslo, opis, dzialanie, odznaki, adres, wNowejKarcie = true, klikanie, dwaCienie = false, jasneZdjecie = false, bezWejscia = false, className = 'min-h-[440px]',
}: {
  indeks: number;
  tlo?: React.ReactNode;
  ikona?: React.ReactNode;
  // Z logo klienta: logo w lewym gornym rogu, a nazwa z adresem w prawym
  logo?: React.ReactNode;
  nazwa: string;
  etykieta: string;
  haslo: string;
  opis: string;
  dzialanie: string;
  odznaki?: readonly string[];
  adres?: string;
  // Falsz dla odnosnikow wewnatrz strony
  wNowejKarcie?: boolean;
  klikanie?: () => void;
  // Dla kart stojacych na przejsciu bieli w szary (TloSzaregoDolu)
  dwaCienie?: boolean;
  // Slabsze przyciemnienie, gdy zdjecie ma byc dobrze widoczne
  jasneZdjecie?: boolean;
  // Dla kart w pasku przewijanym w bok: karta schowana poza ekranem ma byc od razu widoczna,
  // inaczej obok pierwszej zostaje pusta biala dziura
  bezWejscia?: boolean;
  className?: string;
}) {
  const { ref, widoczny: wWidoku } = useWidocznosc<HTMLDivElement>(0.3);
  const widoczny = bezWejscia || wWidoku;

  const zawartosc = (
    <>
      {tlo}
      <PrzyciemnienieZdjecia lekkie={jasneZdjecie} />

      <span className={`relative z-10 flex w-full items-center gap-3 ${logo ? 'justify-between' : ''}`}>
        {logo ?? ikona}
        <span className={`flex flex-col ${logo ? 'ml-auto items-end text-right' : ''}`}>
          <span className="text-[16px] font-semibold leading-tight">{nazwa}</span>
          <span className="text-[13px] text-white/60">{etykieta}</span>
        </span>
      </span>

      <span className="relative z-10 block w-full">
        {odznaki && (
          <span className="mb-3 flex flex-wrap gap-1.5 md:mb-4 md:gap-2">
            {odznaki.map((odznaka) => (
              <span key={odznaka} className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-medium md:px-3 md:text-[12px]">{odznaka}</span>
            ))}
          </span>
        )}
        <span role="heading" aria-level={3} className="mb-2 block text-[22px] font-medium leading-[1.15] tracking-tight text-balance md:mb-3 md:text-[28px]">
          {haslo}
        </span>
        <span className="mb-4 block max-w-[360px] text-[14px] leading-relaxed text-white/70 md:mb-6 md:text-[15px]">{opis}</span>
        <span className="inline-flex items-center gap-2 text-[15px] font-medium">
          {dzialanie}
          <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </span>
    </>
  );

  const klasy = `group relative flex h-full w-full cursor-pointer flex-col items-stretch justify-between gap-6 overflow-hidden rounded-[6px] bg-zinc-950 p-5 text-left text-white ring-1 ring-zinc-900 md:gap-10 md:p-9 ${className}`;

  return (
    <div
      ref={ref}
      className="relative h-full"
      style={{
        opacity: widoczny ? 1 : 0,
        transform: widoczny ? 'translateY(0)' : 'translateY(36px)',
        transition: `opacity 0.8s ease-out ${indeks * 150}ms, transform 0.8s cubic-bezier(0.22,1,0.36,1) ${indeks * 150}ms`,
      }}
    >
      {/* Przy najechaniu cala karta z cieniem lekko rosnie, zeby bylo widac, ze mozna kliknac */}
      <div className={`relative h-full ${POWIEKSZANIE_PRZY_NAJECHANIU}`}>
        {dwaCienie && <CienieNaDwochTlach />}
        {adres && !wNowejKarcie ? (
          <Link href={adres} className={klasy}>{zawartosc}</Link>
        ) : adres ? (
          <a href={adres} target="_blank" rel="noopener noreferrer" className={klasy}>{zawartosc}</a>
        ) : (
          <button type="button" onClick={klikanie} className={klasy}>{zawartosc}</button>
        )}
      </div>
    </div>
  );
}

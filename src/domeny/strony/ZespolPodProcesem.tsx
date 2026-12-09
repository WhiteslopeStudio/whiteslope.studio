'use client';

import Image from 'next/image';
import { ZESPOL } from '@/wspolne/dane/zespol';
import { RysunekRozmowy } from './RysunekRozmowy';
import { useTresciUslugiStron } from './tresciUslugiStron';

// Zespol pod siatka etapow procesu: napis w pierwszej kolumnie (po lewej, na lekkim rysunku w tle) i trzy duze zdjecia osob obok siebie (imie i rola na dole) (siatka 4 kolumn od lg).
// Napis stoi na plaskim czarnym polu (kwadrat siatki jak karty etapow), zeby ryflowane szklo sekcji nie przeswitywalo przez tekst. Na telefonie napis jest nad zdjeciami, a zdjecia stoja w trzech kolumnach bez odstepow. Dane osob z wspolne/dane/zespol.ts, napis z JSON ("proces.zespol").
export function ZespolPodProcesem() {
  const { proces } = useTresciUslugiStron();

  return (
    <div className="relative mt-14 grid gap-px border border-marka-biel/20 bg-marka-biel/20 md:mt-28 lg:grid-cols-4">
      <div className="relative flex flex-col justify-center overflow-hidden bg-marka-czern p-7">
        <RysunekRozmowy className="pointer-events-none absolute inset-0 h-full w-full text-marka-biel/20" />
        <h3 className="hero-mobile-h1 relative text-[clamp(24px,2.4vw,34px)] leading-[1.2] tracking-tight text-balance">{proces.zespol.tytul}</h3>
        <p className="relative mt-4 text-[16px] leading-relaxed text-marka-biel/75">{proces.zespol.opis}</p>
      </div>
      <ul className="grid grid-cols-3 gap-px lg:col-span-3">
        {ZESPOL.map((osoba) => (
          <li key={osoba.imie} className="relative aspect-[3/4] overflow-hidden bg-zinc-900 lg:aspect-[4/5]">
            <Image src={osoba.portret.zdjecie} alt={`${osoba.imie} z Whiteslope Studio`} fill sizes="(min-width: 1024px) 25vw, 33vw" className={`object-cover ${osoba.portret.pozycja}`} />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3 pt-14 md:p-6 md:pt-20">
              <span className="block text-[15px] font-medium leading-tight text-marka-biel md:text-[20px]">{osoba.imie}</span>
              {osoba.rola && <span className="mt-1 block text-[12px] leading-tight text-marka-biel/80 md:text-[14px]">{osoba.rola}</span>}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

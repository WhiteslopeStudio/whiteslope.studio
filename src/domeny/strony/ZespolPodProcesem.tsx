'use client';

import Image from 'next/image';
import { ZESPOL } from '@/wspolne/dane/zespol';
import { RysunekRozmowy } from './RysunekRozmowy';
import { useTresciUslugiStron } from './tresciUslugiStron';

// Zespol pod siatka etapow procesu: czarny blok (ramka biel/20 jak karty etapow) z napisem i logiem dzialu "Whiteslope Studio: Professional Web Development" (biale) w pierwszej kolumnie
// i trzema jasnymi polami z czarno-bialymi wycietymi postaciami (bez tla). Za kazda postacia jest inny zestaw niebieskich figur (kolo z rombem, obrocony kwadrat z kolem, luk z kwadratem).
// Pod postacia, wyrownane do lewej, na czarnym gradiencie od dolu: imie, rola, opis w nawiasie (od md) i telefon jako link tel: (od md, jak na stronie glownej). Kolejnosc warstw: figury 0, postac 2, gradient 3, podpis 4. Opisy w JSON ("proces.zespol.opisy"), telefon z wspolne/dane/zespol.ts.
const FIGURY = [
  <>
    <circle cx="46" cy="60" r="38" className="fill-marka-niebieski" />
    <path d="M80 10 L95 25 L80 40 L65 25 Z" className="fill-marka-granat" />
  </>,
  <>
    <rect x="16" y="24" width="68" height="68" transform="rotate(14 50 58)" className="fill-marka-chaber" />
    <circle cx="20" cy="102" r="13" className="fill-[#9db8ff]" />
  </>,
  <>
    <path d="M8 104 A42 42 0 0 1 92 104 Z" className="fill-[#6f9cff]" />
    <rect x="68" y="12" width="20" height="20" className="fill-marka-niebieski" />
    <path d="M12 30 L28 58 H-4 Z" className="fill-marka-granat" />
  </>,
];

export function ZespolPodProcesem() {
  const { proces } = useTresciUslugiStron();

  return (
    <div className="relative mt-14 grid gap-px border border-marka-biel/20 bg-marka-biel/20 md:mt-28 lg:grid-cols-4">
      <div className="relative flex flex-col justify-between gap-14 overflow-hidden bg-marka-czern p-7">
        <RysunekRozmowy className="pointer-events-none absolute inset-0 h-full w-full text-marka-biel/20" />
        <div className="relative">
          <h3 className="hero-mobile-h1 text-[clamp(24px,2.4vw,34px)] leading-[1.2] tracking-tight text-balance">{proces.zespol.tytul}</h3>
          <p className="mt-4 text-[16px] leading-relaxed text-marka-biel/75">{proces.zespol.opis}</p>
        </div>
        <Image src="/_resources/logos/whiteslopeStudioLogoNiebieski_dzialWEBDEV.webp" alt="Whiteslope Studio: Professional Web Development" width={916} height={215} sizes="(min-width: 1024px) 25vw, 100vw" className="relative h-auto w-full max-w-[320px]" />
      </div>
      <ul className="@container relative grid grid-cols-3 gap-px lg:col-span-3">
        {ZESPOL.map((osoba, numer) => {
          const klucz = osoba.imie.toLowerCase() as keyof typeof proces.zespol.opisy;
          const opis = proces.zespol.opisy[klucz];
          const doswiadczenie = proces.zespol.doswiadczenie[klucz];
          return (
          <li key={osoba.imie} className="relative aspect-[4/5] overflow-hidden bg-marka-mgielka-jasna">
            <svg aria-hidden viewBox="0 0 100 125" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 z-0 h-full w-full">
              {FIGURY[numer % FIGURY.length]}
            </svg>
            <div className={`absolute inset-x-[4%] bottom-0 top-[10%] z-[2] ${osoba.wycietyUklad ?? ''} [filter:drop-shadow(0_14px_16px_rgba(0,10,60,0.4))]`}>
              <Image src={osoba.wyciety} alt={`${osoba.imie} z Whiteslope Studio`} fill sizes="(min-width: 1024px) 25vw, 33vw" className="object-cover object-top" />
            </div>
            <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-[62%] bg-gradient-to-t from-marka-czern via-marka-czern/75 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 z-[4] flex flex-col items-start gap-1 px-4 pb-4 text-left text-marka-biel md:px-6 md:pb-6">
              <span className="text-[15px] font-medium leading-none md:text-[16px]">{osoba.imie}</span>
              {osoba.rola && <span className="text-[12px] leading-tight text-marka-biel/80 md:text-[14px]">{osoba.rola}</span>}
              <span className="hidden text-[13px] font-medium leading-tight text-marka-biel/90 md:block">{doswiadczenie}</span>
              {opis && <span className="hidden text-[13px] leading-snug text-marka-biel/60 md:block">({opis})</span>}
              {osoba.telefon && (
                <a href={`tel:${osoba.telefon.replace(/\s/g, '')}`} className="mt-1 hidden text-[14px] font-medium leading-none text-marka-biel md:block">{osoba.telefon}</a>
              )}
            </div>
          </li>
          );
        })}
      </ul>
    </div>
  );
}

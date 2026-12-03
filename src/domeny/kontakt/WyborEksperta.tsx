'use client';

import { useState } from 'react';
import Image from 'next/image';
import BookingModal from '@/app/contact/components/BookingModal';
import { ZESPOL } from '@/wspolne/dane/zespol';
import { POWIEKSZANIE_PRZY_NAJECHANIU } from '@/wspolne/ui/powiekszanie';
import { PrzyciemnienieZdjecia } from '@/wspolne/ui/PrzyciemnienieZdjecia';
import { IKONA_MEET } from '@/wspolne/dane/meet';
import { ObrysSygnetu } from '@/wspolne/ui/ObrysSygnetu';
import { SekcjaRozdzialow } from '@/wspolne/ui/SekcjaRozdzialow';
import { useTresciKontaktu } from './tresci';

type Ekspert = 'patryk' | 'mateusz' | 'bartek';

// Trzy klikalne karty ze zdjeciami; klikniecie otwiera kalendarz rezerwacji.
export function WyborEksperta() {
  const tresci = useTresciKontaktu().eksperci;
  const [ekspert, ustawianie_eksperta] = useState<Ekspert | null>(null);

  return (
    <SekcjaRozdzialow id="konsultacja" tlo="czarne" odstep="zaTymSamymTlem" przycinana nadtytul={tresci.nadtytul} tytul={tresci.tytul}>
      <ObrysSygnetu className="right-12 top-0 origin-top-right scale-[0.36]" />
      <p className="relative -mt-4 mb-8 max-w-[560px] text-[16px] leading-relaxed text-zinc-300 md:-mt-6 md:mb-10">{tresci.opis}</p>
      <div className="relative grid grid-cols-3 gap-5">
        {ZESPOL.map((osoba) => (
          <button
            key={osoba.imie}
            type="button"
            onClick={() => ustawianie_eksperta(osoba.imie.toLowerCase() as Ekspert)}
            className={`relative block h-[500px] cursor-pointer overflow-hidden rounded-karta bg-zinc-900 text-left shadow-karta-na-bieli ${POWIEKSZANIE_PRZY_NAJECHANIU}`}
          >
            <Image src={osoba.portret.zdjecie} alt={osoba.imie} fill sizes="33vw" className={`object-cover ${osoba.portret.pozycja}`} />
            <PrzyciemnienieZdjecia lekkie />
            <span className="absolute left-4 top-4 z-10 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-zinc-800 py-2 pl-3 pr-4 text-[13px] font-medium text-white shadow-lg">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={IKONA_MEET} alt="" width={22} height={18} className="h-[18px] w-[22px] object-contain" />
              {tresci.czas}
            </span>
            <span className="absolute inset-x-0 bottom-0 z-10 flex flex-wrap items-end justify-between gap-4 p-6 text-white">
              <span>
                <span className="block text-[24px] font-medium leading-tight">{osoba.imie}</span>
                <span className="block text-[15px] text-white/80">{tresci.role[osoba.imie as keyof typeof tresci.role]}</span>
              </span>
              <span className="rounded-full bg-marka-biel px-5 py-2 text-[14px] font-medium text-marka-czern">{tresci.przycisk}</span>
            </span>
          </button>
        ))}
      </div>
      {ekspert && <BookingModal isOpen onClose={() => ustawianie_eksperta(null)} expert={ekspert} />}
    </SekcjaRozdzialow>
  );
}

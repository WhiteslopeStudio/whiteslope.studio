'use client';

import { useState } from 'react';
import Image from 'next/image';
import BookingModal from '@/app/contact/components/BookingModal';
import { ZESPOL } from '@/wspolne/dane/zespol';
import { POWIEKSZANIE_PRZY_NAJECHANIU } from '@/wspolne/ui/powiekszanie';
import { PrzyciemnienieZdjecia } from '@/wspolne/ui/PrzyciemnienieZdjecia';
import { SekcjaRozdzialow } from '@/wspolne/ui/SekcjaRozdzialow';
import { useTresciKontaktu } from './tresci';

type Ekspert = 'patryk' | 'mateusz' | 'bartek';

// Trzy klikalne karty ze zdjeciami; klikniecie otwiera kalendarz rezerwacji.
export function WyborEksperta() {
  const tresci = useTresciKontaktu().eksperci;
  const [ekspert, ustawianie_eksperta] = useState<Ekspert | null>(null);

  return (
    <SekcjaRozdzialow id="konsultacja" tlo="popiel" nadtytul={tresci.nadtytul} tytul={tresci.tytul}>
      <div className="grid grid-cols-3 gap-5">
        {ZESPOL.map((osoba) => (
          <button
            key={osoba.imie}
            type="button"
            onClick={() => ustawianie_eksperta(osoba.imie.toLowerCase() as Ekspert)}
            className={`relative block h-[440px] cursor-pointer overflow-hidden rounded-karta bg-zinc-900 text-left shadow-karta-na-bieli ${POWIEKSZANIE_PRZY_NAJECHANIU}`}
          >
            <Image src={osoba.zdjecie} alt={osoba.imie} fill sizes="33vw" className={`object-cover ${osoba.pozycja}`} />
            <PrzyciemnienieZdjecia lekkie />
            <span className="absolute inset-x-0 bottom-0 z-10 flex flex-wrap items-end justify-between gap-4 p-6 text-white">
              <span>
                <span className="block text-[24px] font-medium leading-tight">{osoba.imie}</span>
                <span className="block text-[15px] text-white/80">{tresci.role[osoba.imie as keyof typeof tresci.role]}</span>
                <span className="block text-[13px] text-white/70">{tresci.czas}</span>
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

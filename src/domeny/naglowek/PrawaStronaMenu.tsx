'use client';

import PrzelacznikJezyka from '@/wspolne/i18n/PrzelacznikJezyka';
import { Przycisk } from '@/wspolne/ui/Przycisk';
import { useTresciNaglowka } from './tresci';
import { ZnakLupy } from './ZnakiMenu';

export function PrawaStronaMenu({ otwieranieSzukania }: { otwieranieSzukania: () => void }) {
  const tresci = useTresciNaglowka();

  return (
    <div className="flex items-center justify-end gap-2">
      <button
        type="button"
        onClick={otwieranieSzukania}
        aria-label={tresci.szukaj}
        className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition-colors duration-300 hover:cursor-pointer hover:bg-marka-biel hover:text-marka-czern"
      >
        <ZnakLupy />
      </button>
      <div className="hidden lg:flex lg:items-center lg:gap-2">
        <PrzelacznikJezyka />
        <Przycisk href="/contact" kolor="bialy" wariant="pelny" rozmiar="maly" className="h-10">
          {tresci.rozmowa}
        </Przycisk>
      </div>
    </div>
  );
}

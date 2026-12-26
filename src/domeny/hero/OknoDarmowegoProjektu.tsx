'use client';

import { useCallback, useEffect, useState } from 'react';
import QuickLeadForm from '@/components/ui/QuickLeadForm';
import { useTelefon } from '@/wspolne/hooki/useTelefon';
import { OknoModalne } from '@/wspolne/ui/OknoModalne';
import { NaglowekFormularza } from './NaglowekFormularza';
import { TloZRealizacji } from './TloZRealizacji';
import { useTresciHero } from './tresci';

const ZDARZENIE_OTWARCIA = 'whiteslope:otworz-okno-darmowego-projektu';

export function otwieranie_okna_darmowego_projektu() {
  window.dispatchEvent(new Event(ZDARZENIE_OTWARCIA));
}

// Okno bezplatnej wizualizacji: formularz na bialym panelu, za nim rozmyte realizacje. Otwiera sie przyciskiem "Zobacz" z paska nad naglowkiem
// (otwieranie_okna_darmowego_projektu), zamyka X, klawiszem Esc albo klikniecie w tlo. Montowane raz, w naglowku, wiec dziala na kazdej podstronie.
export function OknoDarmowegoProjektu() {
  const t = useTresciHero();
  const telefon = useTelefon();
  const [otwarte, ustawianie_otwarcia] = useState(false);
  const zamykanie = useCallback(() => ustawianie_otwarcia(false), []);

  useEffect(() => {
    const otwieranie = () => ustawianie_otwarcia(true);
    window.addEventListener(ZDARZENIE_OTWARCIA, otwieranie);
    return () => window.removeEventListener(ZDARZENIE_OTWARCIA, otwieranie);
  }, []);

  return (
    <OknoModalne
      otwarte={otwarte}
      zamykanie={zamykanie}
      etykietaZamkniecia={t.okno.zamknij}
      idTytulu="okno-darmowego-projektu-tytul"
      klasyOkna="max-w-[560px]"
      przyciemnienie="isolate bg-black"
      tlo={<TloZRealizacji klasy="fixed inset-0 -z-10" />}
    >
      <div className="p-4 pt-12 sm:p-8 sm:pt-12">
        <div id="okno-darmowego-projektu-tytul" className="pr-10">
          <NaglowekFormularza />
        </div>
        <div className="mt-4 sm:mt-5">
          <QuickLeadForm pionowy bezRamki zwarty={telefon} />
        </div>
      </div>
    </OknoModalne>
  );
}

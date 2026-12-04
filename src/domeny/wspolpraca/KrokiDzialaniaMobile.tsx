'use client';

import { PrzelacznikPigulek } from '@/wspolne/ui/PrzelacznikPigulek';
import { SekcjaRozdzialow } from '@/wspolne/ui/SekcjaRozdzialow';
import { SzynaPrzewijana } from './SzynaPrzewijana';
import { useOfertaProcesu } from './useOfertaProcesu';

// Ta sama sekcja co na komputerze: przelacznik ze wszystkimi pozycjami widocznymi naraz (dwie kolumny)
// i kroki ulozone od gory do dolu. Bez przyciskow, zeby wykres zaczynal sie od razu.
export function KrokiDzialaniaMobile() {
  const { tytul, wybrana, ustawianie_wybranej, pozycje, hasla, opisy } = useOfertaProcesu();

  return (
    <SekcjaRozdzialow
      id="kroki"
      tlo="popiel"
      tytul={tytul}
      odstep="doLinii"
      podRamka={<SzynaPrzewijana key={wybrana} hasla={hasla} opisy={opisy} />}
    >
      <PrzelacznikPigulek
        wyglad="obrys"
        pozycje={pozycje}
        wybrana={wybrana}
        wybieranie={ustawianie_wybranej}
        className="grid! w-full! grid-cols-2 [&_button]:px-2! [&_button]:text-[14px]!"
      />
    </SekcjaRozdzialow>
  );
}

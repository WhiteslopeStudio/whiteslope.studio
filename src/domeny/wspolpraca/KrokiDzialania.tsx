'use client';

import { ParaPrzyciskow } from '@/wspolne/ui/ParaPrzyciskow';
import { PrzelacznikPigulek } from '@/wspolne/ui/PrzelacznikPigulek';
import { SekcjaRozdzialow } from '@/wspolne/ui/SekcjaRozdzialow';
import { SzynaProcesu } from './SzynaProcesu';
import { useOfertaProcesu } from './useOfertaProcesu';

// Proces pracy dla calej oferty (komputer): przelacznik i animowana linia z krotkimi haslami.
export function KrokiDzialania() {
  const { tytul, wybrana, ustawianie_wybranej, pozycje, hasla, opisy, przyciski } = useOfertaProcesu();

  return (
    <SekcjaRozdzialow
      id="kroki"
      tlo="popiel"
      tytul={tytul}
      odstep="doLinii"
      podRamka={<SzynaProcesu key={wybrana} hasla={hasla} opisy={opisy} />}
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <PrzelacznikPigulek wyglad="obrys" pozycje={pozycje} wybrana={wybrana} wybieranie={ustawianie_wybranej} />
        <ParaPrzyciskow {...przyciski} />
      </div>
    </SekcjaRozdzialow>
  );
}

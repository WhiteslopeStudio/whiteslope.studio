'use client';

import { useState } from 'react';
import { ParaPrzyciskow } from '@/wspolne/ui/ParaPrzyciskow';
import { PrzelacznikPigulek } from '@/wspolne/ui/PrzelacznikPigulek';
import { SekcjaRozdzialow } from '@/wspolne/ui/SekcjaRozdzialow';
import { OFERTA } from './dane';
import { SzynaProcesu } from './SzynaProcesu';
import { useTresciWspolpracy } from './tresci';

// Proces pracy dla calej oferty (komputer): przelacznik i animowana linia z krotkimi haslami.
export function KrokiDzialania() {
  const tresci = useTresciWspolpracy();
  const { kroki } = tresci;
  const [wybrana, ustawianie_wybranej] = useState<(typeof OFERTA)[number]['id']>('strony');
  const { cennik } = OFERTA.find((czesc) => czesc.id === wybrana)!;

  return (
    <SekcjaRozdzialow
      id="kroki"
      tlo="popiel"
      tytul={kroki.tytul}
      odstep="doLinii"
      podRamka={<SzynaProcesu key={wybrana} hasla={kroki.oferta[wybrana].hasla} opisy={kroki.oferta[wybrana].opisy} />}
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <PrzelacznikPigulek
          wyglad="obrys"
          pozycje={OFERTA.map(({ id }) => ({ id, nazwa: kroki.oferta[id].nazwa }))}
          wybrana={wybrana}
          wybieranie={ustawianie_wybranej}
        />
        <ParaPrzyciskow glowny={{ nazwa: tresci.przycisk, adres: '/contact' }} drugi={{ nazwa: kroki.cennik, adres: cennik }} />
      </div>
    </SekcjaRozdzialow>
  );
}

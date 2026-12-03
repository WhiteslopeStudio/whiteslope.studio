'use client';

import { useState } from 'react';
import { ParaPrzyciskow } from '@/wspolne/ui/ParaPrzyciskow';
import { SekcjaRozdzialow } from '@/wspolne/ui/SekcjaRozdzialow';
import { OFERTA } from './dane';
import { SzynaProcesu } from './SzynaProcesu';
import { useTresciWspolpracy } from './tresci';

// Proces pracy dla calej oferty (komputer): przelacznik i animowana linia z krotkimi haslami.
export function KrokiDzialania() {
  const tresci = useTresciWspolpracy();
  const { kroki } = tresci;
  const [wybrana, ustawianie_wybranej] = useState<(typeof OFERTA)[number]['id']>('strony');
  const { cennik, ikony } = OFERTA.find((czesc) => czesc.id === wybrana)!;

  return (
    <SekcjaRozdzialow
      id="kroki"
      tytul={kroki.tytul}
      odstep="doLinii"
      podRamka={<SzynaProcesu key={wybrana} hasla={kroki.oferta[wybrana].hasla} opisy={kroki.oferta[wybrana].opisy} ikony={ikony} />}
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {OFERTA.map(({ id }) => (
            <button
              key={id}
              type="button"
              aria-pressed={wybrana === id}
              onClick={() => ustawianie_wybranej(id)}
              className={`rounded-full border px-6 py-3 text-[15px] font-medium transition-colors ${wybrana === id ? 'border-zinc-950 bg-zinc-950 text-white' : 'border-zinc-300 bg-white text-zinc-950 hover:border-zinc-950'}`}
            >
              {kroki.oferta[id].nazwa}
            </button>
          ))}
        </div>
        <ParaPrzyciskow glowny={{ nazwa: tresci.przycisk, adres: '/contact' }} drugi={{ nazwa: kroki.cennik, adres: cennik }} />
      </div>
    </SekcjaRozdzialow>
  );
}

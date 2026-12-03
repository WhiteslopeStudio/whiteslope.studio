'use client';

import { RadarPartnerow } from '@/domeny/partnerzy/RadarPartnerow';
import { SekcjaRozdzialow } from '@/wspolne/ui/SekcjaRozdzialow';
import { useTresciKontaktu } from './tresci';

export function SekcjaZaufali() {
  const tresci = useTresciKontaktu().zaufali;
  return (
    <SekcjaRozdzialow id="zaufali" tlo="biale" nadtytul={tresci.nadtytul} tytul={tresci.tytul}>
      <div className="-mt-10 h-[460px]">
        <RadarPartnerow bezPanelu />
      </div>
    </SekcjaRozdzialow>
  );
}

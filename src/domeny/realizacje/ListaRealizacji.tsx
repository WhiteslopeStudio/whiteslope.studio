'use client';

import { ParaPrzyciskow } from '@/wspolne/ui/ParaPrzyciskow';
import { SekcjaRozdzialow } from '@/wspolne/ui/SekcjaRozdzialow';
import { REALIZACJE } from './dane';
import { KartaFilmu } from './KartaFilmu';
import { KartaStrony } from './KartaStrony';
import { useTresciRealizacji } from './tresci';

// Wspolna czesc wersji na komputer i telefon. Roznia sie tylko ulozeniem kart.
export function ListaRealizacji({ ukladKart, ukladKarty = '' }: { ukladKart: string; ukladKarty?: string }) {
  const tresci = useTresciRealizacji();

  return (
    <SekcjaRozdzialow id="realizacje" nadtytul={tresci.nadtytul} tytul={tresci.tytul} odstep="krotkiDol">
      <div className={ukladKart}>
        {REALIZACJE.map((realizacja, indeks) => (
          <div key={realizacja.id} className={ukladKarty}>
            {realizacja.rodzaj === 'film'
              ? <KartaFilmu realizacja={realizacja} indeks={indeks} />
              : <KartaStrony realizacja={realizacja} indeks={indeks} />}
          </div>
        ))}
      </div>
      <div className="mt-8 flex justify-center">
        <ParaPrzyciskow drugi={{ nazwa: tresci.wszystkie, adres: '/projects' }} />
      </div>
    </SekcjaRozdzialow>
  );
}

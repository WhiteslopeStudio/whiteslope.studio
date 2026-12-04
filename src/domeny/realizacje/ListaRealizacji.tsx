'use client';

import { ParaPrzyciskow } from '@/wspolne/ui/ParaPrzyciskow';
import { SekcjaRozdzialow } from '@/wspolne/ui/SekcjaRozdzialow';
import { TloSzaregoDolu } from '@/wspolne/ui/SzaryDol';
import { REALIZACJE } from './dane';
import { KartaFilmu } from './KartaFilmu';
import { KartaStrony } from './KartaStrony';
import { useTresciRealizacji } from './tresci';

// Wspolna czesc wersji na komputer i telefon. Roznia sie tylko ulozeniem kart.
export function ListaRealizacji({ ukladKart, ukladKarty = '', bezWejscia = false }: { ukladKart: string; ukladKarty?: string; bezWejscia?: boolean }) {
  const tresci = useTresciRealizacji();

  return (
    <SekcjaRozdzialow id="realizacje" nadtytul={tresci.nadtytul} tytul={tresci.tytul} odstep="krotkiDol" przycinana>
      <div className="relative">
        <TloSzaregoDolu />
        <div className={`relative ${ukladKart}`}>
          {REALIZACJE.map((realizacja, indeks) => (
            <div key={realizacja.id} className={ukladKarty}>
              {realizacja.rodzaj === 'film'
                ? <KartaFilmu realizacja={realizacja} indeks={indeks} bezWejscia={bezWejscia} />
                : <KartaStrony realizacja={realizacja} indeks={indeks} bezWejscia={bezWejscia} />}
            </div>
          ))}
        </div>
      </div>
      <div className="relative mt-12 flex justify-center">
        <ParaPrzyciskow drugi={{ nazwa: tresci.wszystkie, adres: '/projects' }} />
      </div>
    </SekcjaRozdzialow>
  );
}

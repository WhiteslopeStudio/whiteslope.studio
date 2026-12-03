'use client';

import NotaPrawna from '@/app/pricing/components/NotaPrawna';
import { HeroPodstrony } from '@/wspolne/ui/HeroPodstrony';
import { Przycisk } from '@/wspolne/ui/Przycisk';
import { DZIEDZINY, type Dziedzina } from './dane';
import { KalkulatorStrony } from './kalkulator/KalkulatorStrony';
import { ListaCen } from './ListaCen';
import { useTresciCennika } from './tresci';

// Cennik jednej dziedziny: naglowek, lista uslug z cenami i nota prawna.
export function CennikDziedziny({ slug }: { slug: Dziedzina['slug'] }) {
  const tresci = useTresciCennika();
  const dziedzina = DZIEDZINY.find((pozycja) => pozycja.slug === slug)!;
  const napisy = tresci.dziedziny[slug];

  const uslugi = dziedzina.uslugi.map((usluga, numer) => ({
    ...usluga,
    title: tresci.uslugi[slug][numer].tytul,
    description: tresci.uslugi[slug][numer].opis,
  }));

  return (
    <main className="min-h-screen bg-zinc-100">
      <HeroPodstrony
        rozmiar="maly"
        rozmyteTlo={dziedzina.naglowek}
        tytul={tresci.tytulDziedziny.replace('{nazwa}', napisy.nazwa)}
        opis={napisy.opis}
        przyciski={<Przycisk href="/pricing" kolor="bialy" wariant="obrys">{tresci.wszystkie}</Przycisk>}
      />
      <ListaCen id={dziedzina.kategoria} nadtytul={napisy.nazwa} href={dziedzina.usluga} uslugi={uslugi} {...tresci.uwagi[slug]} />
      {slug === 'strony' && <KalkulatorStrony />}
      <NotaPrawna />
    </main>
  );
}

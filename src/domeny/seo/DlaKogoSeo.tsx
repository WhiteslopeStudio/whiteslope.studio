'use client';

import { Etykieta } from '@/wspolne/ui/Etykieta';
import { ListaZnacznikow } from '@/wspolne/ui/ListaZnacznikow';
import { Sekcja } from '@/wspolne/ui/Sekcja';
import { PozycjaSiatki, SiatkaZLiniami } from '@/wspolne/ui/SiatkaZLiniami';
import { useTresciSeo } from './tresci';

// "Dla kogo i co robimy": trzy listy (poradnik jest dla, robimy, nie robimy) na jasnoszarym tle.
export function DlaKogoSeo() {
  const { dlaKogo } = useTresciSeo().wSkrocie;
  const listy = [
    { tytul: dlaKogo.dlaTytul, pozycje: dlaKogo.dla, znak: 'ptaszek' },
    { tytul: dlaKogo.robimyTytul, pozycje: dlaKogo.robimy, znak: 'ptaszek' },
    { tytul: dlaKogo.nieTytul, pozycje: dlaKogo.nie, znak: 'krzyzyk' },
  ] as const;

  return (
    <Sekcja
      tlo="szare"
      id="dla-kogo"
      className="scroll-mt-[90px] pt-0! md:pt-0!"
      rysunek={<div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_36%_34%_at_2%_96%,rgba(53,97,255,0.14),transparent_70%)]" />}
    >
      <div className="pb-6 md:pb-10">
        <Etykieta>{dlaKogo.tytul}</Etykieta>
        <SiatkaZLiniami kolumny="trzy" className="mt-10">
          {listy.map((lista) => (
            <PozycjaSiatki key={lista.tytul}>
              <h3 className="hero-mobile-h1 text-[20px] tracking-tight">{lista.tytul}</h3>
              <ListaZnacznikow
                pozycje={lista.pozycje}
                znak={lista.znak}
                kolorZnaku={lista.znak === 'ptaszek' ? 'text-marka-czern' : 'text-marka-czern/55'}
                tekst="text-[16px] leading-snug"
                className="mt-5 space-y-3.5"
              />
            </PozycjaSiatki>
          ))}
        </SiatkaZLiniami>
      </div>
    </Sekcja>
  );
}

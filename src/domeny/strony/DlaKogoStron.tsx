'use client';

import { Etykieta } from '@/wspolne/ui/Etykieta';
import { ListaZnacznikow } from '@/wspolne/ui/ListaZnacznikow';
import { Sekcja } from '@/wspolne/ui/Sekcja';
import { PozycjaSiatki, SiatkaZLiniami } from '@/wspolne/ui/SiatkaZLiniami';
import { SzkloRyflowane } from '@/wspolne/ui/SzkloRyflowane';
import { useTresciUslugiStron } from './tresciUslugiStron';

// "Dla kogo i co robimy": trzy listy (pracujemy dla, robimy, nie robimy) na tle z ryflowanego szkla (SzkloRyflowane).
// Szklo konczy sie twardym ciecciem (bez gradientu) na jasnoszarym tle sekcji ponizej (Sygnaly).
export function DlaKogoStron() {
  const { dlaKogo } = useTresciUslugiStron().wSkrocie;
  const listy = [
    { tytul: dlaKogo.dlaTytul, pozycje: dlaKogo.dla, znak: 'ptaszek' },
    { tytul: dlaKogo.robimyTytul, pozycje: dlaKogo.robimy, znak: 'ptaszek' },
    { tytul: dlaKogo.nieTytul, pozycje: dlaKogo.nie, znak: 'krzyzyk' },
  ] as const;

  return (
    <Sekcja rysunek={<SzkloRyflowane dol="szary" />}>
      <div className="pb-32 md:pb-60">
        <Etykieta ciemna>{dlaKogo.tytul}</Etykieta>
        <SiatkaZLiniami kolumny="trzy" className="mt-10">
          {listy.map((lista) => (
            <PozycjaSiatki key={lista.tytul} ciemna>
              <h3 className="hero-mobile-h1 text-[20px] tracking-tight">{lista.tytul}</h3>
              <ListaZnacznikow
                pozycje={lista.pozycje}
                znak={lista.znak}
                kolorZnaku={lista.znak === 'ptaszek' ? 'text-marka-biel' : 'text-marka-biel/60'}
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

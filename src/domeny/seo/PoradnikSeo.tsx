'use client';

import { PlytkaIkony, type NazwaIkony } from '@/wspolne/ui/IkonyLinii';
import { IlustracjaKroku } from './IlustracjeSeo';
import { ListaZnacznikow } from '@/wspolne/ui/ListaZnacznikow';
import { NaglowekRozdzielony } from '@/wspolne/ui/NaglowekRozdzielony';
import { Sekcja } from '@/wspolne/ui/Sekcja';
import { PozycjaSiatki, SiatkaZLiniami } from '@/wspolne/ui/SiatkaZLiniami';
import { RysunekSeo } from './RysunekSeo';
import { useTresciSeo } from './tresci';

// Poradnik: "Pierwszy krok: zaloz wizytowke" z trzema czesciami (kategorie i opis, opinie, zdjecia i godziny) na szarym tle, uklad jak "Co decyduje o wyniku" (Sygnaly).
// Kazdy krok: ikona i tytul, opis, lista "Zrob teraz" z ptaszkami i lista "Czego nie robic" z krzyzykami.
// Pod krokami pas z zasada spojnosci nazwy, adresu i telefonu (NAP), z przykladem dobrym i zlym.
export function PoradnikSeo() {
  const { poradnik } = useTresciSeo();
  const { nap } = poradnik;

  return (
    <Sekcja
      tlo="szare"
      id="poradnik"
      className="scroll-mt-[90px]"
      rysunek={
        <div aria-hidden="true" className="absolute right-0 top-[260px] hidden h-[560px] w-[50%] [mask-image:linear-gradient(to_bottom,black_30%,transparent)] md:block">
          <RysunekSeo rodzaj="mapa" className="text-marka-chaber/[0.75]" />
        </div>
      }
    >
      <NaglowekRozdzielony nadtytul={poradnik.nadtytul} tytul={poradnik.tytul} opis={poradnik.opis} />

      <SiatkaZLiniami kolumny="trzy" rama className="mt-14 md:mt-20">
        {poradnik.kroki.map((krok, numer) => (
          <PozycjaSiatki rama key={krok.tytul} tlo="bg-marka-biel">
            <IlustracjaKroku numer={numer} className="mb-6" />
            <div className="flex items-center gap-5 border-b border-marka-czern/15 pb-6">
              <PlytkaIkony nazwa={krok.ikona as NazwaIkony} />
              <h3 className="hero-mobile-h1 text-[clamp(20px,1.7vw,24px)] leading-[1.2] tracking-tight text-marka-czern text-balance">
                <span className="mr-2">{numer + 1}.</span>
                {krok.tytul}
              </h3>
            </div>
            <p className="mt-6 text-[15px] leading-relaxed text-marka-czern/70">{krok.opis}</p>

            <p className="mt-6 text-[14px] font-medium text-marka-czern/55">{poradnik.zrobTytul}</p>
            <ListaZnacznikow pozycje={krok.zrob} tekst="text-[14.5px] leading-snug" className="mt-3 space-y-2.5 text-marka-czern/85" />

            <p className="mt-6 text-[14px] font-medium text-marka-czern/55">{poradnik.nieTytul}</p>
            <ListaZnacznikow pozycje={krok.nie} znak="krzyzyk" tekst="text-[14.5px] leading-snug" className="mt-3 space-y-2.5 text-marka-czern/75" />
          </PozycjaSiatki>
        ))}
      </SiatkaZLiniami>

      <div className="mt-4 grid gap-6 border border-marka-czern/15 bg-marka-biel p-6 md:mt-5 md:grid-cols-12 md:gap-10 md:p-8">
        <div className="md:col-span-6">
          <h3 className="hero-mobile-h1 text-[clamp(20px,1.7vw,24px)] leading-[1.2] tracking-tight text-balance">{nap.tytul}</h3>
          <p className="mt-4 text-[15px] leading-relaxed text-marka-czern/70">{nap.opis}</p>
        </div>
        <div className="grid gap-4 md:col-span-6 md:grid-cols-2">
          <div className="border-l-[3px] border-marka-niebieski bg-zinc-100 p-5">
            <p className="text-[14px] font-medium text-marka-czern/55">{nap.dobrzeTytul}</p>
            <p className="mt-2 text-[15px] leading-snug">{nap.dobrze}</p>
          </div>
          <div className="border-l-[3px] border-zinc-400 bg-zinc-100 p-5">
            <p className="text-[14px] font-medium text-marka-czern/55">{nap.zleTytul}</p>
            <p className="mt-2 text-[15px] leading-snug">{nap.zle}</p>
          </div>
        </div>
      </div>
    </Sekcja>
  );
}

'use client';

import { NaglowekRozdzielony } from '@/wspolne/ui/NaglowekRozdzielony';
import { RysunekTla } from '@/wspolne/ui/RysunekTla';
import { Sekcja } from '@/wspolne/ui/Sekcja';
import { PozycjaSiatki, SiatkaZLiniami } from '@/wspolne/ui/SiatkaZLiniami';
import { WielkaLiczba } from '@/wspolne/ui/WielkaLiczba';
import { useTresciUslugiStron } from './tresciUslugiStron';

// Sekcja "W skrocie" pod hero: cztery fakty (cena, wycena, realizacja, wsparcie), kazdy jako duzy napis w jednej linii z krotkim opisem.
// Plaski uklad: kolumny dzieli cienka linia, w tle rysunek konstrukcyjny. Listy "dla kogo i co robimy" sa osobna sekcja (DlaKogoStron).
// Spis tresci to osobny pasek pod hero (SpisTresci).
export function WSkrocie() {
  const t = useTresciUslugiStron();
  const { fakty } = t.wSkrocie;

  return (
    <Sekcja
      rysunek={
        <div aria-hidden="true" className="absolute right-0 top-0 hidden h-[620px] w-[65%] [mask-image:linear-gradient(to_bottom,black_30%,transparent)] md:block">
          <RysunekTla rodzaj="plan" motyw="czern" zanik="lewo" className="text-marka-biel/[0.1]" />
        </div>
      }
    >
      <NaglowekRozdzielony ciemny nadtytul={t.wSkrocie.nadtytul} tytul={t.wSkrocie.tytul} />

      <SiatkaZLiniami kolumny={4} className="mt-14 md:mt-20">
        {fakty.map((fakt) => (
          <PozycjaSiatki key={fakt.nadtytul} ciemna>
            <WielkaLiczba plaska nadtytul={fakt.nadtytul} liczba={fakt.liczba} opis={fakt.opis} />
          </PozycjaSiatki>
        ))}
      </SiatkaZLiniami>
    </Sekcja>
  );
}

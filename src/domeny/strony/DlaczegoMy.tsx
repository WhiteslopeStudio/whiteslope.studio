'use client';

import { type NazwaIkony } from '@/wspolne/ui/IkonyLinii';
import { NaglowekRozdzielony } from '@/wspolne/ui/NaglowekRozdzielony';
import { RysunekTla } from '@/wspolne/ui/RysunekTla';
import { Sekcja } from '@/wspolne/ui/Sekcja';
import { ListaPowodowMobilna, ScenaPowodow } from './ScenaPowodow';
import { useTresciUslugiStron } from './tresciUslugiStron';

// Ikona na granatowej plytce (PlytkaIkony, jak w sekcjach wyzej) przy kazdym powodzie (klucz to "id" karty w JSON).
const IKONY: Record<string, NazwaIkony> = {
  wizualizacja: 'wizualizacja',
  platnosc: 'platnosc',
  marka: 'marka',
  ekipa: 'ekipa',
  kontakt: 'kontakt',
  useme: 'faktura',
};

// "Dlaczego Whiteslope": jasna sekcja (zeby po ciemnym "Dlaczego wlasnie teraz?" nie bylo dwoch czarnych plansz pod rzad); wysrodkowany naglowek, pod nim scena (ScenaPowodow): zdjecie Bartka i Patryka na srodku, po lewej trzy powody, po prawej trzy, z poziomymi liniami do niebieskich kropek na zdjeciu (od lg); na telefonie i tablecie najpierw lista powodow z ikonami na granatowych plytkach, a pod nia sama ramka. Ramka zdjecia jest cala w bialej sekcji (bez nachodzenia na kolejna); pod nia zaczyna sie jasna sekcja opinii.
export function DlaczegoMy() {
  const t = useTresciUslugiStron();

  return (
    <Sekcja
      tlo="biale"
      id="dlaczego"
      className="scroll-mt-[90px]"
      rysunek={
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 hidden h-[720px] [mask-image:linear-gradient(to_top,black_25%,transparent)] md:block">
          <RysunekTla rodzaj="plan" motyw="biel" zanik="lewo" className="text-marka-czern/[0.08]" />
        </div>
      }
    >
      <NaglowekRozdzielony uklad="srodek" nadtytul={t.dlaczego.nadtytul} tytul={t.dlaczego.tytul} opis={t.dlaczego.opis} />

      <div className="mt-14 md:mt-4">
        <ListaPowodowMobilna powody={t.dlaczego.karty} ikony={IKONY} />
        <ScenaPowodow powody={t.dlaczego.karty} zdjecie="/_resources/team/duo-biblioteka-kolor.webp" opisZdjecia={t.dlaczego.zdjecieOpis} />
      </div>
    </Sekcja>
  );
}

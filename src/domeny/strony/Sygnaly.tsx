'use client';

import { PlytkaIkony, type NazwaIkony } from '@/wspolne/ui/IkonyLinii';
import { ListaZnacznikow } from '@/wspolne/ui/ListaZnacznikow';
import { NaglowekRozdzielony } from '@/wspolne/ui/NaglowekRozdzielony';
import { RysunekTla } from '@/wspolne/ui/RysunekTla';
import { Sekcja } from '@/wspolne/ui/Sekcja';
import { PozycjaSiatki, SiatkaZLiniami } from '@/wspolne/ui/SiatkaZLiniami';
import { useTresciUslugiStron } from './tresciUslugiStron';

// Sekcja "Co decyduje o wyniku": naglowek z opisem z prawej, pod nim siatka 3 x 2 oddzielona cienkimi liniami.
// Kazda pozycja jest w prostokatnej ramce z cienkiej linii (bez tla) i ma ten sam uklad: ikona liniowa na granatowej plytce z tytulem po prawej, opis i lista ze znaczkami.
// Tlo sekcji stalowe (steel mist), karty perla, na nim wyrazniejszy rysunek przegladarek. Etykieta to odznaka ze szklem ryflowanym (kontrastowa do sekcji).
// Klucz "ilustracja" w JSON to nazwa ikony (IkonyLinii).
export function Sygnaly() {
  const t = useTresciUslugiStron();
  const { nadtytul, tytul, opis, wiersze } = t.sygnaly;

  return (
    <Sekcja
      tlo="szare"
      id="co-decyduje"
      rysunek={
        <div aria-hidden="true" className="absolute right-0 top-0 hidden h-[640px] w-[62%] [mask-image:linear-gradient(to_bottom,black_30%,transparent)] md:block">
          <RysunekTla motyw="biel" zanik="lewo" akcent className="text-marka-chaber/[0.5]" />
        </div>
      }
    >
      <NaglowekRozdzielony opisWRamce nadtytul={nadtytul} tytul={tytul} opis={opis} />

      <SiatkaZLiniami rama className="mt-14 md:mt-20">
        {wiersze.map((wiersz) => (
          <PozycjaSiatki rama key={wiersz.tytul}>
            <div className="flex items-center gap-5 border-b border-marka-czern/15 pb-6">
              <PlytkaIkony nazwa={wiersz.ilustracja as NazwaIkony} />
              <h3 className="hero-mobile-h1 text-[clamp(20px,1.7vw,24px)] leading-[1.2] tracking-tight text-marka-czern text-balance">{wiersz.tytul}</h3>
            </div>
            <p className="mt-6 text-[15px] leading-relaxed text-marka-czern/70">{wiersz.opis}</p>
            <ListaZnacznikow pozycje={wiersz.punkty} tekst="text-[14.5px] leading-snug" className="mt-auto space-y-2.5 pt-5 text-marka-czern/85" />
          </PozycjaSiatki>
        ))}
      </SiatkaZLiniami>
    </Sekcja>
  );
}

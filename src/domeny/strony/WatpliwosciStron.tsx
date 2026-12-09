'use client';

import { ListaZnacznikow } from '@/wspolne/ui/ListaZnacznikow';
import { NaglowekRozdzielony } from '@/wspolne/ui/NaglowekRozdzielony';
import { Sekcja } from '@/wspolne/ui/Sekcja';
import { useTresciUslugiStron } from './tresciUslugiStron';

// "Najczestsze watpliwosci": biala sekcja tuz pod pakietami (zastepuje dawna tabele porownawcza).
// Wszystko widoczne od razu, bez klikania: wysrodkowany naglowek, pod nim trzy kolumny (od lg w jednym rzedzie, od lewej do prawej; na telefonie jedna pod druga). Kazda kolumna to czarny pasek z numerem i pytaniem oraz biale pole z odpowiedziami (ptaszki). Kolumny stoja bez odstepow na wspolnej ramce.
// Odpowiedzi opieraja sie na faktach z oferty (wycena do 48 h, wizualizacja przy ofercie specjalnej, platnosc po realizacji, wsparcie po wdrozeniu); teksty w JSON ("watpliwosci").
export function WatpliwosciStron() {
  const { watpliwosci } = useTresciUslugiStron();

  return (
    <Sekcja tlo="biale" id="watpliwosci" className="scroll-mt-[90px] pt-0! md:pt-0!">
      <NaglowekRozdzielony uklad="srodek" nadtytul={watpliwosci.nadtytul} tytul={watpliwosci.tytul} opis={watpliwosci.opis} />
      <ol className="mt-14 grid gap-px border border-marka-czern/15 bg-marka-czern/15 md:mt-28 lg:grid-cols-3">
        {watpliwosci.rozmowy.map((pozycja, numer) => (
          <li key={pozycja.pytanie} className="flex flex-col bg-marka-biel">
            <div className="flex items-start gap-4 bg-marka-czern p-7 lg:min-h-28 text-marka-biel">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-marka-biel text-[16px] font-medium text-marka-czern">{numer + 1}</span>
              <h3 className="hero-mobile-h1 text-[clamp(18px,1.5vw,22px)] leading-[1.25] tracking-tight text-balance">{pozycja.pytanie}</h3>
            </div>
            <ListaZnacznikow pozycje={pozycja.odpowiedzi} tekst="text-[15px] leading-snug md:text-[16px]" className="space-y-3 p-7 text-marka-czern/75" />
          </li>
        ))}
      </ol>
    </Sekcja>
  );
}

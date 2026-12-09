'use client';

import { NaglowekRozdzielony } from '@/wspolne/ui/NaglowekRozdzielony';
import { Sekcja } from '@/wspolne/ui/Sekcja';
import { useTresciUslugiStron } from './tresciUslugiStron';

// "Najczestsze watpliwosci": biala sekcja tuz pod pakietami (zastepuje dawna tabele porownawcza).
// Pomysl: kazda watpliwosc to jeden wiersz "z watpliwosci w pewnosc". Po lewej granatowy kwadrat ze znakiem zapytania i pytanie, po prawej niebieski kwadrat z ptaszkiem i odpowiedzi,
// a miedzy nimi przerywana linia ze strzalka (od md). Wszystko widoczne od razu, bez klikania. Na telefonie pytanie i odpowiedzi sa jedno pod drugim, a linia biegnie pionowo.
// Odpowiedzi opieraja sie na faktach z oferty (wycena do 48 h, wizualizacja przy ofercie specjalnej, platnosc po realizacji, wsparcie po wdrozeniu); teksty w JSON ("watpliwosci").

function ZnakZapytania() {
  return (
    <span aria-hidden className="flex h-14 w-14 shrink-0 items-center justify-center bg-marka-granat">
      <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'white' }}>
        <path d="M8.5 9a3.5 3.5 0 1 1 5.2 3c-1 .6-1.7 1.3-1.7 2.5" />
        <circle cx="12" cy="18.4" r="0.6" fill="currentColor" />
      </svg>
    </span>
  );
}

function ZnakPtaszka() {
  return (
    <span aria-hidden className="flex h-14 w-14 shrink-0 items-center justify-center bg-marka-niebieski">
      <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" stroke="white">
        <path d="M5 12.5l4.5 4.5L19 7.5" />
      </svg>
    </span>
  );
}

function Przejscie() {
  return (
    <svg aria-hidden viewBox="0 0 120 24" className="hidden h-6 w-28 shrink-0 text-marka-czern/30 md:block" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
      <path d="M2 12h104" strokeDasharray="3 7" className="ruch-przebieg" />
      <path d="M100 5l11 7-11 7" />
    </svg>
  );
}

export function WatpliwosciStron() {
  const { watpliwosci } = useTresciUslugiStron();

  return (
    <Sekcja tlo="biale" id="watpliwosci" className="scroll-mt-[90px] pt-0! md:pt-0!">
      <NaglowekRozdzielony uklad="srodek" nadtytul={watpliwosci.nadtytul} tytul={watpliwosci.tytul} opis={watpliwosci.opis} />
      <ul className="mt-14 divide-y divide-marka-czern/15 border border-marka-czern/15 md:mt-28">
        {watpliwosci.rozmowy.map((pozycja) => (
          <li key={pozycja.pytanie} className="flex flex-col gap-7 p-7 md:flex-row md:items-center md:gap-8">
            <div className="flex items-center gap-5 md:w-[34%] md:shrink-0">
              <ZnakZapytania />
              <h3 className="hero-mobile-h1 text-[clamp(20px,1.7vw,24px)] leading-[1.2] tracking-tight text-balance">{pozycja.pytanie}</h3>
            </div>
            <Przejscie />
            <div className="flex items-center gap-5">
              <ZnakPtaszka />
              <ul className="space-y-2 text-[15px] leading-snug text-marka-czern/75 md:text-[16px]">
                {pozycja.odpowiedzi.map((odpowiedz) => (
                  <li key={odpowiedz}>{odpowiedz}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </Sekcja>
  );
}

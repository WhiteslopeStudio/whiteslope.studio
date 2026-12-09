'use client';

import { useState } from 'react';
import { PlytkaIkony, type NazwaIkony } from '@/wspolne/ui/IkonyLinii';
import { NaglowekRozdzielony } from '@/wspolne/ui/NaglowekRozdzielony';
import { Sekcja } from '@/wspolne/ui/Sekcja';
import { PozycjaSiatki, SiatkaZLiniami } from '@/wspolne/ui/SiatkaZLiniami';
import { useTresciUslugiStron } from './tresciUslugiStron';

const LICZBA_MIESIECY = 12;
const OPOZNIENIE_KOMORKI_MS = 35;

// "Dlaczego wlasnie teraz?": biala sekcja z wlasnym, interaktywnym kalendarzem (nie wzorowanym na zadnej innej stronie). Odwiedzajacy wybiera, od kiedy ma dzialac jego strona (od stycznia, kwietnia albo lipca),
// a dwanascie kwadratow-miesiecy 2027 zapala sie na niebiesko od wybranego miesiaca do konca roku; obok duza liczba miesiecy, w ktorych klienci moga go znalezc. Im wczesniej start, tym wiecej niebieskich kwadratow.
// Pod kalendarzem trzy powody w plaskich kolumnach rozdzielonych linia (SiatkaZLiniami). Teksty w JSON ("teraz"); kod rabatowy z pakiety.kod.kod w miejsce znacznika {kod}.
// Uklad: telefon najpierw (4 kolumny kwadratow x 3 rzedy), od md jeden rzad dwunastu kwadratow.
export function DlaczegoTeraz() {
  const t = useTresciUslugiStron();
  const { teraz } = t;
  const { widzet } = teraz;
  const kod = t.pakiety.kod.kod;
  const [wybrana, ustawWybrana] = useState(0);
  const poczatek = widzet.opcje[wybrana].od;
  const liczba_widocznych = LICZBA_MIESIECY - poczatek;

  return (
    <Sekcja tlo="biale" id="dlaczego-teraz" className="scroll-mt-[90px]">
      <NaglowekRozdzielony nadtytul={teraz.nadtytul} tytul={teraz.tytul} opis={teraz.opis} />

      <div className="mt-14 bg-zinc-100 p-7 md:mt-20 md:p-14">
        <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[16px] font-medium md:text-[18px]">{widzet.pytanie}</p>
            <div role="radiogroup" aria-label={widzet.pytanie} className="mt-5 flex flex-wrap gap-3">
              {widzet.opcje.map((opcja, numer) => (
                <button
                  key={opcja.etykieta}
                  type="button"
                  role="radio"
                  aria-checked={numer === wybrana}
                  onClick={() => ustawWybrana(numer)}
                  className={`h-12 rounded-full border px-6 text-[15px] font-medium transition-all duration-300 active:scale-95 ${numer === wybrana ? 'border-marka-niebieski bg-marka-niebieski text-marka-biel' : 'border-marka-czern/30 bg-marka-biel text-marka-czern hover:bg-zinc-200'}`}
                >
                  {opcja.etykieta}
                </button>
              ))}
            </div>
          </div>
          <p className="flex items-baseline gap-3" aria-live="polite">
            <span className="hero-mobile-h1 text-[72px] leading-none tracking-tight text-marka-niebieski md:text-[96px]">{liczba_widocznych}</span>
            <span className="max-w-[260px] text-[15px] leading-snug text-marka-czern/70">{widzet.wynik}</span>
          </p>
        </div>

        <ol className="mt-10 grid grid-cols-4 gap-px bg-marka-czern/15 md:grid-cols-12">
          {widzet.miesiace.map((miesiac, numer) => {
            const aktywny = numer >= poczatek;
            return (
              <li
                key={miesiac}
                className={`flex h-20 items-end p-3 text-[13px] font-medium uppercase tracking-[0.04em] transition-colors duration-300 md:h-28 ${aktywny ? 'bg-marka-niebieski text-marka-biel' : 'bg-marka-biel text-marka-czern/40'}`}
                style={{ transitionDelay: `${numer * OPOZNIENIE_KOMORKI_MS}ms` }}
              >
                {miesiac}
              </li>
            );
          })}
        </ol>
        <p className="mt-4 text-[13px] text-marka-czern/50">{widzet.rok}</p>
      </div>

      <SiatkaZLiniami kolumny="trzy" className="mt-14 md:mt-20">
        {teraz.powody.map((powod) => (
          <PozycjaSiatki key={powod.tytul}>
            <PlytkaIkony nazwa={powod.ikona as NazwaIkony} />
            <h3 className="hero-mobile-h1 mt-7 text-[clamp(20px,1.7vw,24px)] leading-[1.2] tracking-tight text-balance">{powod.tytul}</h3>
            {powod.akapity.map((akapit) => (
              <p key={akapit} className="mt-4 text-[15px] leading-relaxed text-marka-czern/70">{akapit.replace('{kod}', kod)}</p>
            ))}
          </PozycjaSiatki>
        ))}
      </SiatkaZLiniami>
    </Sekcja>
  );
}

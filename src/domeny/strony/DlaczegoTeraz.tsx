'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { rozpoznawanie_jezyka } from '@/wspolne/i18n/jezyki';
import { PlytkaIkony, type NazwaIkony } from '@/wspolne/ui/IkonyLinii';
import { NaglowekRozdzielony } from '@/wspolne/ui/NaglowekRozdzielony';
import { Przycisk } from '@/wspolne/ui/Przycisk';
import { Sekcja } from '@/wspolne/ui/Sekcja';
import { PozycjaSiatki, SiatkaZLiniami } from '@/wspolne/ui/SiatkaZLiniami';
import { budowanie_miesiecy, budowanie_zakresu } from './kalendarzStartu';
import { useTresciUslugiStron } from './tresciUslugiStron';

const OPOZNIENIE_KOMORKI_MS = 35;
// Nieaktywne opcje na ciemnej sekcji: ciemnoszare pigulki z cienka obwodka, zeby jedyna jasna byla zaznaczona (niebieska).
const NIEAKTYWNA_PIGULKA = 'bg-[#1F2228]! border-marka-biel/15! text-zinc-300! shadow-none! hover:bg-[#2A2E36]! hover:text-marka-biel!';

// Forma rzeczownika wg liczby (1 miesiac, 2-4 miesiace, 5+ miesiecy); forma 'wiele' obejmuje tez 12-14 i 0.
const wybieranie_formy = (n: number, formy: string[]) => {
  if (n === 1) return formy[0];
  const reszta10 = n % 10;
  const reszta100 = n % 100;
  return reszta10 >= 2 && reszta10 <= 4 && (reszta100 < 12 || reszta100 > 14) ? formy[1] : formy[2];
};

// "Dlaczego wlasnie teraz?": ciemna sekcja (czarna, plynnie po czarnym bloku zespolu nad nia) z wlasnym, interaktywnym kalendarzem (nie wzorowanym na zadnej innej stronie). Odwiedzajacy wybiera, od kiedy ma dzialac jego strona (od teraz, stycznia, kwietnia albo lipca; domyslnie zaznaczone od kwietnia),
// a kwadraty-miesiace (13 kolejnych miesiecy liczonych z dzisiejszej daty, bez recznych aktualizacji; patrz kalendarzStartu.ts) zapalaja sie na niebiesko od wybranego miesiaca do konca roku; obok duza liczba miesiecy, w ktorych klienci moga go znalezc. Im wczesniej start, tym wiecej niebieskich kwadratow; miesiace przed startem (stracone) sa karminowe, a pod liczba stoi zdanie o stracie ("N miesiecy bez klientow z sieci. Czas to pieniadz.").
// Pod kalendarzem trzy powody w plaskich kolumnach rozdzielonych linia (SiatkaZLiniami). Teksty w JSON ("teraz"); kod rabatowy z pakiety.kod.kod w miejsce znacznika {kod}.
// Opcje startu to ten sam przycisk CTA co w pakietach (Przycisk rozmiar maly jak w hero: wybrana pelna, pozostale obrysowe).
// Uklad: telefon najpierw (4 kolumny kwadratow x 3 rzedy), od md jeden rzad trzynastu kwadratow.
export function DlaczegoTeraz() {
  const t = useTresciUslugiStron();
  const { teraz } = t;
  const { widzet } = teraz;
  const kod = t.pakiety.kod.kod;
  const jezyk = rozpoznawanie_jezyka(usePathname());
  const [miesiace] = useState(() => budowanie_miesiecy(new Date(), jezyk));
  const [wybrana, ustawWybrana] = useState(2);
  const poczatek = widzet.opcje[wybrana].od;
  const liczba_widocznych = miesiace.length - poczatek;
  const tekst_straty = poczatek === 0 ? widzet.bezStraty : widzet.strata.replace('{n}', String(poczatek)).replace('{miesiecy}', wybieranie_formy(poczatek, widzet.miesiac));

  return (
    <Sekcja tlo="czarne" id="dlaczego-teraz" className="scroll-mt-[90px] md:pt-0! pt-0!">
      <NaglowekRozdzielony ciemny nadtytul={teraz.nadtytul} tytul={teraz.tytul} opis={teraz.opis} />

      <div className="mt-14 border border-marka-biel/20 bg-marka-biel/[0.06] p-7 md:mt-20 md:p-14">
        <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
          <div>
            <h3 className="hero-mobile-h1 max-w-[560px] text-[clamp(26px,2.6vw,38px)] leading-[1.15] tracking-tight text-balance">{widzet.pytanie}</h3>
            <div role="radiogroup" aria-label={widzet.pytanie} className="mt-7 flex flex-wrap gap-3">
              {widzet.opcje.map((opcja, numer) => (
                <Przycisk
                  key={opcja.od}
                  rola="radio"
                  rozmiar="maly"
                  zaznaczony={numer === wybrana}
                  wariant={numer === wybrana ? 'pelny' : 'obrys'}
                  className={numer === wybrana ? '' : NIEAKTYWNA_PIGULKA}
                  onClick={() => ustawWybrana(numer)}
                >
                  {opcja.etykieta ?? widzet.odMiesiaca.replace('{miesiac}', miesiace[opcja.od].dopelniacz)}
                </Przycisk>
              ))}
            </div>
          </div>
          <p className="flex items-baseline gap-3" aria-live="polite">
            <span className="hero-mobile-h1 text-[72px] leading-none tracking-tight text-marka-niebieski md:text-[96px]">{liczba_widocznych}</span>
            <span className="max-w-[260px] text-[15px] leading-snug text-marka-biel/70">{widzet.wynik}</span>
          </p>
        </div>
        <p
          className={`mt-7 flex w-full items-center gap-3 px-4 py-3 text-[15px] font-medium leading-snug transition-colors duration-300 md:text-[17px] ${poczatek === 0 ? 'bg-emerald-400/15 text-emerald-300' : 'border border-[#5C2323] bg-marka-pomarancz/20 text-[#ff9aae]'}`}
          aria-live="polite"
        >
          <svg aria-hidden viewBox="0 0 20 20" className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="10" cy="10" r="8.5" />
            {poczatek === 0 ? <path d="M6 10.4 8.8 13 14 7.4" /> : <path d="M10 5.8v5M10 14.1v.1" />}
          </svg>
          {tekst_straty}
        </p>

        <ol className="mt-5 grid grid-cols-4 gap-px bg-marka-biel/20 md:grid-cols-13">
          {miesiace.map((miesiac, numer) => {
            const aktywny = numer >= poczatek;
            return (
              <li
                key={`${miesiac.rok}-${miesiac.numer}`}
                className={`flex h-20 items-end p-3 text-[13px] font-medium uppercase tracking-[0.04em] transition-colors duration-300 md:h-28 ${aktywny ? 'bg-marka-niebieski text-marka-biel' : 'bg-marka-czern text-[#6B7280]'}`}
                style={{ transitionDelay: `${numer * OPOZNIENIE_KOMORKI_MS}ms` }}
              >
                {miesiac.skrot}
              </li>
            );
          })}
        </ol>
        <p className="mt-4 text-[13px] text-marka-biel/50">{budowanie_zakresu(miesiace)}</p>
      </div>

      <SiatkaZLiniami kolumny="trzy" className="mt-14 md:mt-20">
        {teraz.powody.map((powod) => (
          <PozycjaSiatki ciemna key={powod.tytul}>
            <PlytkaIkony nazwa={powod.ikona as NazwaIkony} tlo="biale" />
            <h3 className="hero-mobile-h1 mt-7 text-[clamp(20px,1.7vw,24px)] leading-[1.2] tracking-tight text-balance">{powod.tytul}</h3>
            {powod.akapity.map((akapit) => (
              <p key={akapit} className="mt-4 text-[15px] leading-relaxed text-marka-biel/70">{akapit.replace('{kod}', kod)}</p>
            ))}
          </PozycjaSiatki>
        ))}
      </SiatkaZLiniami>
    </Sekcja>
  );
}

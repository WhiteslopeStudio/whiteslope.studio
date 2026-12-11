'use client';

import { NaglowekRozdzielony } from '@/wspolne/ui/NaglowekRozdzielony';
import { Sekcja } from '@/wspolne/ui/Sekcja';
import { IlustracjaPodstawy } from './IlustracjePodstaw';
import { RysunekSeo } from './RysunekSeo';
import { useTresciSeo } from './tresci';

// Osiem podstaw SEO strony internetowej (nie tylko wizytowki): numerowane pola w siatce, kazde z krotka czynnoscia "Sprawdz".
// Czarne tlo z rysunkiem wynikow wyszukiwania, w odroznieniu od mapy w poradniku wizytowki.
export function PodstawySeo() {
  const { podstawy } = useTresciSeo();

  return (
    <Sekcja
      tlo="czarne"
      id="seo-strony"
      className="scroll-mt-[90px]"
      rysunek={
        <div aria-hidden="true" className="absolute right-0 top-[330px] hidden h-[480px] w-[52%] text-marka-biel/[0.28] [mask-image:linear-gradient(to_bottom,black_30%,transparent)] md:block">
          <RysunekSeo rodzaj="wyniki" />
        </div>
      }
    >
      <NaglowekRozdzielony ciemny nadtytul={podstawy.nadtytul} tytul={podstawy.tytul} opis={podstawy.opis} />

      <ol className="relative mt-14 grid gap-px border border-marka-biel/20 bg-marka-biel/20 md:mt-20 md:grid-cols-2 xl:grid-cols-4">
        {podstawy.zasady.map((zasada, numer) => (
          <li key={zasada.tytul} className="relative flex flex-col bg-marka-biel text-marka-czern">
            <span className="absolute left-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-marka-czern text-[16px] font-medium leading-none text-marka-biel">{numer + 1}</span>
            <IlustracjaPodstawy numer={numer} />
            <div className="flex flex-1 flex-col p-7">
              <h3 className="hero-mobile-h1 text-[20px] leading-tight tracking-tight md:text-[24px]">{zasada.tytul}</h3>
              <p className="mb-6 mt-3 text-[15px] leading-relaxed text-marka-czern/70">{zasada.opis}</p>
              <p className="mt-auto border-t border-marka-czern/15 pt-4 text-[14px] leading-snug text-marka-czern/85">
                <span className="mr-1.5 font-medium text-marka-pomarancz">{podstawy.sprawdzEtykieta}:</span>
                {zasada.sprawdz}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Sekcja>
  );
}

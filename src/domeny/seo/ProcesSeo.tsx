'use client';

import { IlustracjaEtapu } from '@/domeny/strony/IlustracjeEtapow';
import { ZespolPodProcesem } from '@/domeny/strony/ZespolPodProcesem';
import { NaglowekRozdzielony } from '@/wspolne/ui/NaglowekRozdzielony';
import { Sekcja } from '@/wspolne/ui/Sekcja';
import { SzkloRyflowane } from '@/wspolne/ui/SzkloRyflowane';
import { RysunekSeo } from './RysunekSeo';
import { useTresciSeo } from './tresci';

// Wspolpraca w czterech etapach: ten sam uklad co "Jak wyglada wspolpraca" na stronie "Strony internetowe" (ProcesStron), czyli czern z ryflowanym szklem,
// rysunek drogi, kwadraty z ilustracjami etapow i zespol pod spodem (ZespolPodProcesem, te same zdjecia i dane).
// Ilustracje etapow sa wspolne ze stronami: numery 1 (formularz), 2 (wycena), 5 (SEO, wyniki wyszukiwania) i 6 (start i wsparcie).
// Ostatni kwadrat jest niebieski, tak jak tam.
const NUMERY_ILUSTRACJI = [1, 2, 5, 6] as const;

export function ProcesSeo() {
  const { proces } = useTresciSeo();
  const ostatni = proces.etapy.length - 1;

  return (
    <Sekcja
      id="proces"
      className="scroll-mt-[90px] md:py-28!"
      rysunek={
        <>
          <SzkloRyflowane dol="brak" />
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-gradient-to-b from-transparent to-marka-czern md:h-[480px]" />
          <div aria-hidden="true" className="absolute right-0 top-0 hidden h-[520px] w-[58%] [mask-image:linear-gradient(to_bottom,black_40%,transparent)] md:block">
            <RysunekSeo rodzaj="mapa" className="text-marka-biel/[0.22]" />
          </div>
        </>
      }
    >
      <NaglowekRozdzielony ciemny nadtytul={proces.nadtytul} tytul={proces.tytul} className="relative" />

      <ol className="relative mt-14 grid gap-px border border-marka-biel/20 bg-marka-biel/20 md:mt-28 md:grid-cols-2 xl:grid-cols-4">
        {proces.etapy.map((etap, numer) => {
          const zamykajacy = numer === ostatni;
          return (
            <li key={etap.tytul} className={`relative flex flex-col ${zamykajacy ? 'bg-marka-niebieski text-marka-biel' : 'bg-marka-biel text-marka-czern'}`}>
              <span className="absolute left-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-marka-czern text-[16px] font-medium leading-none text-marka-biel">{numer + 1}</span>
              <div className={`relative flex h-56 items-center justify-center overflow-hidden ${zamykajacy ? 'bg-marka-biel/10' : 'bg-gradient-to-b from-marka-mgielka-jasna/60 to-marka-biel'}`}>
                <IlustracjaEtapu numer={NUMERY_ILUSTRACJI[numer]} className="h-full w-full" />
              </div>
              <div className="flex flex-1 flex-col p-7">
                <h3 className="hero-mobile-h1 text-[20px] leading-tight tracking-tight md:text-[24px]">{etap.tytul}</h3>
                <p className={`mt-3 text-[15px] leading-relaxed ${zamykajacy ? 'text-marka-biel/85' : 'text-marka-czern/70'}`}>{etap.opis}</p>
              </div>
            </li>
          );
        })}
      </ol>

      <ZespolPodProcesem />
    </Sekcja>
  );
}

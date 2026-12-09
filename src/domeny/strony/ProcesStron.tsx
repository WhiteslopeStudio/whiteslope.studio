'use client';

import { IlustracjaEtapu, czy_etap_ma_ilustracje } from './IlustracjeEtapow';
import { RysunekDrogi } from './RysunekDrogi';
import { NaglowekRozdzielony } from '@/wspolne/ui/NaglowekRozdzielony';
import { Sekcja } from '@/wspolne/ui/Sekcja';
import { SzkloRyflowane } from '@/wspolne/ui/SzkloRyflowane';
import { useTresciUslugiStron } from './tresciUslugiStron';
import { ZespolPodProcesem } from './ZespolPodProcesem';

// "Jak wyglada wspolpraca": ciemna sekcja jak pierwsze sekcje pod hero (czern z ryflowanym szklem, SzkloRyflowane) i wlasny rysunek drogi z przystankami (RysunekDrogi, tylko tu). Film z tej sekcji usuniety
// (jest o skutecznych stronach, nie o procesie). Pod naglowkiem siatka 3 x 2 kwadratow-etapow bez odstepow, rozdzielonych cienka linia (gap-px na tle linii).
// Kazdy kwadrat: u gory pole na ilustracje etapu (IlustracjaEtapu; bez niej duzy numer), pod nim tytul i opis; numer 1-6 (bez zera) to czarny okragly znaczek z bialym numerem w lewym gornym rogu karty. Ostatni kwadrat jest niebieski. Pod siatka zespol (ZespolPodProcesem): trzy duze zdjecia obok siebie i napis w czwartej kolumnie.
// Odstepy w wielokrotnosciach modulu 28 px (p-7, mt-14, md:mt-28).
export function ProcesStron() {
  const { proces } = useTresciUslugiStron();
  const ostatni = proces.etapy.length - 1;

  return (
    <Sekcja
      id="proces"
      className="scroll-mt-[90px] md:py-28!"
      rysunek={
        <>
          <SzkloRyflowane dol="brak" /><div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-gradient-to-b from-transparent to-marka-czern md:h-[480px]" />
          <div aria-hidden="true" className="absolute right-0 top-0 hidden h-[520px] w-[58%] [mask-image:linear-gradient(to_bottom,black_40%,transparent)] md:block">
            <RysunekDrogi className="text-marka-biel/[0.22]" />
          </div>
        </>
      }
    >
      <NaglowekRozdzielony ciemny nadtytul={proces.nadtytul} tytul={proces.tytul} opis={proces.opis} className="relative" />

      <ol className="relative mt-14 grid gap-px border border-marka-biel/20 bg-marka-biel/20 md:mt-28 md:grid-cols-2 lg:grid-cols-3">
        {proces.etapy.map((etap, numer) => {
          const zamykajacy = numer === ostatni;
          const ma_ilustracje = czy_etap_ma_ilustracje(numer + 1);
          return (
            <li key={etap.tytul} className={`relative flex flex-col transition-colors duration-200 ${zamykajacy ? 'bg-marka-niebieski text-marka-biel' : 'bg-marka-biel text-marka-czern'}`}>
              <span className="absolute left-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-marka-czern text-[16px] font-medium leading-none text-marka-biel">{numer + 1}</span>
              <div className={`relative flex h-56 items-center justify-center overflow-hidden ${zamykajacy ? 'bg-marka-biel/10' : 'bg-gradient-to-b from-marka-mgielka-jasna/60 to-marka-biel'}`}>
                {ma_ilustracje && <IlustracjaEtapu numer={numer + 1} className="h-full w-full" />}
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

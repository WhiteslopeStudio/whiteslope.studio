'use client';

import Link from 'next/link';
import { ListaZnacznikow } from '@/wspolne/ui/ListaZnacznikow';
import { NaglowekRozdzielony } from '@/wspolne/ui/NaglowekRozdzielony';
import { Sekcja } from '@/wspolne/ui/Sekcja';
import { IlustracjaAi } from './IlustracjeAi';
import { IlustracjaKroku } from './IlustracjeSeo';
import { IlustracjaPodstawy } from './IlustracjePodstaw';
import { RysunekSeo } from './RysunekSeo';
import { useTresciSeo } from './tresci';

// Oferta "zrobimy to za Ciebie": trzy karty (wizytowka Google, SEO strony, widocznosc w AI) bez cen, na czarnym tle (sekcja `czarne`, bez gradientu). Karta: rysunek u gory (te same, co w poradniku), szare pole z tytulem i opisem, biale wiersze z zakresem prac i niebieski pasek z przejsciem do wyceny; pod kartami pas "wszystkie trzy na raz".
const RYSUNKI = [
  (tlo: 'szare') => <IlustracjaKroku numer={0} tlo={tlo} />,
  (tlo: 'szare') => <IlustracjaPodstawy numer={1} tlo={tlo} />,
  (tlo: 'szare') => <IlustracjaAi numer={5} tlo={tlo} />,
] as const;

// Strzalka w prawo na kwadratowych paskach przejscia do wyceny.
function StrzalkaPrawo() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6 shrink-0 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12h17m-6-6 6 6-6 6" />
    </svg>
  );
}

export function UslugaSeo() {
  const { usluga } = useTresciSeo();

  return (
    <Sekcja
      tlo="czarne"
      id="usluga"
      className="scroll-mt-[90px]"
      rysunek={
        <>
          <div aria-hidden="true" className="absolute right-0 top-[260px] hidden h-[560px] w-[50%] [mask-image:linear-gradient(to_bottom,black_30%,transparent)] md:block">
            <RysunekSeo rodzaj="mapa" className="text-marka-biel/[0.12]" />
          </div>
        </>
      }
    >
      <NaglowekRozdzielony ciemny nadtytul={usluga.nadtytul} tytul={usluga.tytul} opis={usluga.opis} />

      <div className="mt-14 grid gap-4 md:mt-20 md:grid-cols-3">
        {usluga.karty.map((karta, numer) => (
          <article key={karta.tytul} className="flex flex-col overflow-hidden bg-zinc-100 text-marka-czern">
            {RYSUNKI[numer]('szare')}
            <div className="flex flex-1 flex-col p-6 md:p-8">
              <h3 className="hero-mobile-h1 text-[clamp(22px,1.9vw,28px)] leading-[1.15] tracking-tight text-balance">{karta.tytul}</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-marka-czern/75">{karta.opis}</p>
              <ul className="mt-6 space-y-2">
                {karta.punkty.map((punkt) => (
                  <li key={punkt} className="bg-marka-biel px-4 py-3">
                    <ListaZnacznikow pozycje={[punkt]} tekst="text-[14.5px] leading-snug" className="text-marka-czern/85" />
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href="/contact#contact-form"
              className="group flex items-center justify-between bg-marka-niebieski px-6 py-5 text-[14px] font-medium uppercase tracking-wide text-marka-biel transition-colors duration-300 hover:bg-marka-chaber md:px-8"
            >
              {usluga.przycisk}
              <StrzalkaPrawo />
            </Link>
          </article>
        ))}
      </div>

      <div className="mt-4 grid items-center gap-6 bg-marka-niebieski p-6 text-marka-biel md:grid-cols-12 md:gap-10 md:p-8">
        <div className="md:col-span-8">
          <p className="mb-3 text-[13px] font-medium uppercase tracking-wide text-marka-biel/75">{usluga.pakiet.etykieta}</p>
          <h3 className="hero-mobile-h1 text-[clamp(22px,1.9vw,28px)] leading-[1.15] tracking-tight">{usluga.pakiet.tytul}</h3>
          <p className="mt-3 max-w-[720px] text-[16px] leading-relaxed text-marka-biel/85">{usluga.pakiet.opis}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {usluga.karty.map((karta) => (
              <li key={karta.tytul} className="rounded-full border border-marka-biel/40 px-4 py-1.5 text-[14px]">{karta.tytul}</li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-4 md:flex md:justify-end">
          <Link
            href="/contact#contact-form"
            className="group flex items-center justify-between gap-6 bg-marka-biel px-6 py-5 text-[14px] font-medium uppercase tracking-wide text-marka-czern transition-colors duration-300 hover:bg-zinc-100 md:px-8"
          >
            {usluga.pakiet.przycisk}
            <StrzalkaPrawo />
          </Link>
        </div>
      </div>

      <div className="mt-10 max-w-[720px]">
        <p className="hero-mobile-h1 text-[20px] tracking-tight">{usluga.wycena}</p>
        <p className="mt-2 text-[15px] leading-relaxed text-marka-biel/70">{usluga.uwaga}</p>
      </div>
    </Sekcja>
  );
}

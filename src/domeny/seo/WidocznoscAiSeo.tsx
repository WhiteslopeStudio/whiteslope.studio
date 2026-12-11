'use client';

import { NaglowekRozdzielony } from '@/wspolne/ui/NaglowekRozdzielony';
import { Przycisk } from '@/wspolne/ui/Przycisk';
import { Sekcja } from '@/wspolne/ui/Sekcja';
import { PozycjaSiatki, SiatkaZLiniami } from '@/wspolne/ui/SiatkaZLiniami';
import { IlustracjaAi } from './IlustracjeAi';
import { useTresciSeo } from './tresci';

// Trzeci krok poradnika: widocznosc w odpowiedziach AI (ChatGPT, Gemini, Perplexity, Tryb AI w Google).
// Trzy czesci na jasnoszarym tle: czym rozni sie SEO, AEO i GEO (duze skroty w jednej ramce), sześć sygnalow, ktore pomagaja firmie
// pojawic sie w odpowiedziach AI (karty jak w poradniku wizytowki), oraz prosty test do wykonania samodzielnie.
export function WidocznoscAiSeo() {
  const { ai } = useTresciSeo();

  return (
    <Sekcja tlo="szare" id="widocznosc-ai" className="scroll-mt-[90px]">
      <NaglowekRozdzielony nadtytul={ai.nadtytul} tytul={ai.tytul} opis={ai.opis} />

      <h3 className="hero-mobile-h1 mt-14 text-[clamp(22px,2vw,28px)] leading-[1.2] tracking-tight md:mt-20">{ai.rozroznienie.tytul}</h3>
      <ul className="mt-6 grid gap-px border border-marka-czern/15 bg-marka-czern/15 md:grid-cols-3">
        {ai.rozroznienie.pozycje.map((pozycja) => (
          <li key={pozycja.skrot} className="flex flex-col bg-marka-biel p-6 md:p-8">
            <p className="hero-mobile-h1 text-[clamp(56px,7vw,104px)] leading-none tracking-tight text-marka-niebieski">{pozycja.skrot}</p>
            <p className="mt-4 text-[13px] font-medium uppercase tracking-wide text-marka-czern/55">{pozycja.rozwiniecie}</p>
            <p className="mt-3 text-[18px] font-medium leading-snug text-marka-czern">{pozycja.nazwa}</p>
            <p className="mt-3 text-[16px] leading-relaxed text-marka-czern/80">{pozycja.opis}</p>
            <div className="mt-auto pt-6">
              <p className="border-t border-marka-czern/15 pt-4 text-[14px] leading-snug text-marka-czern/85">
                <span className="mr-1.5 font-medium text-marka-pomarancz">{ai.rozroznienie.celEtykieta}:</span>
                {pozycja.cel}
              </p>
            </div>
          </li>
        ))}
      </ul>

      <h3 className="hero-mobile-h1 mt-14 text-[clamp(22px,2vw,28px)] leading-[1.2] tracking-tight md:mt-20">{ai.sygnaly.tytul}</h3>
      <SiatkaZLiniami kolumny="trzy" rama className="mt-6">
        {ai.sygnaly.pozycje.map((sygnal, numer) => (
          <PozycjaSiatki rama key={sygnal.tytul} tlo="bg-marka-biel">
            <IlustracjaAi numer={numer} />
            <h4 className="hero-mobile-h1 mt-6 text-[clamp(20px,1.7vw,24px)] leading-[1.2] tracking-tight text-balance">{sygnal.tytul}</h4>
            <p className="mt-3 text-[15px] leading-relaxed text-marka-czern/70">{sygnal.opis}</p>
            <div className="mt-auto pt-6">
              <p className="border-t border-marka-czern/15 pt-4 text-[14px] leading-snug text-marka-czern/85">
                <span className="mr-1.5 font-medium text-marka-pomarancz">{ai.sygnaly.sprawdzEtykieta}:</span>
                {sygnal.sprawdz}
              </p>
            </div>
          </PozycjaSiatki>
        ))}
      </SiatkaZLiniami>

      <div className="mt-4 grid gap-8 border border-marka-czern/15 bg-marka-biel p-6 md:mt-5 md:grid-cols-12 md:gap-10 md:p-10">
        <div className="md:col-span-5">
          <h3 className="hero-mobile-h1 text-[clamp(22px,2vw,28px)] leading-[1.2] tracking-tight text-balance">{ai.test.tytul}</h3>
          <p className="mt-4 text-[15px] leading-relaxed text-marka-czern/70">{ai.test.opis}</p>
          <p className="mt-8 border-l-[3px] border-marka-niebieski bg-zinc-100 p-5 text-[15px] leading-snug">{ai.test.uwaga}</p>
          <div className="mt-6">
            <Przycisk href="/contact#contact-form" kolor="czarny" rozmiar="maly">{ai.test.przycisk}</Przycisk>
          </div>
        </div>
        <ol className="md:col-span-6 md:col-start-7">
          {ai.test.kroki.map((krok, numer) => (
            <li key={krok} className="flex items-start gap-5 border-b border-marka-czern/15 py-6 first:pt-0 last:border-b-0 last:pb-0">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-marka-czern text-[16px] font-medium leading-none text-marka-biel">{numer + 1}</span>
              <p className="pt-1 text-[16px] leading-relaxed text-marka-czern/85">{krok}</p>
            </li>
          ))}
        </ol>
      </div>
    </Sekcja>
  );
}

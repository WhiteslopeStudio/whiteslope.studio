'use client';

import { NaglowekRozdzielony } from '@/wspolne/ui/NaglowekRozdzielony';
import { RysunekTla } from '@/wspolne/ui/RysunekTla';
import { Sekcja } from '@/wspolne/ui/Sekcja';
import { PozycjaSiatki, SiatkaZLiniami } from '@/wspolne/ui/SiatkaZLiniami';
import { WielkaLiczba } from '@/wspolne/ui/WielkaLiczba';
import { useTresciSeo } from './tresci';

// "W skrocie" podstrony SEO: trzy fakty w siatce z cienkimi liniami na jasnoszarym tle, uklad jak na stronie "Strony internetowe" (WSkrocie).
export function WSkrocieSeo() {
  const t = useTresciSeo();

  return (
    <Sekcja
      tlo="szare"
      id="w-skrocie"
      className="scroll-mt-[90px]"
      rysunek={
        <>
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_38%_30%_at_96%_4%,rgba(53,97,255,0.16),transparent_70%)]" />
          <div aria-hidden="true" className="absolute right-0 top-0 hidden h-[620px] w-[65%] [mask-image:linear-gradient(to_bottom,black_30%,transparent)] md:block">
          <RysunekTla rodzaj="plan" motyw="biel" zanik="lewo" className="text-marka-czern/[0.08]" />
        </div>
        </>
      }
    >
      <NaglowekRozdzielony nadtytul={t.wSkrocie.nadtytul} tytul={t.wSkrocie.tytul} />

      <SiatkaZLiniami kolumny="trzy" className="mt-14 md:mt-20">
        {t.wSkrocie.fakty.map((fakt) => (
          <PozycjaSiatki key={fakt.nadtytul}>
            <WielkaLiczba plaska nadtytul={fakt.nadtytul} liczba={fakt.liczba} opis={fakt.opis} />
          </PozycjaSiatki>
        ))}
      </SiatkaZLiniami>
    </Sekcja>
  );
}

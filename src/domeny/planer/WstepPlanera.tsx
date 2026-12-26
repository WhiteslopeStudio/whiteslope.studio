"use client";

import { NaglowekSekcji } from "@/wspolne/ui/Sekcja";
import { OdslonaZMaski } from "@/wspolne/ui/OdslonaZMaski";
import { useTresciPlanera } from "./tresci";
import { ZnakKrokuPlanera } from "./ZnakiWstepu";

// Opis planera na jasnym tle, pod niskim hero: nagłówek w rozmiarach z podstron, czerwona karta dla osób bez czasu,
// trzy kroki korzystania (bez kafelków, na liniach).
export function WstepPlanera() {
  const t = useTresciPlanera();

  return (
    <section className="bg-white pb-12 pt-12 text-zinc-950 md:pb-20 md:pt-20">
      <div className="mx-auto flex w-full max-w-[1640px] flex-col gap-12 px-6 md:gap-16 md:px-12">
        <div className="flex flex-col gap-8 md:gap-10">
          <OdslonaZMaski>
            <NaglowekSekcji
              jakoH1
              szeroki
              bezOdstepu
              nadtytul={t.hero.nadtytul}
              tytul={<span className="uppercase">{t.wstep.naglowek}</span>}
            />
          </OdslonaZMaski>
          <OdslonaZMaski opoznienie={300} czas={1200}>
            <div className="flex max-w-[760px] flex-col gap-3 rounded-karta border border-[#ecd3d8] bg-[#faf1f3] p-6 text-zinc-900 md:p-8">
              <h2 className="hero-mobile-h1 text-[20px] leading-tight md:text-[22px]">
                {t.wstep.czasTytul}
              </h2>
              <p className="text-[16px] leading-relaxed text-zinc-700 md:text-[17px]">
                {t.wstep.czasOpis}
              </p>
            </div>
          </OdslonaZMaski>
        </div>

        <div>
          <OdslonaZMaski className="mb-6">
            <h2 className="hero-mobile-h1 text-[20px] leading-tight md:text-[22px]">
              {t.wstep.krokTytul}
            </h2>
          </OdslonaZMaski>
          <ol className="grid gap-8 md:grid-cols-3 md:gap-10">
            {t.wstep.kroki.map((krok, numer) => (
              <OdslonaZMaski
                jako="li"
                key={krok.tytul}
                opoznienie={numer * 150}
                czas={1200}
              >
                <div className="flex flex-col gap-3 border-t-2 border-marka-czern pt-5">
                  <div className="flex items-center justify-between">
                    <span className="hero-mobile-h1 text-[44px] leading-none text-[#c9788a]">
                      {numer + 1}
                    </span>
                    <ZnakKrokuPlanera
                      numer={numer}
                      className="h-9 w-9 text-marka-czern"
                    />
                  </div>
                  <p className="hero-mobile-h1 text-[20px] leading-tight">
                    {krok.tytul}
                  </p>
                  <p className="text-[15px] leading-relaxed text-zinc-600">
                    {krok.opis}
                  </p>
                </div>
              </OdslonaZMaski>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

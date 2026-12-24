'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { HeroPodstrony } from '@/wspolne/ui/HeroPodstrony';
import { KartaRozdzialu } from '@/wspolne/ui/KartaRozdzialu';
import { Przycisk } from '@/wspolne/ui/Przycisk';
import { RozmyteTlo } from '@/wspolne/ui/RozmyteTlo';
import { budowanie_adresu_dziedziny, DZIEDZINY, obliczanie_ceny_od } from './dane';
import { KALKULATOR_WIDOCZNY } from './kalkulator/dane';
import { LogoDzialuNaKarcie } from './LogoDzialuNaKarcie';
import { OpisCennika } from './OpisCennika';
import { TloDziedziny } from './TloDziedziny';
import { useTresciCennika } from './tresci';

// Strona cennika na komputerze: naglowek i kafelki dziedzin. Ceny sa na osobnych stronach.
export function WyborDziedziny() {
  const tresci = useTresciCennika();
  const router = useRouter();

  // Dawne odnosniki w rodzaju /pricing#category-... prowadza do strony dziedziny.
  useEffect(() => {
    if (window.innerWidth < 768) return;
    const kotwica = decodeURIComponent(window.location.hash.slice(1));
    const dziedzina = DZIEDZINY.find((pozycja) => pozycja.kategoria === kotwica);
    if (dziedzina) router.replace(budowanie_adresu_dziedziny(dziedzina.slug));
  }, [router]);

  return (
    <>
      <div className="relative isolate overflow-hidden bg-marka-biel">
        <RozmyteTlo zdjecie="/_resources/cennik/tlo-wyboru.webp" filtrZbedny ruch jasne />
        <HeroPodstrony rozmiar="maly" tlo="przezroczyste" tytul={tresci.tytul} opis={tresci.wstep_seo} drobnyOpis />
        <section className="w-full">
          <div className="mx-auto w-full max-w-[1640px] px-6 md:px-12">
            <div className="grid gap-5 lg:grid-cols-3">
              {DZIEDZINY.map((dziedzina, indeks) => {
                const napisy = tresci.dziedziny[dziedzina.slug];
                const cena = String(obliczanie_ceny_od(dziedzina.uslugi)).replace(/\B(?=(\d{3})+$)/g, '\u00a0');
                return (
                  <KartaRozdzialu
                    key={dziedzina.slug}
                    indeks={indeks}
                    adres={budowanie_adresu_dziedziny(dziedzina.slug)}
                    wNowejKarcie={false}
                    logo={<LogoDzialuNaKarcie logo={dziedzina.logo} />}
                    nazwa={tresci.cenaOd.replace('{kwota}', cena)}
                    etykieta={tresci.netto}
                    haslo={tresci.tytulDziedziny.replace('{nazwa}', napisy.nazwa)}
                    opis={napisy.opis}
                    dzialanie={tresci.zobacz}
                    odznaki={dziedzina.slug === 'strony' && KALKULATOR_WIDOCZNY ? [tresci.odznakaKalkulatora] : undefined}
                    className="min-h-[430px] shadow-karta-mocny md:min-h-[600px] lg:min-h-[660px]"
                    tlo={<TloDziedziny {...dziedzina.tlo} />}
                  />
                );
              })}
            </div>
            {/* rowny odstep nad i pod: przycisk stoi w polowie miedzy kafelkami a koncem sekcji */}
            <div className="flex justify-center py-16">
              <Przycisk href="/contact" kolor="czarny" strzalka>{tresci.rozmowa}</Przycisk>
            </div>
          </div>
        </section>
      </div>
      <OpisCennika />
    </>
  );
}

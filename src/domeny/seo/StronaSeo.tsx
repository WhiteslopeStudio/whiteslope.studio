'use client';

import BriefSection from '@/components/sections/BriefSection';
import LogoTicker from '@/components/sections/LogoTicker';
import LazyMount from '@/components/ui/LazyMount';
import { FAQSection } from '@/domeny/faq/SekcjaFaq';
import { KaruzelaOpinii } from '@/domeny/opinie/KaruzelaOpinii';
import { formatowanie_daty } from '@/domeny/strony/dane';
import { rozpoznawanie_jezyka } from '@/wspolne/i18n/jezyki';
import { HeroMobilnyPodstrony } from '@/domeny/hero/HeroMobilnyPodstrony';
import { HeroPodstrony } from '@/wspolne/ui/HeroPodstrony';
import { Przycisk } from '@/wspolne/ui/Przycisk';
import { SpisTresci } from '@/wspolne/ui/SpisTresci';
import { Wskazowka } from '@/wspolne/ui/Wskazowka';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { DATA_AKTUALIZACJI, IKONY_PRZERYWNIKOW, POLOZENIA_TLA_PRZERYWNIKOW, POKAZUJ_PRODUKT_PORADNIKA, TLO_PRZERYWNIKOW } from './dane';
import { DlaKogoSeo } from './DlaKogoSeo';
import { PoradnikSeo } from './PoradnikSeo';
import { PodstawySeo } from './PodstawySeo';
import { KolorowanieGoogle } from './KolorowanieGoogle';
import { ProcesSeo } from './ProcesSeo';
import { ProduktPoradnika } from './ProduktPoradnika';
import { UslugaSeo } from './UslugaSeo';
import { WidocznoscAiSeo } from './WidocznoscAiSeo';
import { WSkrocieSeo } from './WSkrocieSeo';
import { useTresciSeo } from './tresci';

// Podstrona "SEO i widocznosc w Google" (/pricing/seo, /en/pricing/seo). Uklad jak "Strony internetowe", ale tresc to poradnik:
// hero (sredni) -> spis tresci -> logotypy i W skrocie -> dla kogo -> poradnik w 3 krokach -> sprzedaz poradnika "Wizytowka Google w jeden wieczor"
// -> usluga "zrobimy to za Ciebie" -> proces -> opinie -> brief -> FAQ. Miedzy sekcjami krotkie przerywniki z poradami (Wskazowka).
// Kupno poradnika jest po tym, jak czytelnik pozna trzy kroki; kto woli, przechodzi do wyceny uslugi.
export function StronaSeo() {
  const t = useTresciSeo();
  const jezyk = rozpoznawanie_jezyka(usePathname());
  const przerywnik = (numer: number) => {
    const { tytul, opis } = t.przerywniki[numer - 1];
    const etykieta = t.ciekawostka.replace('{numer}', String(numer)).replace('{lacznie}', String(t.przerywniki.length));
    return <Wskazowka etykieta={etykieta} tytul={tytul} opis={opis} ikona={IKONY_PRZERYWNIKOW[numer - 1]} zdjecie={TLO_PRZERYWNIKOW} polozenieY={POLOZENIA_TLA_PRZERYWNIKOW[numer - 1]} />;
  };

  return (
    <main data-spis className="min-h-screen bg-black">
      <KolorowanieGoogle />
      <HeroMobilnyPodstrony
        tlo={
          <div aria-hidden="true" className="absolute inset-0 z-0 overflow-hidden bg-linear-to-b from-[#82a2d4] to-[#6a7fbb]">
            <Image src="/_resources/seo/seo-hero.webp" alt="" fill priority sizes="100vw" className="object-cover" />
          </div>
        }
        tytul={t.hero.tytul}
        opis={t.hero.opis}
        glowny={{ href: '#poradnik', tekst: t.hero.przyciskGlowny }}
        drugi={{ href: '/contact#contact-form', tekst: t.hero.przyciskDrugi }}
      />
      <div className="hidden md:block">
      <HeroPodstrony
        rozmiar="wysoki"
        rysunek={
          <>
            <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden bg-linear-to-b from-[#82a2d4] to-[#6a7fbb]">
              <div className="absolute left-0 top-0 h-[62%] w-full [mask-image:linear-gradient(to_bottom,black_65%,transparent)] md:inset-0 md:h-full md:w-full md:[mask-image:none]">
                <Image src="/_resources/seo/seo-hero.webp" alt="" fill priority sizes="100vw" className="object-cover" />
              </div>
            </div>
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-black/75 via-black/25 to-transparent md:bg-linear-to-r md:from-black/55 md:via-black/10 md:to-transparent md:via-[50%]" />
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-linear-to-b from-transparent to-marka-czern" />
          </>
        }
        nadtytul={t.hero.nadtytul}
        tytul={t.hero.tytul}
        opis={t.hero.opis}
        przyciski={
          <>
            <Przycisk href="#poradnik" kolor="bialy" rozmiar="maly" strzalka>{t.hero.przyciskGlowny}</Przycisk>
            <Przycisk href="/contact#contact-form" kolor="bialy" wariant="obrys" rozmiar="maly">{t.hero.przyciskDrugi}</Przycisk>
          </>
        }
      />
      </div>
      <SpisTresci
        tytul={t.spis.tytul}
        pozycje={t.spis.pozycje.filter((pozycja) => POKAZUJ_PRODUKT_PORADNIKA || pozycja.id !== 'jeden-wieczor')}
        dopisek={<>{t.spis.aktualizacja}: <time dateTime={DATA_AKTUALIZACJI}>{formatowanie_daty(DATA_AKTUALIZACJI, jezyk)}</time></>}
      />
      <div className="hidden md:block"><LogoTicker jasny szare /></div>
      <WSkrocieSeo />
      <DlaKogoSeo />
      {przerywnik(1)}
      <PoradnikSeo />
      {przerywnik(2)}
      <PodstawySeo />
      <WidocznoscAiSeo />
      {POKAZUJ_PRODUKT_PORADNIKA && <ProduktPoradnika />}
      {przerywnik(3)}
      <UslugaSeo />
      <ProcesSeo />
      {przerywnik(4)}
      <div id="opinie" className="scroll-mt-[90px]">
        <LazyMount><KaruzelaOpinii naglowek={t.opinie} /><LogoTicker jasny /></LazyMount>
      </div>
      <div id="kontakt" className="scroll-mt-[90px]">
        <LazyMount><BriefSection jasne tytulSekcji={t.kontakt.tytul} /></LazyMount>
      </div>
      <FAQSection naglowek={{ tytul: t.faq.tytul, opis: t.faq.opis }} pytania={t.faq.pytania.filter((pytanie) => POKAZUJ_PRODUKT_PORADNIKA || pytanie.id !== 'poradnik')} />
    </main>
  );
}

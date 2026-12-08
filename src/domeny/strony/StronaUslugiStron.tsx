'use client';

import { FAQSection } from '@/domeny/faq/SekcjaFaq';
import { budowanie_pakietow_kalkulatora, KALKULATOR_WIDOCZNY } from '@/domeny/cennik/kalkulator/dane';
import { FilmOWspolpracy } from '@/domeny/wspolpraca/FilmOWspolpracy';
import ProcesWspolpracy from '@/domeny/wspolpraca/ProcesWspolpracy';
import BriefSection from '@/components/sections/BriefSection';
import LogoTicker from '@/components/sections/LogoTicker';
import Reviews from '@/components/sections/Reviews';
import ReviewsMobile from '@/components/sections/ReviewsMobile';
import ZespolPasek from '@/components/sections/ZespolPasek';
import LazyMount from '@/components/ui/LazyMount';
import type { ServicePackage } from '@/lib/types';
import { rozpoznawanie_jezyka } from '@/wspolne/i18n/jezyki';
import { useTelefon } from '@/wspolne/hooki/useTelefon';
import { SpisTresci } from '@/wspolne/ui/SpisTresci';
import { usePathname } from 'next/navigation';
import { DATA_AKTUALIZACJI, formatowanie_daty } from './dane';
import { DlaczegoMy } from './DlaczegoMy';
import { DlaKogoStron } from './DlaKogoStron';
import { HeroUslugiStron } from './HeroUslugiStron';
import { PakietyStron } from './PakietyStron';
import { RealizacjeStron } from './RealizacjeStron';
import { Sygnaly } from './Sygnaly';
import { WSkrocie } from './WSkrocie';
import { useTresciUslugiStron } from './tresciUslugiStron';

// Podstrona uslugi "Strony internetowe" (/pricing/website). Plan historii: docs/PLAN_STRONY_USLUGI_STRON.md.
// Kolejnosc i kolory sekcji (przejscie z czerni na jasne jest twarde, bez mgielki). Styl plaski, rysunkowy (Etap 132):
// hero (zdjecia, gradient do czerni) -> spis tresci (przyklejony pasek) -> logotypy i W skrocie (czern, kolumny z liniami)
// -> dla kogo i co robimy (czern z ryflowanym szklem, na dole jasnieje do bieli) -> co decyduje o wyniku (biel, siatka 3 x 2 z ikonami) -> pakiety i kalkulator (biel,
// jasnoniebieskie plaskie karty) -> film i proces (szary) -> dlaczego my (czern, zdjecia i siatka z ikonami)
// -> opinie (biel), realizacje (jasnoniebieski panel z rysunkiem) -> zespol, brief i FAQ (czern).
// Naglowki opinii, realizacji i zespolu sa wlasne dla tej strony (inne niz na stronie glownej).
// Pakiety pochodza z lib/data (SERVICE_PACKAGES), zeby cena byla w jednym miejscu.
export function StronaUslugiStron({ pakiety }: { pakiety: ServicePackage[] }) {
  const t = useTresciUslugiStron();
  const telefon = useTelefon();
  const jezyk = rozpoznawanie_jezyka(usePathname());
  const { spis } = t.wSkrocie;
  const pozycje_spisu = spis.pozycje.filter((pozycja) => pozycja.id !== 'kalkulator' || KALKULATOR_WIDOCZNY);

  return (
    <main data-spis className="min-h-screen bg-black">
      <div id={t.formularz.id} className="scroll-mt-[90px]">
        <HeroUslugiStron />
      </div>
      <SpisTresci
        tytul={spis.tytul}
        pozycje={pozycje_spisu}
        dopisek={<>{spis.aktualizacja}: <time dateTime={DATA_AKTUALIZACJI}>{formatowanie_daty(DATA_AKTUALIZACJI, jezyk)}</time></>}
      />
      <LogoTicker />
      <WSkrocie />
      <DlaKogoStron />
      <Sygnaly />
      <PakietyStron pakiety={pakiety} pakietyKalkulatora={budowanie_pakietow_kalkulatora(pakiety)} />
      <ProcesWspolpracy id="proces" tresci={t.proces} przed={<FilmOWspolpracy className="mb-14 md:mb-20" />} className="pb-16 pt-0 md:pb-24 md:pt-0" />
      <DlaczegoMy />
      <LazyMount>{telefon ? <ReviewsMobile tytul={t.opinie.tytul} /> : <Reviews naglowek={t.opinie} dodatkowaGoraPx={51} />}</LazyMount>
      <LazyMount><RealizacjeStron /></LazyMount>
      <LazyMount><ZespolPasek wlasne={t.zespol} /></LazyMount>
      <LazyMount><BriefSection /></LazyMount>
      <FAQSection naglowek={{ tytul: t.faq.tytul, opis: t.faq.opis }} pytania={t.faq.pytania} />
    </main>
  );
}

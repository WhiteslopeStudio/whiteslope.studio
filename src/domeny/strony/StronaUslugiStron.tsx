'use client';

import { FAQSection } from '@/domeny/faq/SekcjaFaq';
import BriefSection from '@/components/sections/BriefSection';
import LogoTicker from '@/components/sections/LogoTicker';
import { KaruzelaOpinii } from '@/domeny/opinie/KaruzelaOpinii';
import LazyMount from '@/components/ui/LazyMount';
import type { ServicePackage } from '@/lib/types';
import { rozpoznawanie_jezyka } from '@/wspolne/i18n/jezyki';
import { SpisTresci } from '@/wspolne/ui/SpisTresci';
import { usePathname } from 'next/navigation';
import { DATA_AKTUALIZACJI, formatowanie_daty } from './dane';
import { DlaczegoMy } from './DlaczegoMy';
import { DlaczegoTeraz } from './DlaczegoTeraz';
import { DlaKogoStron } from './DlaKogoStron';
import { HeroUslugiStron, type TekstHeroUslugiStron } from './HeroUslugiStron';
import { OknoOddzwonienia } from './OknoOddzwonienia';
import { PakietyStron } from './PakietyStron';
import { ProcesStron } from './ProcesStron';
import { RealizacjeStron } from './RealizacjeStron';
import { Sygnaly } from './Sygnaly';
import { WatpliwosciStron } from './WatpliwosciStron';
import { WSkrocie } from './WSkrocie';
import { useTresciUslugiStron } from './tresciUslugiStron';

// Podstrona uslugi "Strony internetowe" (/pricing/website). Plan historii: docs/PLAN_STRONY_USLUGI_STRON.md.
// Kolejnosc i kolory sekcji (przejscie z czerni na jasne jest twarde, bez mgielki). Styl plaski, rysunkowy (Etap 132):
// hero (zdjecia, gradient do czerni) -> spis tresci (przyklejony pasek) -> logotypy i W skrocie (czern, kolumny z liniami)
// -> dla kogo i co robimy (czern z ryflowanym szklem, na dole jasnieje do bieli) -> co decyduje o wyniku (biel, siatka 3 x 2 z ikonami) -> pakiety, pas do kalkulatora w cenniku i kod rabatowy (biel,
// jasnoniebieskie plaskie karty) -> najczestsze watpliwosci (biel, zamiast dawnej tabeli porownawczej) -> proces (czern z ryflowanym szklem) i dlaczego wlasnie teraz (biel) -> dlaczego my (czern, zdjecia i siatka z ikonami)
// -> opinie (biel), realizacje (jasnoniebieski panel z rysunkiem) -> brief i FAQ (czern).
// Naglowki opinii i realizacji sa wlasne dla tej strony (inne niz na stronie glownej).
// Pakiety pochodza z lib/data (SERVICE_PACKAGES), zeby cena byla w jednym miejscu.
// Dla stron miast (/pricing/website/<miasto>) "miasto" podmienia tekst hero i dodaje na poczatek FAQ pytanie o to miasto.
export type DaneMiastaStrony = { hero: TekstHeroUslugiStron; pytanie: { id: string; question: string; answer: string } };

export function StronaUslugiStron({ pakiety, miasto }: { pakiety: ServicePackage[]; miasto?: DaneMiastaStrony }) {
  const t = useTresciUslugiStron();
  const jezyk = rozpoznawanie_jezyka(usePathname());
  const { spis } = t.wSkrocie;

  return (
    <main data-spis className="min-h-screen bg-black">
      <div id={t.formularz.id} className="scroll-mt-[90px]">
        <HeroUslugiStron tekst={miasto?.hero} />
      </div>
      <SpisTresci
        tytul={spis.tytul}
        pozycje={spis.pozycje}
        dopisek={<>{spis.aktualizacja}: <time dateTime={DATA_AKTUALIZACJI}>{formatowanie_daty(DATA_AKTUALIZACJI, jezyk)}</time></>}
      />
      <div className="hidden md:block"><LogoTicker /></div>
      <WSkrocie />
      <DlaKogoStron />
      <Sygnaly />
      <PakietyStron pakiety={pakiety} />
      <WatpliwosciStron />
      <ProcesStron />
      <DlaczegoTeraz />
      <DlaczegoMy />
      <LazyMount><KaruzelaOpinii naglowek={t.opinie} /><LogoTicker jasny /></LazyMount>
      <LazyMount><RealizacjeStron /></LazyMount>
      <LazyMount><BriefSection /></LazyMount>
      <FAQSection naglowek={{ tytul: t.faq.tytul, opis: t.faq.opis }} pytania={miasto ? [miasto.pytanie, ...t.faq.pytania] : t.faq.pytania} />
      <OknoOddzwonienia />
    </main>
  );
}

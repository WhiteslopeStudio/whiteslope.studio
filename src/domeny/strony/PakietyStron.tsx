'use client';

import { KALKULATOR_WIDOCZNY, skracanie_czasu, type PakietKalkulatora } from '@/domeny/cennik/kalkulator/dane';
import { KalkulatorStronyPanel } from '@/domeny/cennik/kalkulator/KalkulatorStrony';
import type { ServicePackage } from '@/lib/types';
import { PlytkaIkony, type NazwaIkony } from '@/wspolne/ui/IkonyLinii';
import { ListaZnacznikow } from '@/wspolne/ui/ListaZnacznikow';
import { NaglowekRozdzielony } from '@/wspolne/ui/NaglowekRozdzielony';
import { NachodzaceKsztalty } from '@/wspolne/ui/NachodzaceKsztalty';
import { Przycisk } from '@/wspolne/ui/Przycisk';
import { Sekcja } from '@/wspolne/ui/Sekcja';
import { SiatkaZLiniami } from '@/wspolne/ui/SiatkaZLiniami';
import { ZnakZegara } from '@/wspolne/ui/ZnakiInterfejsu';
import { czy_cecha_podstron, odczytywanie_skrotu_podstron } from './porownaniePakietow';
import { TabelaPakietow } from './TabelaPakietow';
import { useTresciUslugiStron } from './tresciUslugiStron';

// Kolejne pakiety "rosna": jedna strona, kilka podstron, portal. Cienkie ikony pokazuja to bez slow.
const IKONY_PAKIETOW: NazwaIkony[] = ['pakietJedna', 'pakietFirma', 'pakietPortal'];

// Pakiety z cenami w rownym rzedzie, w tym samym plaskim stylu co sekcja "Co decyduje o wyniku": biale tlo, ramki z cienkiej
// linii, ikona liniowa na plytce obok nazwy, nad opisem czerwona ramka. Pod nimi cechy wspolne wszystkim pakietom i kalkulator
// liczony od tych samych pakietow. Karta pokazuje pelna liste cech pakietu (liczba podstron jest w plakietce na gorze). Bez cieni.
export function PakietyStron({ pakiety, pakietyKalkulatora }: { pakiety: ServicePackage[]; pakietyKalkulatora: PakietKalkulatora[] }) {
  const t = useTresciUslugiStron();
  const wspolne = pakiety[0]?.features.filter((cecha) => pakiety.every((pakiet) => pakiet.features.includes(cecha))) ?? [];
  const pokaz_kalkulator = KALKULATOR_WIDOCZNY && pakietyKalkulatora.length > 0;

  return (
    <Sekcja tlo="biale" id="pakiety" className="scroll-mt-[90px]" rysunek={<NachodzaceKsztalty />}>
      <NaglowekRozdzielony opisWRamce nadtytul={t.pakiety.nadtytul} tytul={t.pakiety.tytul} opis={t.pakiety.opis} />

      <SiatkaZLiniami kolumny="trzy" rama className="mt-14 items-stretch md:mt-20">
        {pakiety.map((pakiet, numer) => (
          <li key={pakiet.id} className="flex flex-col border border-marka-czern/30 bg-marka-biel transition-transform duration-200 hover:scale-[1.02]">
            <div className="flex items-center bg-marka-czern p-6 text-marka-biel md:min-h-[140px] md:p-8">
              <div className="flex items-center gap-5">
                <PlytkaIkony nazwa={IKONY_PAKIETOW[numer % IKONY_PAKIETOW.length]} className="border border-marka-biel/30" />
                <div>
                  <h3 className="hero-mobile-h1 text-[clamp(20px,1.7vw,24px)] leading-[1.2] tracking-tight text-balance">{pakiet.name}</h3>
                  <p className="mt-1.5 text-[12px] font-medium uppercase leading-none text-marka-biel/60">{odczytywanie_skrotu_podstron(pakiet)}</p>
                </div>
              </div>
            </div>
            <div className="border-b border-marka-czern/10 bg-marka-biel p-6 md:min-h-[216px] md:px-8 md:py-7">
              <p className="hero-mobile-h1 text-[34px] leading-none tracking-tight">{pakiet.price}</p>
              <p className="mt-3 text-[15px] leading-relaxed text-marka-czern/70">{pakiet.description}</p>
              <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-zinc-100 px-3.5 py-2 text-[14px] text-marka-czern/70">
                <ZnakZegara className="h-4 w-4" />
                {t.pakiety.czas}: {skracanie_czasu(pakiet.timeline)} ({t.pakiety.orientacyjnie})
              </p>
            </div>
            <div className="flex flex-1 flex-col p-6 md:p-8">
              <p className="text-[14px] text-marka-czern/60">{t.pakiety.zakres}</p>
              <ListaZnacznikow
                pozycje={pakiet.features.filter((cecha) => !wspolne.includes(cecha) && !czy_cecha_podstron(cecha))}
                tekst="text-[14.5px] leading-snug"
                className="mb-6 mt-3 space-y-2.5"
              />
              <div className="mt-auto">
                <Przycisk href={`/contact?tab=quote&service=website&package=${pakiet.id}#contact-form`} kolor="czarny" strzalka>
                  {t.pakiety.przycisk}
                </Przycisk>
              </div>
            </div>
          </li>
        ))}
      </SiatkaZLiniami>

      {wspolne.length > 0 && (
        <div className="mt-4 border border-marka-biel/20 bg-marka-czern p-6 text-marka-biel md:mt-5 md:p-8">
          <h3 className="hero-mobile-h1 border-b border-marka-biel/20 pb-5 text-[20px] tracking-tight">{t.pakiety.wspolneTytul}</h3>
          <ListaZnacznikow
            pozycje={wspolne}
            tekst="text-[15px] leading-snug"
            kolorZnaku="text-marka-chaber"
            className="mt-5 space-y-3"
          />
        </div>
      )}

      <div className="mt-16 md:mt-24">
        <h3 className="hero-mobile-h1 mb-6 text-[clamp(22px,2vw,28px)] tracking-tight">{t.pakiety.porownanie.tytul}</h3>
        <TabelaPakietow pakiety={pakiety} />
      </div>

      {pokaz_kalkulator && (
        <div id="kalkulator" className="mt-16 scroll-mt-[90px] border-t border-marka-czern/10 pt-16 md:mt-24 md:pt-24">
          <NaglowekRozdzielony nadtytul={t.pakiety.kalkulatorNadtytul} tytul={t.pakiety.kalkulatorTytul} opis={t.pakiety.kalkulatorOpis} />
          <div className="mt-12 md:mt-16">
            <KalkulatorStronyPanel pakiety={pakietyKalkulatora} />
          </div>
        </div>
      )}
    </Sekcja>
  );
}

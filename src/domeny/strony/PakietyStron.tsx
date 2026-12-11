'use client';

import { skracanie_czasu } from '@/domeny/cennik/kalkulator/dane';
import type { ServicePackage } from '@/lib/types';
import { PlytkaIkony, type NazwaIkony } from '@/wspolne/ui/IkonyLinii';
import { Etykieta } from '@/wspolne/ui/Etykieta';
import { ListaZnacznikow } from '@/wspolne/ui/ListaZnacznikow';
import { Przycisk } from '@/wspolne/ui/Przycisk';
import { Sekcja } from '@/wspolne/ui/Sekcja';
import { TablicaPikseli } from '@/wspolne/ui/TablicaPikseli';
import { ZnakZegara } from '@/wspolne/ui/ZnakiInterfejsu';
import { PasDoKalkulatora } from './PasDoKalkulatora';
import { PasKoduRabatowego } from './PasKoduRabatowego';
import { czy_cecha_podstron, odczytywanie_skrotu_podstron } from './porownaniePakietow';
import { useTresciUslugiStron } from './tresciUslugiStron';
import { otwieranie_okna_oddzwonienia } from './useWyzwalaczeOkna';

// Kolejne pakiety "rosna": jedna strona, kilka podstron, portal. Cienkie ikony pokazuja to bez slow.
// Pakiet z odznaka "Polecany" (pole highlighted w danych ma teraz kazdy pakiet, wiec nie moze o tym decydowac).
const ID_POLECANEGO_PAKIETU = 'website-business';

const IKONY_PAKIETOW: NazwaIkony[] = ['pakietJedna', 'pakietFirma', 'pakietPortal'];

// Pakiety z cenami jako jeden spojny blok: u gory ozywiona tablica z pikseli (TablicaPikseli), pod nia ciemnoszary pas z niebieska linia i niebieskim naglowkiem (bez odznaki, opis po prawej),
// pod nim cztery biale karty bez odstepow, rozdzielone cienka linia: trzy pakiety i czwarta, jasnoszara z cechami wspolnymi.
// Wszystkie odstepy i wysokosci sa wielokrotnosciami modulu 28 px (7 jednostek Tailwind: p-7, py-14, mt-28, min-h-98), tak jak pole tablicy. Karta pokazuje pelna liste cech pakietu (liczba podstron jest pod nazwa). Bez cieni, hover tylko lekko powieksza karte. Pod blokiem
// tabela porownania. Kalkulator jest w cenniku stron (przycisk w pasie pod kartami prowadzi do niego).
export function PakietyStron({ pakiety }: { pakiety: ServicePackage[] }) {
  const t = useTresciUslugiStron();
  // Dane pakietow pochodza z lib/data po polsku; wersja angielska podmienia napisy slownikiem t.pakiety.tlumaczenia (polski ma go pusty).
  const tlumaczenie = (napis: string) => (t.pakiety.tlumaczenia as Record<string, string>)[napis] ?? napis;
  const wspolne = pakiety[0]?.features.filter((cecha) => pakiety.every((pakiet) => pakiet.features.includes(cecha))) ?? [];

  return (
    <Sekcja tlo="biale" id="pakiety" className="scroll-mt-[90px] pt-0! md:pt-0! md:pb-28!">
      <TablicaPikseli />
      <div className="relative border-t-[3px] border-marka-niebieski bg-zinc-900 px-7 py-14 text-marka-biel md:px-14">
        <header className="grid gap-6 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-7">
            <h2 className="hero-mobile-h1 max-w-[760px] text-[clamp(28px,3vw,46px)] leading-[1.15] tracking-tight text-balance text-marka-niebieski">
              {t.pakiety.tytul}
            </h2>
          </div>
          <div className="md:col-span-4 md:col-start-9">
            <p className="text-[16px] leading-relaxed text-marka-biel/75 md:text-[17px]">{t.pakiety.opis}</p>
            <Przycisk kolor="bialy" wariant="obrys" rozmiar="maly" onClick={otwieranie_okna_oddzwonienia} className="mt-5 max-w-full text-center max-[420px]:px-4! max-[420px]:text-[13px]! max-[420px]:leading-snug max-[420px]:whitespace-normal!">{t.okno.przycisk}</Przycisk>
          </div>
        </header>
      </div>

      <ul className="relative grid border border-t-0 border-marka-czern/15 bg-marka-biel lg:grid-cols-4">
        {pakiety.map((pakiet, numer) => (
          <li
            key={pakiet.id}
            className="relative flex flex-col border-t border-marka-czern/15 bg-marka-biel transition-all duration-200 first:border-t-0 hover:z-10 hover:scale-[1.02] hover:bg-zinc-50 lg:border-l lg:border-t-0 lg:first:border-l-0"
          >
            <div className="border-b border-marka-czern/15 p-7 lg:min-h-98">
              <div className="mb-3 h-7">{pakiet.id === ID_POLECANEGO_PAKIETU && <Etykieta>{t.pakiety.wyrozniony}</Etykieta>}</div>
              <div className="flex items-center gap-4 lg:min-h-[84px]">
                <PlytkaIkony nazwa={IKONY_PAKIETOW[numer % IKONY_PAKIETOW.length]} />
                <div>
                  <h3 className="hero-mobile-h1 text-[clamp(20px,1.7vw,24px)] leading-[1.2] tracking-tight text-balance">{tlumaczenie(pakiet.name)}</h3>
                  <p className="mt-1.5 text-[12px] font-medium uppercase leading-none text-marka-czern/50">{tlumaczenie(odczytywanie_skrotu_podstron(pakiet))}</p>
                </div>
              </div>
              <p className="hero-mobile-h1 mt-8 text-[34px] leading-none tracking-tight">{tlumaczenie(pakiet.price)}</p>
              <p className="mt-3 text-[15px] leading-relaxed text-marka-czern/70">{tlumaczenie(pakiet.description)}</p>
              <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-zinc-100 px-3.5 py-2 text-[14px] text-marka-czern/70">
                <ZnakZegara className="h-4 w-4" />
                {t.pakiety.czas}: {tlumaczenie(skracanie_czasu(pakiet.timeline))} ({t.pakiety.orientacyjnie})
              </p>
            </div>
            <div className="flex flex-1 flex-col p-7">
              <p className="text-[14px] text-marka-czern/60">{t.pakiety.zakres}</p>
              <ListaZnacznikow
                pozycje={pakiet.features.filter((cecha) => !wspolne.includes(cecha) && !czy_cecha_podstron(cecha)).map(tlumaczenie)}
                tekst="text-[14.5px] leading-snug"
                className="mb-6 mt-3 space-y-2.5"
              />
              <div className="mt-auto">
                <Przycisk
                  href={`/contact?tab=quote&service=website&package=${pakiet.id}#contact-form`}
                  kolor="niebieski"
                  strzalka
                  className="w-full !shadow-none !border-marka-pomarancz !bg-marka-pomarancz !text-marka-biel hover:!bg-marka-pomarancz/85"
                >
                  {t.pakiety.przycisk}
                </Przycisk>
              </div>
            </div>
          </li>
        ))}
        {wspolne.length > 0 && (
          <li className="border-t border-marka-czern/15 bg-zinc-100 p-7 lg:row-span-3 lg:border-l lg:border-t-0">
            <div className="lg:sticky lg:top-[140px]">
              <h3 className="hero-mobile-h1 border-b border-marka-czern/15 pb-5 text-[20px] tracking-tight">{t.pakiety.wspolneTytul}</h3>
              <ListaZnacznikow
                pozycje={[t.pakiety.wspolneGlowne, ...wspolne.map(tlumaczenie)]}
                pierwszaPogrubiona
                tekst="text-[15px] leading-snug"
                className="mt-5 space-y-3"
              />
            </div>
          </li>
        )}
        <PasDoKalkulatora />
        <PasKoduRabatowego />
      </ul>
    </Sekcja>
  );
}

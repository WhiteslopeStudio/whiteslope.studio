'use client';

import Image from 'next/image';
import { LinkJezykowy } from '@/wspolne/i18n/LinkJezykowy';
import { CIEN_KARTY, KaruzelaPozioma } from '@/wspolne/ui/KaruzelaPozioma';
import { NaglowekRozdzielony } from '@/wspolne/ui/NaglowekRozdzielony';
import { PanelZRysunkiem } from '@/wspolne/ui/PanelZRysunkiem';
import { Sekcja } from '@/wspolne/ui/Sekcja';
import { Przycisk } from '@/wspolne/ui/Przycisk';
import { ZnakStrzalki } from '@/wspolne/ui/ZnakiInterfejsu';
import { useTresciUslugiStron } from './tresciUslugiStron';

// Strony, ktore zbudowalismy: zdjecia z makiet (nazwy wlasne, wiec poza tlumaczeniami) i adresy istniejacych podstron
// realizacji (/projects/<slug>, patrz domeny/realizacje/przypadki.ts). Szesc kart w poziomej karuzeli.
const STRONY = [
  { nazwa: 'HMN Audio', slug: 'hmn-audio', zdjecie: '/_resources/realizacje/hmn-audio.webp' },
  { nazwa: 'Uroczyście', slug: 'uroczyscie', zdjecie: '/_resources/realizacje/uroczyscie-blisko.webp' },
  { nazwa: 'Światłoterapia Majka', slug: 'swiatloterapia-majka', zdjecie: '/_resources/realizacje/swiatloterapia-majka.webp' },
  { nazwa: 'Wiesławski Studio', slug: 'wieslawski-studio', zdjecie: '/_resources/stronyInternetowe/WieslawskiStudio.webp' },
  { nazwa: 'Easylesson', slug: 'easylesson', zdjecie: '/_resources/stronyInternetowe/Easylesson.webp' },
  { nazwa: 'Damian Bogdanowicz', slug: 'damian-bogdanowicz', zdjecie: '/_resources/stronyInternetowe/DamianBogdanowicz.webp' },
] as const;

// "Nasze realizacje" tylko ze stronami internetowymi: jasnoniebieski panel z rysunkiem w tle (jak sekcje wyzej) i biale karty z cienka obwodka i cieniem
// w poziomej karuzeli (KaruzelaPozioma w ukladzie "panel"): karty wychodza poza panel do krawedzi ekranu; na telefonie tez, z wezsza karta. Kazda karta ma zdjecie, nazwe i dolny pasek z cienka linia.
export function RealizacjeStron() {
  const t = useTresciUslugiStron();

  return (
    <Sekcja tlo="biale" id="realizacje" className="pt-8 md:pt-12">
      <PanelZRysunkiem znak przepuszczaTresc cienKrawedzi className="px-4 py-10 sm:px-6 md:px-12 md:py-20">
        <KaruzelaPozioma
          uklad="panel"
          etykietaPoprzednia="Poprzednia realizacja"
          etykietaNastepna="Następna realizacja"
          naglowek={<NaglowekRozdzielony nadtytul={t.realizacje.nadtytul} tytul={t.realizacje.tytul} opis={t.realizacje.opis} />}
        >
          {STRONY.map((strona) => (
            <li key={strona.slug} className="flex shrink-0 basis-[78%] snap-start sm:basis-[56%] lg:basis-[calc(36%-16px)]">
              <LinkJezykowy href={`/projects/${strona.slug}`} prefetch={false} className={`group flex w-full flex-col overflow-hidden rounded-karta border border-marka-czern/10 bg-marka-biel ${CIEN_KARTY}`}>
                <div className="relative aspect-[16/10] overflow-hidden bg-marka-popiel">
                  <Image src={strona.zdjecie} alt={strona.nazwa} fill sizes="(min-width: 1024px) 30vw, 78vw" className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]" />
                </div>
                <p className="hero-mobile-h1 px-5 pb-5 pt-5 text-[19px] tracking-tight">{strona.nazwa}</p>
                <span className="mt-auto flex items-center justify-between border-t border-marka-czern/10 px-5 py-3.5 text-[14px] text-marka-niebieski">
                  {t.realizacje.zobacz}
                  <ZnakStrzalki className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </LinkJezykowy>
            </li>
          ))}
        </KaruzelaPozioma>
        <div className="mt-12 flex justify-center">
          <Przycisk href="/projects" kolor="czarny" wariant="obrys" strzalka className="hover:bg-zinc-100! hover:text-marka-czern!">{t.realizacje.przycisk}</Przycisk>
        </div>
      </PanelZRysunkiem>
    </Sekcja>
  );
}

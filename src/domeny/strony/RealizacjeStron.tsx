'use client';

import Image from 'next/image';
import { LinkJezykowy } from '@/wspolne/i18n/LinkJezykowy';
import { NaglowekRozdzielony } from '@/wspolne/ui/NaglowekRozdzielony';
import { PanelZRysunkiem } from '@/wspolne/ui/PanelZRysunkiem';
import { Przycisk } from '@/wspolne/ui/Przycisk';
import { Sekcja } from '@/wspolne/ui/Sekcja';
import { ZnakStrzalki } from '@/wspolne/ui/ZnakiInterfejsu';
import { useTresciUslugiStron } from './tresciUslugiStron';

// Strony, ktore zbudowalismy: zdjecia z makiet (nazwy wlasne, wiec poza tlumaczeniami) i adresy istniejacych podstron
// realizacji (/projects/<slug>, patrz domeny/realizacje/przypadki.ts). Szesc rownych kafli, trzy w rzedzie.
const STRONY = [
  { nazwa: 'HMN Audio', slug: 'hmn-audio', zdjecie: '/_resources/realizacje/hmn-audio.webp' },
  { nazwa: 'Uroczyście', slug: 'uroczyscie', zdjecie: '/_resources/realizacje/uroczyscie-blisko.webp' },
  { nazwa: 'Wiesławski Studio', slug: 'wieslawski-studio', zdjecie: '/_resources/stronyInternetowe/WieslawskiStudio.webp' },
  { nazwa: 'Easylesson', slug: 'easylesson', zdjecie: '/_resources/stronyInternetowe/Easylesson.webp' },
  { nazwa: 'Damian Bogdanowicz', slug: 'damian-bogdanowicz', zdjecie: '/_resources/stronyInternetowe/DamianBogdanowicz.webp' },
  { nazwa: 'Patryk Kulesza', slug: 'patryk-kulesza', zdjecie: '/_resources/stronyInternetowe/PatrykKulesza.webp' },
] as const;

// "Nasze realizacje" tylko ze stronami internetowymi: jasnoniebieski panel z rysunkiem w tle i biale kafle bez cieni.
// Kazdy kafel ma zdjecie, nazwe i dolny pasek z cienka linia ("Zobacz realizacje").
export function RealizacjeStron() {
  const t = useTresciUslugiStron();

  return (
    <Sekcja tlo="biale" id="realizacje" className="pt-8 md:pt-12">
      <PanelZRysunkiem znak className="px-4 py-10 sm:px-6 md:px-12 md:py-20">
        <NaglowekRozdzielony nadtytul={t.realizacje.nadtytul} tytul={t.realizacje.tytul} opis={t.realizacje.opis} />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 md:mt-16 lg:grid-cols-3">
          {STRONY.map((strona) => (
            <li key={strona.slug}>
              <LinkJezykowy href={`/projects/${strona.slug}`} prefetch={false} className="group flex h-full flex-col overflow-hidden rounded-karta border border-marka-czern/10 bg-marka-biel">
                <div className="relative aspect-[16/10] overflow-hidden bg-marka-popiel">
                  <Image src={strona.zdjecie} alt={strona.nazwa} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]" />
                </div>
                <p className="hero-mobile-h1 px-5 pb-5 pt-5 text-[19px] tracking-tight">{strona.nazwa}</p>
                <span className="mt-auto flex items-center justify-between border-t border-marka-czern/10 px-5 py-3.5 text-[14px] text-marka-niebieski">
                  {t.realizacje.zobacz}
                  <ZnakStrzalki className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </LinkJezykowy>
            </li>
          ))}
        </ul>
        <div className="mt-12 flex justify-center">
          <Przycisk href="/projects" kolor="czarny" strzalka>{t.realizacje.przycisk}</Przycisk>
        </div>
      </PanelZRysunkiem>
    </Sekcja>
  );
}

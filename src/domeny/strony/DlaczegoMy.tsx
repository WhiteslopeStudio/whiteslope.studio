'use client';

import Image from 'next/image';
import { IkonaLinii, type NazwaIkony } from '@/wspolne/ui/IkonyLinii';
import { NaglowekRozdzielony } from '@/wspolne/ui/NaglowekRozdzielony';
import { RysunekTla } from '@/wspolne/ui/RysunekTla';
import { Sekcja } from '@/wspolne/ui/Sekcja';
import { PozycjaSiatki, SiatkaZLiniami } from '@/wspolne/ui/SiatkaZLiniami';
import { ZnakKwadratow } from '@/wspolne/ui/ZnakKwadratow';
import { useTresciUslugiStron } from './tresciUslugiStron';

// Dwie realizacje (nazwy wlasne projektow, wiec poza tlumaczeniami): lewa, nizsza, i prawa.
const PROJEKT_LEWY = { src: '/_resources/realizacje/uroczyscie-blisko.webp', nazwa: 'Uroczyście' };
const PROJEKT_PRAWY = { src: '/_resources/realizacje/hmn-audio.webp', nazwa: 'HMN Audio' };

// Ikona liniowa przy kazdym powodzie (klucz to "id" karty w JSON).
const IKONY: Record<string, NazwaIkony> = {
  wizualizacja: 'wizualizacja',
  platnosc: 'platnosc',
  marka: 'marka',
  ekipa: 'ekipa',
  kontakt: 'kontakt',
  useme: 'faktura',
};

// "Dlaczego Whiteslope": naglowek z opisem z prawej, dwa przesuniete wzgledem siebie zdjecia realizacji
// polaczone malymi kwadratami, a pod nimi siatka 3 x 2 oddzielona cienkimi liniami z bialymi ikonami na czerni.
export function DlaczegoMy() {
  const t = useTresciUslugiStron();

  return (
    <Sekcja
      id="dlaczego"
      className="scroll-mt-[90px]"
      rysunek={
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 hidden h-[720px] [mask-image:linear-gradient(to_top,black_25%,transparent)] md:block">
          <RysunekTla rodzaj="plan" motyw="czern" zanik="lewo" className="text-marka-biel/[0.08]" />
        </div>
      }
    >
      <NaglowekRozdzielony ciemny nadtytul={t.dlaczego.nadtytul} tytul={t.dlaczego.tytul} opis={t.dlaczego.opis} />

      <div className="mt-14 grid gap-6 md:mt-20 md:grid-cols-12 md:gap-0">
        <div className="relative aspect-[4/3] overflow-hidden rounded-karta md:col-span-5 md:mt-20">
          <Image src={PROJEKT_LEWY.src} alt={PROJEKT_LEWY.nazwa} fill sizes="(min-width: 768px) 42vw, 100vw" className="object-cover object-top" />
        </div>

        <div aria-hidden="true" className="hidden items-center justify-center md:col-span-1 md:flex md:self-center">
          <div className="flex flex-col gap-3">
            <ZnakKwadratow rozmiar="duzy" />
            <span className="flex h-12 w-12 items-center justify-center bg-marka-biel">
              <Image src="/_resources/logos/sygnetBlue.webp" alt="" width={32} height={32} className="h-8 w-8" />
            </span>
          </div>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-karta md:col-span-6">
          <Image src={PROJEKT_PRAWY.src} alt={PROJEKT_PRAWY.nazwa} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-[50%_40%]" />
        </div>
      </div>

      <SiatkaZLiniami className="mt-16 md:mt-24 md:gap-y-16">
        {t.dlaczego.karty.map((karta) => (
          <PozycjaSiatki key={karta.id} ciemna>
            <IkonaLinii nazwa={IKONY[karta.id]} ciemna className="h-12 w-12" />
            <h3 className="hero-mobile-h1 mt-7 text-[clamp(20px,1.7vw,24px)] leading-[1.2] tracking-tight text-balance">{karta.tytul}</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-marka-biel/70">{karta.opis}</p>
          </PozycjaSiatki>
        ))}
      </SiatkaZLiniami>
    </Sekcja>
  );
}

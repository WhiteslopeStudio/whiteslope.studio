'use client';

import { usePathname } from 'next/navigation';
import { rozpoznawanie_jezyka } from '@/wspolne/i18n/jezyki';
import { ListaZnacznikow } from '@/wspolne/ui/ListaZnacznikow';
import { NaglowekRozdzielony } from '@/wspolne/ui/NaglowekRozdzielony';
import { Przycisk } from '@/wspolne/ui/Przycisk';
import { Sekcja } from '@/wspolne/ui/Sekcja';
import { SzkloRyflowane } from '@/wspolne/ui/SzkloRyflowane';
import { ADRES_ZAKUPU_PORADNIKA, CENA_PORADNIKA } from './dane';
import { useTresciSeo } from './tresci';

// Sprzedaz poradnika "Wizytowka Google w jeden wieczor" tuz po trzech krokach: po lewej co zawiera, po prawej cena i przycisk zakupu.
// Cena i adres zakupu sa w dane.ts.
export function ProduktPoradnika() {
  const { produkt } = useTresciSeo();
  const jezyk = rozpoznawanie_jezyka(usePathname());

  return (
    <Sekcja id="jeden-wieczor" className="scroll-mt-[90px]" rysunek={<SzkloRyflowane dol="brak" />}>
      <NaglowekRozdzielony ciemny nadtytul={produkt.nadtytul} tytul={produkt.tytul} opis={produkt.opis} />

      <div className="mt-14 grid gap-px border border-marka-biel/20 bg-marka-biel/20 md:mt-20 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div className="bg-marka-czern/90 p-7 backdrop-blur-sm md:p-10">
          <h3 className="hero-mobile-h1 text-[20px] tracking-tight">{produkt.zawartoscTytul}</h3>
          <ListaZnacznikow
            pozycje={produkt.zawartosc}
            kolorZnaku="text-marka-biel"
            tekst="text-[16px] leading-snug"
            className="mt-6 space-y-3.5"
          />
        </div>
        <div className="flex flex-col bg-marka-niebieski p-7 text-marka-biel md:p-10">
          <p className="hero-mobile-h1 text-[clamp(44px,5vw,72px)] leading-none tracking-tight">{CENA_PORADNIKA[jezyk]}</p>
          <p className="mt-3 text-[15px] text-marka-biel/85">{produkt.cenaEtykieta}</p>
          <div className="mt-8">
            <Przycisk href={ADRES_ZAKUPU_PORADNIKA} kolor="bialy" strzalka>{produkt.przycisk}</Przycisk>
          </div>
          <p className="mt-auto pt-8 text-[14px] leading-relaxed text-marka-biel/80">{produkt.dopisek}</p>
        </div>
      </div>
    </Sekcja>
  );
}

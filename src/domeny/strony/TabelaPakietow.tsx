'use client';

import { useId, useState } from 'react';
import type { ServicePackage } from '@/lib/types';
import { Przycisk } from '@/wspolne/ui/Przycisk';
import { ZnakPodwojnejStrzalki, ZnakPtaszka } from '@/wspolne/ui/ZnakiInterfejsu';
import { budowanie_wierszy_porownania } from './porownaniePakietow';
import { useTresciUslugiStron } from './tresciUslugiStron';

// Dluga tabela porownawcza pakietow: w kolumnach pakiety (z cena), w wierszach cechy. Ptaszek oznacza, ze pakiet ma te cechy,
// kreska, ze ich nie ma. Kolumny pakietow maja rowna szerokosc (uklad stalo-szerokosciowy), pierwsza kolumna jest szersza. Tabela jest domyslnie zwinieta (wysokosc 476 px = 17 modulow 28 px),
// od dolu zasloniete bialym rozmyciem, a przycisk "Rozwin" z podwojna strzalka w dol pokazuje cala liste (i zwija ja z powrotem). Wiersz lekko ciemnieje po najechaniu myszka, zeby latwo bylo prowadzic oko wzdluz cech. Na wasnych ekranach tabela przewija sie w bok zamiast sciskac tekst.
export function TabelaPakietow({ pakiety }: { pakiety: ServicePackage[] }) {
  const t = useTresciUslugiStron();
  const [rozwinieta, ustawianie_rozwiniecia] = useState(false);
  const identyfikator = useId();
  const { porownanie } = t.pakiety;
  const wiersze = budowanie_wierszy_porownania(pakiety, { podstrony: porownanie.podstrony, seo: porownanie.seo, czas: porownanie.czas });

  return (
    <div className="relative">
      <div
        id={identyfikator}
        className={`overflow-x-auto border border-marka-czern/15 bg-zinc-100 text-marka-czern transition-[max-height] duration-500 ${rozwinieta ? 'max-h-[4000px]' : 'max-h-119 overflow-y-hidden'}`}
      >
      <table className="w-full min-w-[720px] table-fixed border-collapse text-left">
        <caption className="sr-only">{porownanie.tytul}</caption>
        <thead>
          <tr>
            <th scope="col" className="w-[28%] p-5 align-bottom text-[14px] font-normal text-marka-czern/60 md:p-6">{porownanie.cecha}</th>
            {pakiety.map((pakiet) => (
              <th key={pakiet.id} scope="col" className="p-5 align-bottom md:p-6">
                <span className="hero-mobile-h1 block text-[18px] leading-tight tracking-tight">{pakiet.name}</span>
                <span className="mt-1 block text-[15px] font-normal text-marka-czern/70">{pakiet.price}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {wiersze.map((wiersz) => (
            <tr key={wiersz.klucz} className="border-t border-marka-czern/10 transition-colors duration-150 even:bg-marka-czern/[0.03] hover:bg-marka-czern/[0.06]">
              <th scope="row" className="p-5 text-[15px] font-normal leading-snug md:px-6">{wiersz.etykieta}</th>
              {wiersz.wartosci.map((wartosc, numer) => (
                <td key={pakiety[numer].id} className="p-5 text-[15px] leading-snug md:px-6">
                  {typeof wartosc === 'string' ? (
                    wartosc
                  ) : wartosc ? (
                    <>
                      <span aria-hidden="true" className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-marka-niebieski text-marka-biel">
                        <ZnakPtaszka grubosc={2.6} className="h-3.5 w-3.5" />
                      </span>
                      <span className="sr-only">{porownanie.tak}</span>
                    </>
                  ) : (
                    <>
                      <span aria-hidden="true" className="block h-0.5 w-3 rounded-full bg-marka-czern/25" />
                      <span className="sr-only">{porownanie.nie}</span>
                    </>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      </div>
      {!rozwinieta && <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-marka-biel via-marka-biel/85 to-transparent" />}
      <div className={`flex justify-center ${rozwinieta ? 'mt-7' : 'absolute inset-x-0 bottom-0 pb-7'}`}>
        <Przycisk
          kolor="czarny"
          wariant="obrys"
          rozmiar="maly"
          className="hover:bg-marka-biel! hover:text-marka-czern!"
          onClick={() => ustawianie_rozwiniecia((poprzednia) => !poprzednia)}
          ikona={<ZnakPodwojnejStrzalki className={`h-4 w-4 transition-transform duration-300 ${rozwinieta ? 'rotate-180' : ''}`} />}
        >
          {rozwinieta ? porownanie.zwin : porownanie.rozwin}
        </Przycisk>
      </div>
    </div>
  );
}

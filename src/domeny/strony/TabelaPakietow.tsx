'use client';

import type { ServicePackage } from '@/lib/types';
import { ZnakPtaszka } from '@/wspolne/ui/ZnakiInterfejsu';
import { budowanie_wierszy_porownania } from './porownaniePakietow';
import { useTresciUslugiStron } from './tresciUslugiStron';

// Dluga tabela porownawcza pakietow: w kolumnach pakiety (z cena), w wierszach cechy. Ptaszek oznacza, ze pakiet ma te cechy,
// kreska, ze ich nie ma. Wiersz lekko ciemnieje po najechaniu myszka, zeby latwo bylo prowadzic oko wzdluz cech. Na wasnych ekranach tabela przewija sie w bok zamiast sciskac tekst.
export function TabelaPakietow({ pakiety }: { pakiety: ServicePackage[] }) {
  const t = useTresciUslugiStron();
  const { porownanie } = t.pakiety;
  const wiersze = budowanie_wierszy_porownania(pakiety, { podstrony: porownanie.podstrony, seo: porownanie.seo, czas: porownanie.czas });

  return (
    <div className="overflow-x-auto border border-marka-biel/20 bg-marka-czern text-marka-biel">
      <table className="w-full min-w-[720px] border-collapse text-left">
        <caption className="sr-only">{porownanie.tytul}</caption>
        <thead>
          <tr>
            <th scope="col" className="w-[34%] p-5 align-bottom text-[14px] font-normal text-marka-biel/60 md:p-6">{porownanie.cecha}</th>
            {pakiety.map((pakiet) => (
              <th key={pakiet.id} scope="col" className="p-5 align-bottom md:p-6">
                <span className="hero-mobile-h1 block text-[18px] leading-tight tracking-tight">{pakiet.name}</span>
                <span className="mt-1 block text-[15px] font-normal text-marka-biel/70">{pakiet.price}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {wiersze.map((wiersz) => (
            <tr key={wiersz.klucz} className="border-t border-marka-biel/15 transition-colors duration-150 even:bg-marka-biel/[0.06] hover:bg-marka-biel/[0.14]">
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
                      <span aria-hidden="true" className="block h-0.5 w-3 rounded-full bg-marka-biel/30" />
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
  );
}

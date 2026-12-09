'use client';

import { useOdliczanie } from '@/wspolne/hooki/useOdliczanie';
import { useTresciUslugiStron } from './tresciUslugiStron';

// Kod zniżkowy podawany w wiadomosci z zapytaniem o wycene: pas miedzy kartami pakietow a tabela porownania. Po lewej kod i warunki, po prawej odliczanie do konca kodu.
// Pas jest elementem listy pakietow i zajmuje jej trzy lewe kolumny (czwarta, cechy wspolne, biegnie obok): tekst w dwoch kolumnach, odliczanie w trzeciej,
// wiec jego pionowa linia pasuje do linii miedzy kartami powyzej. Koniec: 31.12.2026 o 23:59 czasu polskiego (UTC+01:00 zimą). Po tej chwili pas znika.
const KONIEC_KODU_MS = new Date('2026-12-31T23:59:00+01:00').getTime();

export function PasKoduRabatowego() {
  const t = useTresciUslugiStron();
  const { kod } = t.pakiety;
  const stan = useOdliczanie(KONIEC_KODU_MS);
  if (stan?.zakonczone) return null;

  const jednostki = stan
    ? [
        { wartosc: stan.dni, podpis: kod.dni },
        { wartosc: stan.godziny, podpis: kod.godziny },
        { wartosc: stan.minuty, podpis: kod.minuty },
        { wartosc: stan.sekundy, podpis: kod.sekundy },
      ]
    : [];

  return (
    <li className="grid border-t border-marka-czern/15 bg-zinc-100 lg:col-span-3 lg:grid-cols-3">
      <div className="flex flex-col items-center justify-center p-7 text-center lg:col-span-2">
        <p className="text-[15px] text-marka-czern/70">{kod.zacheta}</p>
        <p className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          <span className="hero-mobile-h1 rounded-full bg-marka-pomarancz px-5 py-2 text-[22px] leading-none tracking-[0.04em] text-marka-biel">{kod.kod}</span>
          <span className="hero-mobile-h1 text-[22px] leading-none tracking-tight">{kod.znizka}</span>
        </p>
        <p className="mt-4 text-[14px] text-marka-czern/60">{kod.koniec}</p>
      </div>
      <div className="border-t border-marka-czern/15 p-7 lg:border-l lg:border-t-0" aria-label={kod.odliczanie}>
        <p className="text-[14px] text-marka-czern/60">{kod.odliczanie}</p>
        <div className="mt-3 grid grid-cols-4 gap-px bg-marka-czern/15">
          {(jednostki.length ? jednostki : [0, 1, 2, 3].map(() => ({ wartosc: null, podpis: '' }))).map((jednostka, numer) => (
            <div key={numer} className="bg-marka-biel px-2 py-3 text-center">
              <p className="hero-mobile-h1 text-[28px] leading-none tabular-nums tracking-tight">{jednostka.wartosc === null ? '--' : String(jednostka.wartosc).padStart(2, '0')}</p>
              <p className="mt-1.5 text-[12px] uppercase leading-none text-marka-czern/50">{jednostka.podpis || [kod.dni, kod.godziny, kod.minuty, kod.sekundy][numer]}</p>
            </div>
          ))}
        </div>
      </div>
    </li>
  );
}

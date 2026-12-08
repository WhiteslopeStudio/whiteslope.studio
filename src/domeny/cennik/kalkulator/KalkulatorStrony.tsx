'use client';

import { Przycisk } from '@/wspolne/ui/Przycisk';
import { SekcjaJasna } from '@/wspolne/ui/SekcjaJasna';
import { ZnakMinusa, ZnakPlusa, ZnakPtaszka } from '@/wspolne/ui/ZnakiInterfejsu';
import { useTresciCennika } from '../tresci';
import {
  czy_dodatek_dostepny, czy_dodatek_wliczony, DODATKI, KALKULATOR_WIDOCZNY, STAWKA_ZA_PODSTRONE, zapisywanie_kwoty,
  type IdDodatku, type PakietKalkulatora, type PozycjaWyceny,
} from './dane';
import { useWycena } from './useWycena';

const OKRAGLY = 'flex h-10 w-10 items-center justify-center rounded-full border border-zinc-300 transition-colors hover:border-zinc-950 disabled:opacity-40 disabled:hover:border-zinc-300';
const NAGLOWEK_KROKU = 'mb-3 text-[14px] font-medium uppercase tracking-wide text-zinc-500';

// Biale kolko z ptaszkiem: stan zaznaczenia dodatku.
function Zaznaczenie({ zaznaczony }: { zaznaczony: boolean }) {
  return (
    <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${zaznaczony ? 'border-marka-niebieski bg-marka-niebieski text-marka-biel' : 'border-zinc-300'}`}>
      {zaznaczony && <ZnakPtaszka className="h-3.5 w-3.5" />}
    </span>
  );
}

// Sam kalkulator (bez sekcji), zeby mozna go bylo wstawic i do cennika, i na podstrone uslugi.
// Zawsze zaczyna sie od pakietu: cena bazowa pochodzi z kart pakietow, a dodatki, ktore pakiet juz ma, sa oznaczone.
export function KalkulatorStronyPanel({ pakiety }: { pakiety: PakietKalkulatora[] }) {
  const { kalkulator: napisy } = useTresciCennika();
  const { pakiet, podstrony, wybrane, wycena, wybieranie_pakietu, zmienianie_podstron, przelaczanie_dodatku } = useWycena(pakiety);

  const opis_pozycji = (pozycja: PozycjaWyceny) => {
    if (pozycja.klucz === 'pakiet') return napisy.pozycjaPakiet.replace('{nazwa}', pakiet.nazwa);
    if (pozycja.klucz === 'podstrony') return napisy.pozycjaPodstrony.replace('{n}', String(pozycja.mnoznik));
    return napisy.dodatki[pozycja.klucz as IdDodatku];
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
      <div className="rounded-karta border border-marka-czern/15 bg-marka-biel p-6 md:p-8">
        <p className={NAGLOWEK_KROKU}>{napisy.krokPakiet}</p>
        <div role="radiogroup" aria-label={napisy.krokPakiet} className="grid gap-3 sm:grid-cols-3">
          {pakiety.map((pozycja) => {
            const aktywny = pozycja.id === pakiet.id;
            return (
              <button
                key={pozycja.id}
                type="button"
                role="radio"
                aria-checked={aktywny}
                onClick={() => wybieranie_pakietu(pozycja.id)}
                className={`flex flex-col gap-1 rounded-karta border p-4 text-left transition-colors ${aktywny ? 'border-marka-niebieski ring-1 ring-marka-niebieski' : 'border-zinc-200 hover:border-zinc-400'}`}
              >
                <span className="text-[15px] font-medium leading-snug">{pozycja.nazwa}</span>
                <span className="text-[13px] text-zinc-600">{napisy.pakietOd} {zapisywanie_kwoty(pozycja.podstawa)} zł</span>
              </button>
            );
          })}
        </div>

        <p className={`${NAGLOWEK_KROKU} mt-8`}>{napisy.krokPodstrony}</p>
        {pakiet.podstronyOd === pakiet.podstronyDo ? (
          <p className="rounded-karta bg-zinc-100 p-4 text-[15px] leading-relaxed text-zinc-700">{napisy.jednaStrona}</p>
        ) : (
          <div className="flex items-center justify-between gap-4 rounded-karta bg-zinc-100 p-4">
            <div>
              <p className="text-[16px] font-medium">{napisy.podstrony}</p>
              <p className="text-[13px] text-zinc-600">
                {napisy.podstronyOpis.replace('{od}', String(pakiet.podstronyOd)).replace('{kwota}', zapisywanie_kwoty(STAWKA_ZA_PODSTRONE))}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button type="button" aria-label={napisy.mniej} disabled={podstrony <= pakiet.podstronyOd} onClick={() => zmienianie_podstron(-1)} className={OKRAGLY}>
                <ZnakMinusa className="h-4 w-4" />
              </button>
              <span aria-live="polite" className="w-8 text-center text-[20px] font-medium">{podstrony}</span>
              <button type="button" aria-label={napisy.wiecej} disabled={podstrony >= pakiet.podstronyDo} onClick={() => zmienianie_podstron(1)} className={OKRAGLY}>
                <ZnakPlusa className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        <p className={`${NAGLOWEK_KROKU} mt-8`}>{napisy.krokDodatki}</p>
        <div className="grid gap-3 xl:grid-cols-2">
          {DODATKI.filter((dodatek) => czy_dodatek_dostepny(dodatek, pakiet.id)).map((dodatek) => {
            const wliczony = czy_dodatek_wliczony(dodatek, pakiet.id);
            const zaznaczony = wliczony || wybrane.includes(dodatek.id);
            return (
              <button
                key={dodatek.id}
                type="button"
                aria-pressed={zaznaczony}
                disabled={wliczony}
                onClick={() => przelaczanie_dodatku(dodatek.id)}
                className={`flex items-center gap-3 rounded-karta border p-4 text-left transition-colors ${zaznaczony ? 'border-marka-niebieski' : 'border-zinc-200 hover:border-zinc-400'} ${wliczony ? 'cursor-default' : ''}`}
              >
                <Zaznaczenie zaznaczony={zaznaczony} />
                <span className="flex-1 text-[15px] font-medium">{napisy.dodatki[dodatek.id]}</span>
                <span className="whitespace-nowrap text-[13px] text-zinc-600">
                  {wliczony ? napisy.wliczone : `+${zapisywanie_kwoty(dodatek.kwota)} zł`}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col rounded-karta border border-marka-czern/15 bg-marka-biel p-6 md:p-8">
        <p className="text-[15px] text-zinc-600">{napisy.wynik}</p>
        <p aria-live="polite" className="hero-mobile-h1 mt-3 text-[clamp(36px,3.6vw,52px)] leading-none tracking-tight">
          {zapisywanie_kwoty(wycena.od)} zł <span className="text-[18px] text-zinc-500">{napisy.waluta}</span>
        </p>
        <p className="mt-3 text-[14px] text-zinc-600">{napisy.widelki.replace('{kwota}', zapisywanie_kwoty(wycena.do))}</p>
        <p className="mt-1 text-[14px] text-zinc-600">{napisy.czas.replace('{czas}', pakiet.czas)}</p>

        <p className="mt-7 border-t border-marka-czern/10 pt-5 text-[14px] font-medium">{napisy.rozbicie}</p>
        <ul className="mt-3 space-y-2 text-[14.5px] text-zinc-700">
          {wycena.pozycje.map((pozycja) => (
            <li key={pozycja.klucz} className="flex items-baseline justify-between gap-4">
              <span>{opis_pozycji(pozycja)}</span>
              <span className="whitespace-nowrap text-marka-czern">{zapisywanie_kwoty(pozycja.kwota)} zł</span>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-[13px] leading-relaxed text-zinc-500">{napisy.zastrzezenie}</p>
        <div className="mt-auto pt-6">
          <Przycisk href={`/contact?tab=quote&service=website&package=${pakiet.id}#contact-form`} kolor="czarny" strzalka>
            {napisy.przycisk}
          </Przycisk>
        </div>
      </div>
    </div>
  );
}

// Kalkulator w sekcji jasnej: uzywany w cenniku stron. Domyslnie tylko komputer; na podstronie uslugi
// kalkulator wchodzi bezposrednio przez KalkulatorStronyPanel. Dokladna wycena zawsze jest indywidualna.
export function KalkulatorStrony({ pakiety, klasy = 'hidden pt-0 md:block md:pt-0' }: { pakiety: PakietKalkulatora[]; klasy?: string }) {
  const { kalkulator: napisy } = useTresciCennika();

  if (!KALKULATOR_WIDOCZNY || pakiety.length === 0) return null;

  return (
    <SekcjaJasna id="kalkulator" nadtytul={napisy.nadtytul} tytul={napisy.tytul} className={klasy}>
      <KalkulatorStronyPanel pakiety={pakiety} />
    </SekcjaJasna>
  );
}

'use client';

import { Check, Minus, Plus } from 'lucide-react';
import { Przycisk } from '@/wspolne/ui/Przycisk';
import { SekcjaJasna } from '@/wspolne/ui/SekcjaJasna';
import { useTresciCennika } from '../tresci';
import { DODATKI, STAWKA_ZA_PODSTRONE, STAWKI_ZATWIERDZONE, zapisywanie_kwoty } from './dane';
import { useWycena } from './useWycena';

const WIDOCZNY = STAWKI_ZATWIERDZONE || process.env.NODE_ENV !== 'production';
const OKRAGLY = 'flex h-10 w-10 items-center justify-center rounded-full border border-zinc-300 transition-colors hover:border-zinc-950';

// Szacunkowy koszt strony internetowej (komputer). Dokladna wycena zawsze jest indywidualna.
export function KalkulatorStrony() {
  const { kalkulator: napisy } = useTresciCennika();
  const { podstrony, wybrane, widelki, zmienianie_podstron, przelaczanie_dodatku } = useWycena();

  if (!WIDOCZNY) return null;

  return (
    <SekcjaJasna id="kalkulator" nadtytul={napisy.nadtytul} tytul={napisy.tytul} className="hidden pt-0 md:block md:pt-0">
      <div className="grid gap-5 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div className="rounded-[6px] bg-white p-8 shadow-karta-miekki">
          <p className="text-[17px] font-medium">{napisy.zawsze}</p>
          <p className="mt-1 text-[14px] text-zinc-600">{napisy.zawszeOpis}</p>

          <div className="mt-6 flex items-center justify-between gap-4 border-y border-zinc-200 py-5">
            <div>
              <p className="text-[16px] font-medium">{napisy.podstrony}</p>
              <p className="text-[13px] text-zinc-500">+{zapisywanie_kwoty(STAWKA_ZA_PODSTRONE)} {napisy.zaSztuke}</p>
            </div>
            <div className="flex items-center gap-3">
              <button type="button" aria-label={napisy.mniej} onClick={() => zmienianie_podstron(-1)} className={OKRAGLY}>
                <Minus aria-hidden="true" className="h-4 w-4" />
              </button>
              <span aria-live="polite" className="w-8 text-center text-[20px] font-medium">{podstrony}</span>
              <button type="button" aria-label={napisy.wiecej} onClick={() => zmienianie_podstron(1)} className={OKRAGLY}>
                <Plus aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-6 grid gap-3 xl:grid-cols-2">
            {DODATKI.map((dodatek) => {
              const zaznaczony = wybrane.includes(dodatek.id);
              return (
                <button
                  key={dodatek.id}
                  type="button"
                  aria-pressed={zaznaczony}
                  onClick={() => przelaczanie_dodatku(dodatek.id)}
                  className={`flex items-center gap-3 rounded-[6px] border p-4 text-left transition-colors ${zaznaczony ? 'border-marka-chaber bg-marka-chaber/5' : 'border-zinc-200 hover:border-zinc-400'}`}
                >
                  <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${zaznaczony ? 'border-marka-chaber bg-marka-chaber text-white' : 'border-zinc-300'}`}>
                    {zaznaczony && <Check aria-hidden="true" className="h-3.5 w-3.5" />}
                  </span>
                  <span className="flex-1 text-[15px] font-medium">{napisy.dodatki[dodatek.id]}</span>
                  <span className="whitespace-nowrap text-[13px] text-zinc-500">+{zapisywanie_kwoty(dodatek.kwota)}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col rounded-[6px] bg-zinc-950 p-8 text-white shadow-karta-miekki">
          <p className="text-[15px] text-zinc-400">{napisy.wynik}</p>
          <p aria-live="polite" className="mt-3 text-[clamp(34px,3.6vw,56px)] font-medium leading-none tracking-tight">
            {zapisywanie_kwoty(widelki.od)} - {zapisywanie_kwoty(widelki.do)}
          </p>
          <p className="mt-3 text-[15px] text-zinc-400">{napisy.waluta}</p>
          <p className="mt-8 text-[14px] leading-relaxed text-zinc-400">{napisy.zastrzezenie}</p>
          <div className="mt-auto pt-8">
            <Przycisk href="/contact?tab=quote&service=website#contact-form" kolor="bialy" strzalka>{napisy.przycisk}</Przycisk>
          </div>
        </div>
      </div>
    </SekcjaJasna>
  );
}

'use client';

import QuickLeadForm from '@/components/ui/QuickLeadForm';
import { useTelefon } from '@/wspolne/hooki/useTelefon';
import { OknoModalne } from '@/wspolne/ui/OknoModalne';
import { useOdliczanie } from '@/wspolne/hooki/useOdliczanie';
import { KONIEC_KODU_MS } from './dane';
import { RysunekOknaOddzwonienia } from './RysunekOknaOddzwonienia';
import { useTresciUslugiStron } from './tresciUslugiStron';
import { useWyzwalaczeOkna } from './useWyzwalaczeOkna';

// Okno "Nie wiesz, co wybrac? Zostaw numer": kod zniżkowy NOWYROK5 z odliczaniem, formularz jak w hero (imie, e-mail, telefon, zgoda) z wyborem rozmowy online lub telefonicznej,
// po prawej (od lg) ilustracja na niebieskim tle. Cel: zainteresowany zostawia dane, a my umawiamy rozmowe. Kiedy otwiera sie samo, opisuje useWyzwalaczeOkna.
// Zamykanie: przycisk X, klawisz Esc albo klikniecie w tlo. Okno przewija sie w srodku, gdy jest wyzsze niz ekran.
export function OknoOddzwonienia() {
  const t = useTresciUslugiStron();
  const telefon = useTelefon();
  const { otwarte, zamykanie } = useWyzwalaczeOkna(KONIEC_KODU_MS);
  const stan = useOdliczanie(KONIEC_KODU_MS);
  const { kod } = t.pakiety;

  if (!otwarte) return null;

  const kod_aktywny = !stan?.zakonczone;
  const jednostki = stan
    ? [
        { wartosc: stan.dni, podpis: kod.dni },
        { wartosc: stan.godziny, podpis: kod.godziny },
        { wartosc: stan.minuty, podpis: kod.minuty },
        { wartosc: stan.sekundy, podpis: kod.sekundy },
      ]
    : [];

  return (
    <OknoModalne
      otwarte={otwarte}
      zamykanie={zamykanie}
      etykietaZamkniecia={t.okno.zamknij}
      idTytulu="okno-oddzwonienia-tytul"
      klasyOkna="grid max-w-[1040px] grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]"
    >
        <div className="p-4 pt-12 sm:p-9 sm:pt-12 lg:p-9">
          <span className="hero-mobile-h1 inline-block rounded-full bg-marka-czern px-2.5 py-1 text-[11px] uppercase leading-none tracking-[0.06em] text-marka-biel">{t.okno.ofertaEtykieta}</span>
          <h2 id="okno-oddzwonienia-tytul" className="hero-mobile-h1 mt-2 max-w-[520px] text-[clamp(22px,2.6vw,38px)] leading-[1.1] sm:mt-3 tracking-tight text-balance">{t.okno.oferta}</h2>
          <p className="mt-2 max-w-[520px] text-[13.5px] leading-relaxed text-marka-czern/70 sm:mt-3 sm:text-[15px]">{t.okno.opis}</p>

          {kod_aktywny && (
            <div className="mt-3 flex flex-nowrap items-center justify-between gap-2 border-y border-marka-czern/15 py-2 sm:mt-5 sm:gap-4 sm:py-3">
              <p className="flex min-w-0 items-center gap-2 whitespace-nowrap sm:gap-3">
                <span className="hero-mobile-h1 text-[13px] leading-none tracking-tight sm:text-[15px]">
                  <span className="sm:hidden">{t.okno.znizkaKrotko}</span>
                  <span className="hidden sm:inline">{t.okno.znizka}</span>
                </span>
                <span className="hero-mobile-h1 rounded-full bg-marka-pomarancz px-2 py-1 text-[13px] leading-none tracking-[0.03em] text-marka-biel sm:px-3.5 sm:text-[16px]">{kod.kod}</span>
              </p>
              <div className="flex shrink-0 items-center gap-1" aria-label={kod.odliczanie}>
                {(jednostki.length ? jednostki : [0, 1, 2, 3].map(() => ({ wartosc: null, podpis: '' }))).map((jednostka, numer) => (
                  <div key={numer} className="min-w-[26px] bg-zinc-100 px-0.5 py-1 text-center sm:min-w-[38px] sm:px-1">
                    <p className="hero-mobile-h1 text-[14px] leading-none tabular-nums">{jednostka.wartosc === null ? '--' : String(jednostka.wartosc).padStart(2, '0')}</p>
                    <p className="mt-0.5 text-[9px] uppercase leading-none text-marka-czern/50">{jednostka.podpis || [kod.dni, kod.godziny, kod.minuty, kod.sekundy][numer]}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-3 sm:mt-4">
            <QuickLeadForm pionowy bezRamki zwarty={telefon} wyborRozmowy dopisek={t.okno.dopisek} komunikatPoWyslaniu={t.okno.podziekowanie} />
          </div>
        </div>

        <div className="relative hidden overflow-hidden bg-marka-niebieski lg:block">
          <RysunekOknaOddzwonienia opis={t.okno.ilustracja} className="absolute inset-0 h-full w-full" />
        </div>
    </OknoModalne>
  );
}

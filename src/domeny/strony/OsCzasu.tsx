'use client';

import { useLiczenieDo } from '@/wspolne/hooki/useLiczenieDo';
import { useWidocznosc } from '@/wspolne/hooki/useWidocznosc';

type Fakt = { nadtytul: string; liczba: string; opis: string };

// Liczba, ktora "nalicza sie" od zera, gdy sekcja pojawi sie na ekranie. Prawdziwa liczba stoi w kodzie strony
// (niewidoczna, trzyma szerokosc), a naliczana warstwa jest tylko dla oczu.
function LiczbaNaliczana({ liczba, start, opoznienieMs }: { liczba: string; start: boolean; opoznienieMs: number }) {
  const [, od, doCelu] = liczba.match(/^(\d+)(?:–(\d+))?$/) ?? [];
  const cel = Number(doCelu ?? od ?? 0);
  const wartosc = Math.round(useLiczenieDo(cel, start, 1500 + opoznienieMs));
  const wyswietlana = doCelu ? `${od}–${Math.max(Number(od), wartosc)}` : `${wartosc}`;

  return (
    <span className="relative inline-block tabular-nums">
      <span className={start ? 'invisible' : ''}>{liczba}</span>
      {start && <span aria-hidden="true" className="absolute inset-0">{wyswietlana}</span>}
    </span>
  );
}

// Oś czasu "od pytania do gotowej strony": linia rysuje sie od lewej (na telefonie z gory na dol),
// a w kazdym punkcie liczba nalicza sie od zera. Pierwszy punkt (cena) jest w kolorze marki.
export function OsCzasu({ fakty }: { fakty: Fakt[] }) {
  const { ref, widoczny } = useWidocznosc<HTMLOListElement>(0.2);

  return (
    <ol ref={ref} className="grid gap-12 rounded-panel bg-marka-biel/[0.05] px-6 py-10 md:grid-cols-4 md:gap-8 md:px-12 md:py-14">
      {fakty.map((fakt, numer) => {
        const opoznienie = numer * 450;
        return (
          <li key={fakt.nadtytul} className="relative pl-10 md:pl-0 md:pt-12">
            {numer < fakty.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute left-[7px] top-4 -bottom-12 w-px bg-marka-biel/15 md:left-0 md:right-[-2rem] md:top-[7px] md:bottom-auto md:h-px md:w-auto"
              >
                <span
                  className={`block h-full w-full origin-top bg-marka-niebieski transition-transform duration-[1100ms] ease-out md:origin-left ${widoczny ? 'scale-y-100 md:scale-x-100' : 'scale-y-0 md:scale-y-100 md:scale-x-0'}`}
                  style={{ transitionDelay: `${opoznienie}ms` }}
                />
              </span>
            )}
            <span
              aria-hidden="true"
              className={`absolute left-0 top-1 h-[15px] w-[15px] rounded-full bg-marka-niebieski transition-all duration-500 md:top-0 ${widoczny ? 'scale-100 opacity-100 ring-[7px] ring-marka-niebieski/25' : 'scale-50 opacity-0'}`}
              style={{ transitionDelay: `${opoznienie}ms` }}
            />
            <p className="text-[13px] font-medium uppercase tracking-[0.12em] text-marka-biel/55">{fakt.nadtytul}</p>
            <p className={`mt-3 text-[clamp(52px,6.4vw,104px)] font-black leading-none tracking-tighter ${numer === 0 ? 'text-marka-niebieski' : 'text-marka-biel'}`}>
              <LiczbaNaliczana liczba={fakt.liczba} start={widoczny} opoznienieMs={opoznienie} />
            </p>
            <p className="mt-4 max-w-[330px] text-[16px] font-medium leading-snug text-marka-biel/85">{fakt.opis}</p>
          </li>
        );
      })}
    </ol>
  );
}

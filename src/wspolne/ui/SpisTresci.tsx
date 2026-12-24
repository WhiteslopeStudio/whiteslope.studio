'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { useAktywnaSekcja } from '@/wspolne/hooki/useAktywnaSekcja';

export type PozycjaSpisu = { id: string; tytul: string };

// Spis tresci strony jako drugi, waski naglowek: stoi pod naglowkiem strony, a po przewinieciu przykleja sie
// tuz pod glownym menu, wiec nie trzeba wracac na gore. Wyglad jak menu (czern, rozmycie, cienka linia tylko od dolu, zeby nie dublowac linii glownego menu).
// Aktywna pozycja ma cienkie podkreslenie. Element musi byc bezposrednim dzieckiem <main>, zeby przyklejenie dzialalo
// przez cala strone. Przesuniecie kotwic (scroll-margin) ustawia marka.css dla main[data-spis].
// Gdy pozycji jest wiecej niz miesci sie w pasku, pasek sam przesuwa sie w bok tak, zeby aktywna pozycja byla na srodku (bez ruszania strony).
export function SpisTresci({
  tytul, pozycje, dopisek,
}: {
  tytul: string;
  pozycje: readonly PozycjaSpisu[];
  dopisek?: ReactNode;
}) {
  const aktywna = useAktywnaSekcja(pozycje.map((pozycja) => pozycja.id));
  const lista = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const ul = lista.current;
    const pozycja = ul?.querySelector<HTMLElement>('a[aria-current="location"]');
    if (!ul || !pozycja) return;
    const ramka_listy = ul.getBoundingClientRect();
    const ramka_pozycji = pozycja.getBoundingClientRect();
    const docelowo = ul.scrollLeft + (ramka_pozycji.left - ramka_listy.left) - (ramka_listy.width - ramka_pozycji.width) / 2;
    const bez_ruchu = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    ul.scrollTo({ left: Math.max(0, docelowo), behavior: bez_ruchu ? 'auto' : 'smooth' });
  }, [aktywna]);

  return (
    <nav
      aria-label={tytul}
      className="sticky top-[calc(var(--wysokosc-menu)+var(--wysokosc-paska)-2px)] z-40 border-b border-marka-biel/10 bg-marka-czern text-marka-biel backdrop-blur-xl"
    >
      <div className="mx-auto flex w-full max-w-[1640px] items-center gap-6 px-6 md:px-12">
        <p className="hidden shrink-0 text-[14px] text-marka-biel/55 lg:block">{tytul}</p>
        <ul ref={lista} className="-mx-3 flex min-w-0 flex-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {pozycje.map((pozycja) => {
            const biezaca = aktywna === pozycja.id;
            return (
              <li key={pozycja.id} className="shrink-0">
                <a
                  href={`#${pozycja.id}`}
                  aria-current={biezaca ? 'location' : undefined}
                  className={`relative block px-3 py-2 text-[13px] transition-colors md:py-3.5 md:text-[14px] hover:text-marka-biel focus-visible:text-marka-biel focus-visible:outline-none ${biezaca ? 'text-marka-biel' : 'text-marka-biel/65'}`}
                >
                  {pozycja.tytul}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-3 bottom-0 h-px origin-left bg-marka-blekit transition-transform duration-300 ${biezaca ? 'scale-x-100' : 'scale-x-0'}`}
                  />
                </a>
              </li>
            );
          })}
        </ul>
        {dopisek && <p className="hidden shrink-0 text-[13px] text-marka-biel/45 min-[1800px]:block">{dopisek}</p>}
      </div>
    </nav>
  );
}

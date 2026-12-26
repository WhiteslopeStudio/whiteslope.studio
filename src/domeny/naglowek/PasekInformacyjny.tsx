'use client';

// Pasek informacyjny nad nagłówkiem (telefon i komputer, ten sam kolor):
// ciemnoniebieski gradient, zachęta do obejrzenia projektu przed zakupem i przycisk do formularza
// bezpłatnej wizualizacji (id formularza: FormularzPodHero). Treść opiera się na faktach z oferty:
// bezpłatna wizualizacja i płatność po realizacji. Pasek zostaje na ekranie przy przewijaniu,
// znika dopiero po kliknięciu krzyżyka (obsługa w Header).
import { useEffect, useRef } from 'react';
import { LinkJezykowy } from '@/wspolne/i18n/LinkJezykowy';
import { otwieranie_okna_darmowego_projektu } from '@/domeny/hero/OknoDarmowegoProjektu';
import { useTresciNaglowka } from './tresci';

const ID_FORMULARZA = 'darmowy-projekt-mobile';

// Na telefonie, na stronie głównej, przycisk przewija do formularza pod hero (jest tam widoczny). Wszędzie indziej,
// także na komputerze (gdzie ten formularz jest w kodzie, ale ukryty), otwiera okno bezpłatnej wizualizacji.
// Adres w linku zostaje jako zapas, gdy skrypt jeszcze się nie załadował.
function przechodzenie_do_formularza(zdarzenie: React.MouseEvent) {
  zdarzenie.preventDefault();
  const formularz = document.getElementById(ID_FORMULARZA);
  if (formularz && formularz.getClientRects().length > 0) {
    formularz.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }
  otwieranie_okna_darmowego_projektu();
}

export function PasekInformacyjny({ zamykanie }: { zamykanie: () => void }) {
  const pasek = useRef<HTMLDivElement>(null);
  const tresci = useTresciNaglowka().pasek;

  // Wysokość paska trafia do zmiennej CSS, żeby elementy przyklejone pod nagłówkiem (np. spis treści) przesunęły się o tyle samo.
  useEffect(() => {
    const korzen = document.documentElement;
    const ustawianie = () => korzen.style.setProperty('--wysokosc-paska', `${pasek.current?.offsetHeight ?? 0}px`);
    ustawianie();
    window.addEventListener('resize', ustawianie);
    return () => {
      window.removeEventListener('resize', ustawianie);
      korzen.style.setProperty('--wysokosc-paska', '0px');
    };
  }, []);

  return (
    <div ref={pasek} className="relative z-10 flex items-center gap-2.5 border-b border-white/10 bg-[linear-gradient(100deg,#08166b_0%,#1738c8_55%,#3566ff_100%)] px-4 py-1.5 md:justify-center md:gap-5 md:px-12 md:py-2">
      <div className="min-w-0 flex-1 text-white md:flex md:flex-none md:items-center md:gap-3">
        <p className="hero-mobile-h1 truncate text-[11.5px] leading-tight min-[360px]:text-[12px] md:text-[14px]">{tresci.tytul}</p>
        <span aria-hidden="true" className="hidden h-1 w-1 rounded-full bg-white/40 md:block" />
        <p className="text-[11px] leading-tight text-white/65 md:text-[14px]">{tresci.podtytul}</p>
      </div>
      <LinkJezykowy
        href="/darmowy-projekt"
        onClick={przechodzenie_do_formularza}
        className="shrink-0 rounded-full border border-white/55 px-2.5 py-1 text-[12px] font-medium text-white transition-colors active:bg-white/15"
      >
        {tresci.przycisk}
      </LinkJezykowy>
      <button
        type="button"
        onClick={zamykanie}
        aria-label={tresci.zamknij}
        className="-mr-1 flex h-6 w-6 shrink-0 items-center justify-center text-white/70 active:scale-95 md:absolute md:right-12 md:mr-0 md:hover:text-white"
      >
        <svg aria-hidden="true" viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M5 5 L15 15 M15 5 L5 15" />
        </svg>
      </button>
    </div>
  );
}

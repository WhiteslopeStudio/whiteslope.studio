'use client';

// Pasek informacyjny nad nagłówkiem na telefonie (tylko na ekranach z hero pod nagłówkiem):
// ciemnoniebieski gradient, zachęta do obejrzenia projektu przed zakupem i przycisk do formularza
// bezpłatnej wizualizacji (id formularza: FormularzPodHero). Treść opiera się na faktach z oferty:
// bezpłatna wizualizacja i płatność po realizacji. Pasek zostaje na ekranie przy przewijaniu,
// znika dopiero po kliknięciu krzyżyka (obsługa w Header).
import { useEffect, useRef } from 'react';
import { LinkJezykowy } from '@/wspolne/i18n/LinkJezykowy';

const ID_FORMULARZA = 'darmowy-projekt-mobile';

// Na stronie głównej przycisk przewija do formularza pod hero, na pozostałych podstronach prowadzi do strony bezpłatnej wizualizacji.
function przechodzenie_do_formularza(zdarzenie: React.MouseEvent) {
  const formularz = document.getElementById(ID_FORMULARZA);
  if (!formularz) return;
  zdarzenie.preventDefault();
  formularz.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function PasekInformacyjny({ zamykanie }: { zamykanie: () => void }) {
  const pasek = useRef<HTMLDivElement>(null);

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
    <div ref={pasek} className="relative z-10 flex items-center gap-2.5 border-b border-white/10 bg-[linear-gradient(100deg,#08166b_0%,#1738c8_55%,#3566ff_100%)] px-4 py-1.5 md:hidden">
      <div className="min-w-0 flex-1 text-white">
        <p className="hero-mobile-h1 truncate text-[11.5px] leading-tight min-[360px]:text-[12px]">Zobacz projekt strony przed zakupem</p>
        <p className="text-[11px] leading-tight text-white/65">Płacisz dopiero po realizacji</p>
      </div>
      <LinkJezykowy
        href="/darmowy-projekt"
        onClick={przechodzenie_do_formularza}
        className="shrink-0 rounded-full border border-white/55 px-2.5 py-1 text-[12px] font-medium text-white transition-colors active:bg-white/15"
      >
        Zobacz
      </LinkJezykowy>
      <button
        type="button"
        onClick={zamykanie}
        aria-label="Zamknij pasek"
        className="-mr-1 flex h-6 w-6 shrink-0 items-center justify-center text-white/70 active:scale-95"
      >
        <svg aria-hidden="true" viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M5 5 L15 15 M15 5 L5 15" />
        </svg>
      </button>
    </div>
  );
}

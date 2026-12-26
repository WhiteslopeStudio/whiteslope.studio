'use client';

import { useEffect, useRef } from 'react';

type Wlasciwosci = {
  otwarte: boolean;
  zamykanie: () => void;
  etykietaZamkniecia: string;
  // Id elementu z tytulem okna (aria-labelledby).
  idTytulu: string;
  // Klasy panelu okna: szerokosc i uklad wnetrza.
  klasyOkna?: string;
  // Klasy tla za oknem. Domyslnie przyciemnienie z lekkim rozmyciem strony.
  przyciemnienie?: string;
  // Warstwa pod oknem (np. rozmyte zdjecie). Wymaga klasy "isolate" w "przyciemnienie".
  tlo?: React.ReactNode;
  // Wygląd panelu: jasny (domyślny) albo ciemny, z jasnym przyciskiem zamknięcia.
  wyglad?: 'jasny' | 'ciemny';
  children: React.ReactNode;
};

const WYGLAD_PANELU = {
  jasny: 'bg-marka-biel text-marka-czern',
  ciemny: 'border border-white/10 bg-black text-white',
} as const;

const WYGLAD_PRZYCISKU = {
  jasny: 'border-marka-czern bg-marka-biel',
  ciemny: 'border-white/30 bg-white/10 text-white',
} as const;

// Wspolna oprawa okien na srodku ekranu: tlo, panel, przycisk X, klawisz Esc, klikniecie w tlo i blokada przewijania strony.
// Okno przewija sie w srodku, gdy jest wyzsze niz ekran. Zawartosc panelu podaje sie jako dzieci.
export function OknoModalne({ otwarte, zamykanie, etykietaZamkniecia, idTytulu, klasyOkna = '', przyciemnienie = 'bg-marka-czern/70 backdrop-blur-sm', tlo, wyglad = 'jasny', children }: Wlasciwosci) {
  const przycisk_zamkniecia = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!otwarte) return;
    const poprzednie = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    przycisk_zamkniecia.current?.focus();
    const przy_klawiszu = (zdarzenie: KeyboardEvent) => {
      if (zdarzenie.key === 'Escape') zamykanie();
    };
    window.addEventListener('keydown', przy_klawiszu);
    return () => {
      document.body.style.overflow = poprzednie;
      window.removeEventListener('keydown', przy_klawiszu);
    };
  }, [otwarte, zamykanie]);

  if (!otwarte) return null;

  return (
    <div className={`fixed inset-0 z-[200] flex items-center justify-center overflow-y-auto p-2 sm:p-6 ${przyciemnienie}`} onMouseDown={(zdarzenie) => zdarzenie.target === zdarzenie.currentTarget && zamykanie()}>
      {tlo}
      <div role="dialog" aria-modal="true" aria-labelledby={idTytulu} className={`relative my-auto w-full overflow-hidden rounded-panel ${WYGLAD_PANELU[wyglad]} ${klasyOkna}`}>
        <button
          ref={przycisk_zamkniecia}
          type="button"
          onClick={zamykanie}
          aria-label={etykietaZamkniecia}
          className={`absolute right-3 top-3 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-2 ${WYGLAD_PRZYCISKU[wyglad]} transition-transform duration-200 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marka-chaber`}
        >
          <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
            <path d="M4 4 L16 16 M16 4 L4 16" />
          </svg>
        </button>
        {children}
      </div>
    </div>
  );
}

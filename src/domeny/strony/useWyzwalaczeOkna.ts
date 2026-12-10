'use client';

import { useCallback, useEffect, useState } from 'react';

// Wyzwalacze okna "Zostaw numer". Reczne otwarcie (przycisk gdziekolwiek na stronie) dziala zawsze; otwarcie samo dziala tylko na komputerze,
// raz na sesje przegladarki i tylko do konca kodu zniżkowego. Na telefonie okno zaslanialoby caly ekran, wiec tam otwiera sie wylacznie na klikniecie.
// Samo otwarcie: po 22 sekundach, po powrocie na gore po przewinieciu do pakietow albo gdy kursor jedzie ku gornej krawedzi (zamkniecie karty), po minimum 15 sekundach.
const ZDARZENIE_OTWARCIA = 'whiteslope:otworz-okno-oddzwonienia';
const KLUCZ_SESJI = 'okno-oddzwonienia-pokazane';
const CZAS_DO_POKAZANIA_MS = 22_000;
const MINIMALNY_CZAS_DLA_WYJSCIA_MS = 15_000;
const ID_SEKCJI_PAKIETOW = 'pakiety';

export function otwieranie_okna_oddzwonienia() {
  window.dispatchEvent(new Event(ZDARZENIE_OTWARCIA));
}

const czy_trwa_wpisywanie = () => {
  const aktywny = document.activeElement;
  return aktywny instanceof HTMLInputElement || aktywny instanceof HTMLTextAreaElement;
};

export function useWyzwalaczeOkna(koniec_kodu_ms: number) {
  const [otwarte, ustawianie_otwarcia] = useState(false);
  const zamykanie = useCallback(() => ustawianie_otwarcia(false), []);

  useEffect(() => {
    const otwieranie_reczne = () => ustawianie_otwarcia(true);
    window.addEventListener(ZDARZENIE_OTWARCIA, otwieranie_reczne);

    const czy_komputer = window.matchMedia('(min-width: 768px) and (hover: hover)').matches;
    let pokazane = false;
    try {
      pokazane = sessionStorage.getItem(KLUCZ_SESJI) === '1';
    } catch {
      // przegladarka bez dostepu do pamieci sesji: okno moze sie pokazac raz na zaladowanie strony
    }
    const czas_wejscia = Date.now();

    const pokazanie_samo = () => {
      if (pokazane || Date.now() >= koniec_kodu_ms || czy_trwa_wpisywanie()) return;
      pokazane = true;
      try {
        sessionStorage.setItem(KLUCZ_SESJI, '1');
      } catch {
        // patrz wyzej
      }
      ustawianie_otwarcia(true);
    };

    let sprzatanie = () => {};
    if (czy_komputer && !pokazane) {
      const zegar = setTimeout(pokazanie_samo, CZAS_DO_POKAZANIA_MS);
      let doszlo_do_pakietow = false;
      const przy_przewijaniu = () => {
        const pakiety = document.getElementById(ID_SEKCJI_PAKIETOW);
        if (pakiety && pakiety.getBoundingClientRect().top < window.innerHeight * 0.5) doszlo_do_pakietow = true;
        if (doszlo_do_pakietow && window.scrollY < window.innerHeight * 0.4) pokazanie_samo();
      };
      const przy_wyjezdzie_kursora = (zdarzenie: MouseEvent) => {
        if (!zdarzenie.relatedTarget && zdarzenie.clientY <= 0 && Date.now() - czas_wejscia > MINIMALNY_CZAS_DLA_WYJSCIA_MS) pokazanie_samo();
      };
      window.addEventListener('scroll', przy_przewijaniu, { passive: true });
      document.addEventListener('mouseout', przy_wyjezdzie_kursora);
      sprzatanie = () => {
        clearTimeout(zegar);
        window.removeEventListener('scroll', przy_przewijaniu);
        document.removeEventListener('mouseout', przy_wyjezdzie_kursora);
      };
    }

    return () => {
      window.removeEventListener(ZDARZENIE_OTWARCIA, otwieranie_reczne);
      sprzatanie();
    };
  }, [koniec_kodu_ms]);

  return { otwarte, zamykanie };
}

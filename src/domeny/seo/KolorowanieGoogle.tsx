'use client';

import { useEffect } from 'react';

// Slowo "Google" w naglowkach (h2-h6) dostaje kolory liter Google; w h1, w zwyklym tekscie i w FAQ zostaje bez zmian.
// Uzywamy CSS Custom Highlight API: kolory sa nakladane na zakresy tekstu bez zmieniania drzewa DOM,
// wiec nie kolidujemy z Reactem, a tresci doladowywane pozniej (LazyMount, FAQ) lapie obserwator.
const SLOWO = 'Google';
const KOLORY_LITER = ['#4285F4', '#EA4335', '#FBBC05', '#4285F4', '#34A853', '#EA4335'] as const;
const NAGLOWKI = 'h2, h3, h4, h5, h6';
// Sekcja FAQ zostaje bez kolorow: pytania z "Google" maja jednolity kolor tekstu.
const WYJATKI = '#faq';

type ZbiorPodswietlen = Set<Range>;
type RejestrPodswietlen = Map<string, ZbiorPodswietlen>;

function pobieranie_rejestru(): RejestrPodswietlen | null {
  const rejestr = (CSS as unknown as { highlights?: RejestrPodswietlen }).highlights;
  const Podswietlenie = (window as unknown as { Highlight?: unknown }).Highlight;
  return rejestr && Podswietlenie ? rejestr : null;
}

function zbieranie_zakresow(korzen: Element): Range[][] {
  const zakresy: Range[][] = KOLORY_LITER.map(() => []);
  const przechodzenie = document.createTreeWalker(korzen, NodeFilter.SHOW_TEXT);
  for (let wezel = przechodzenie.nextNode(); wezel; wezel = przechodzenie.nextNode()) {
    const rodzic = wezel.parentElement;
    const tekst = wezel.nodeValue ?? '';
    if (!rodzic || !tekst.includes(SLOWO) || !rodzic.closest(NAGLOWKI) || rodzic.closest(WYJATKI)) continue;
    for (let pozycja = tekst.indexOf(SLOWO); pozycja !== -1; pozycja = tekst.indexOf(SLOWO, pozycja + SLOWO.length)) {
      KOLORY_LITER.forEach((_, numer) => {
        const zakres = document.createRange();
        zakres.setStart(wezel, pozycja + numer);
        zakres.setEnd(wezel, pozycja + numer + 1);
        zakresy[numer].push(zakres);
      });
    }
  }
  return zakresy;
}

export function KolorowanieGoogle() {
  useEffect(() => {
    const rejestr = pobieranie_rejestru();
    const korzen = document.querySelector('main[data-spis]');
    if (!rejestr || !korzen) return;
    const Podswietlenie = (window as unknown as { Highlight: new (...zakresy: Range[]) => ZbiorPodswietlen }).Highlight;

    let klatka = 0;
    const odswiezanie = () => {
      klatka = 0;
      zbieranie_zakresow(korzen).forEach((zakresy, numer) => rejestr.set(`google-${numer}`, new Podswietlenie(...zakresy)));
    };
    const planowanie = () => {
      if (!klatka) klatka = requestAnimationFrame(odswiezanie);
    };

    odswiezanie();
    const obserwator = new MutationObserver(planowanie);
    obserwator.observe(korzen, { childList: true, subtree: true, characterData: true });
    return () => {
      obserwator.disconnect();
      cancelAnimationFrame(klatka);
      KOLORY_LITER.forEach((_, numer) => rejestr.delete(`google-${numer}`));
    };
  }, []);

  return (
    <style>{KOLORY_LITER.map((kolor, numer) => `::highlight(google-${numer}){color:${kolor};}`).join('')}</style>
  );
}

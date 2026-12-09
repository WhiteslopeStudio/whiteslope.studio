'use client';

import { useEffect, useRef } from 'react';
import { useRozmiar } from '@/wspolne/hooki/useRozmiar';
import { LICZBA_WIERSZY_TABLICY, SCENY_TABLICY, wybieranie_sceny, type KolorSceny } from './scenyPikseli';

// Tablica z kwadratowych pikseli (11 wierszy po ok. 14 px, czyli pol modulu 28 px; tyle kolumn, ile miesci sie rowno w szerokosci), bez odstepow miedzy polami (puste pola sa biale i bez ramek).
// Odtwarza scene z scenyPikseli.ts (teraz: grube szare strzalki w prawo i historia krokow). Kazda scena ma jeden kolor, kolory sie nie mieszaja.
// Rysunek idzie na jednym elemencie canvas, wiec jest lekki. Animacja staje, gdy tablica jest poza ekranem albo karta jest w tle,
// a przy ustawieniu systemu "ogranicz ruch" rysuje sie jedna nieruchoma klatka. Sceny: scenyPikseli.ts. Dekoracja, bez zdarzen myszy.
const BOK_DOCELOWY_DESKTOP = 14;
const BOK_DOCELOWY_MOBILE = 10;
const PROG_DESKTOPU = 768;
const ODSTEP_KLATEK_MS = 33;
const SCENA_NIERUCHOMA = 0;

const KOLORY: Record<KolorSceny, { zmienna: string; zapas: string }> = {
  niebieski: { zmienna: '--color-marka-niebieski', zapas: '#0070ff' },
  czarny: { zmienna: '--color-marka-czern', zapas: '#0a0a0a' },
  karmazyn: { zmienna: '--color-marka-pomarancz', zapas: '#dc143c' },
  bialy: { zmienna: '--color-marka-biel', zapas: '#ffffff' },
  szary: { zmienna: '--color-zinc-100', zapas: '#f4f4f5' },
};

function odczytywanie_koloru(zmienna: string, zapas: string) {
  const wartosc = getComputedStyle(document.documentElement).getPropertyValue(zmienna).trim();
  return wartosc || zapas;
}

export function TablicaPikseli({ className = '' }: { className?: string }) {
  const pole = useRef<HTMLDivElement>(null);
  const plotno = useRef<HTMLCanvasElement>(null);
  const { szerokosc } = useRozmiar(pole, { szerokosc: 0, wysokosc: 0 });
  const bok_docelowy = szerokosc >= PROG_DESKTOPU ? BOK_DOCELOWY_DESKTOP : BOK_DOCELOWY_MOBILE;
  const kolumny = szerokosc ? Math.max(8, Math.round(szerokosc / bok_docelowy)) : 0;
  const bok = kolumny ? szerokosc / kolumny : 0;
  const wysokosc = bok * LICZBA_WIERSZY_TABLICY;

  useEffect(() => {
    const element = plotno.current;
    if (!element || !kolumny) return;
    const kontekst = element.getContext('2d');
    if (!kontekst) return;

    const gestosc = Math.min(window.devicePixelRatio || 1, 2);
    element.width = Math.round(szerokosc * gestosc);
    element.height = Math.round(wysokosc * gestosc);
    kontekst.setTransform(gestosc, 0, 0, gestosc, 0, 0);

    const koloryt = Object.fromEntries(
      (Object.keys(KOLORY) as KolorSceny[]).map((klucz) => [klucz, odczytywanie_koloru(KOLORY[klucz].zmienna, KOLORY[klucz].zapas)]),
    ) as Record<KolorSceny, string>;

    const rysowanie = (czas_ms: number, nieruchoma = false) => {
      kontekst.clearRect(0, 0, szerokosc, wysokosc);
      const wybrana = nieruchoma
        ? { scena: SCENY_TABLICY[SCENA_NIERUCHOMA], czas_ms: SCENY_TABLICY[SCENA_NIERUCHOMA].czas_ms * 0.9, mnoznik: 1 }
        : wybieranie_sceny(czas_ms);
      kontekst.fillStyle = koloryt[wybrana.scena.kolor];
      for (const [x, y, alfa] of wybrana.scena.rysowanie(wybrana.czas_ms, kolumny, LICZBA_WIERSZY_TABLICY)) {
        if (x < 0 || y < 0 || x >= kolumny || y >= LICZBA_WIERSZY_TABLICY) continue;
        kontekst.globalAlpha = Math.max(0, Math.min(1, alfa * wybrana.mnoznik));
        const lewo = Math.round(x * bok);
        const gora = Math.round(y * bok);
        kontekst.fillRect(lewo, gora, Math.round((x + 1) * bok) - lewo, Math.round((y + 1) * bok) - gora);
      }
      kontekst.globalAlpha = 1;
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      rysowanie(0, true);
      return;
    }

    let widoczna = true;
    let ostatnia_klatka = 0;
    let numer_klatki = 0;
    const start = performance.now();
    const obserwator = new IntersectionObserver(([wpis]) => {
      widoczna = wpis.isIntersecting;
    });
    obserwator.observe(element);

    const klatka = (teraz: number) => {
      numer_klatki = requestAnimationFrame(klatka);
      if (!widoczna || document.hidden || teraz - ostatnia_klatka < ODSTEP_KLATEK_MS) return;
      ostatnia_klatka = teraz;
      rysowanie(teraz - start);
    };
    numer_klatki = requestAnimationFrame(klatka);

    return () => {
      cancelAnimationFrame(numer_klatki);
      obserwator.disconnect();
    };
  }, [kolumny, bok, szerokosc, wysokosc]);

  return (
    <div aria-hidden="true" className={`pointer-events-none relative bg-marka-biel ${className}`}>
      <div ref={pole} className="w-full" style={{ height: wysokosc || 220 }}>
        {kolumny > 0 && <canvas ref={plotno} className="block" style={{ width: szerokosc, height: wysokosc }} />}
      </div>
    </div>
  );
}

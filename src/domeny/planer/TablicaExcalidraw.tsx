"use client";

import "@excalidraw/excalidraw/index.css";
import { Excalidraw, convertToExcalidrawElements } from "@excalidraw/excalidraw";
import type { ExcalidrawImperativeAPI } from "@excalidraw/excalidraw/types";
import { useEffect, useMemo, useRef, useState } from "react";
import type { DodawanaKarteczka } from "./karteczka";

const KLUCZ_ZAPISU = "planer-tablica";
const SZEROKOSC_KARTECZKI = 460;
const MARGINES_KARTECZKI = 22;
const ROZMIAR_CZCIONKI = 16;
const ODSTEP_MIEDZY_KARTECZKAMI = 40;

function odczytywanie_zapisu() {
  try {
    const surowe = window.localStorage.getItem(KLUCZ_ZAPISU);
    return surowe ? JSON.parse(surowe) : [];
  } catch {
    return [];
  }
}

type Wlasciwosci = {
  dodawana: DodawanaKarteczka | null;
  po_dodaniu: () => void;
};

// Tablica Excalidraw (biblioteka open source) osadzona w planerze. Zapis tylko w przeglądarce użytkownika.
export default function TablicaExcalidraw({ dodawana, po_dodaniu }: Wlasciwosci) {
  // Najcieńsza kreska jako ustawienie początkowe (1 = cienka w Excalidraw).
  const poczatkowe = useMemo(
    () => ({
      elements: odczytywanie_zapisu(),
      appState: { currentItemStrokeWidth: 1 },
    }),
    [],
  );
  const zegar = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [api, ustawianie_api] = useState<ExcalidrawImperativeAPI | null>(null);

  const zapisywanie = (elementy: readonly unknown[]) => {
    if (zegar.current) clearTimeout(zegar.current);
    zegar.current = setTimeout(() => {
      try {
        window.localStorage.setItem(KLUCZ_ZAPISU, JSON.stringify(elementy));
      } catch {
        // brak miejsca albo zablokowany zapis: tablica nadal działa
      }
    }, 600);
  };

  // Wklejanie karteczki z okazją: pod ostatnim elementem, w grupie, z kluczem, który blokuje duplikat.
  useEffect(() => {
    if (!api || !dodawana) return;
    const istniejace = api.getSceneElements();
    const znaleziona = istniejace.find((element) => element.customData?.okazja === dodawana.klucz);
    let do_pokazania = znaleziona ? [znaleziona] : [];

    if (!znaleziona) {
      const lewo = istniejace.length ? Math.min(...istniejace.map((element) => element.x)) : 0;
      const dol = istniejace.length ? Math.max(...istniejace.map((element) => element.y + element.height)) : -ODSTEP_MIEDZY_KARTECZKAMI;
      const x = lewo;
      const y = dol + ODSTEP_MIEDZY_KARTECZKAMI;
      const tekst = [dodawana.tytul.toUpperCase(), "", ...dodawana.linie].join("\n");
      const wysokosc = Math.ceil((dodawana.linie.length + 2) * ROZMIAR_CZCIONKI * 1.3) + 2 * MARGINES_KARTECZKI;
      const grupa = `karteczka-${dodawana.klucz}-${dodawana.numer}`;

      const elementy = convertToExcalidrawElements([
        {
          type: "rectangle",
          x,
          y,
          width: SZEROKOSC_KARTECZKI,
          height: wysokosc,
          backgroundColor: "#fdf0f3",
          strokeColor: "#c9788a",
          strokeWidth: 1,
          roundness: { type: 3 },
          roughness: 0,
        },
        {
          type: "text",
          x: x + MARGINES_KARTECZKI,
          y: y + MARGINES_KARTECZKI,
          text: tekst,
          fontSize: ROZMIAR_CZCIONKI,
          fontFamily: 2,
          strokeColor: "#1f2430",
        },
      ]).map((element) => ({ ...element, groupIds: [grupa], customData: { okazja: dodawana.klucz } }));

      api.updateScene({ elements: [...istniejace, ...elementy] });
      do_pokazania = elementy;
    }

    // Krótka zwłoka: zakładka z tablicą dopiero się pokazuje, a przewinięcie potrzebuje jej rozmiaru.
    // Bez sprzątania: po_dodaniu zeruje dodawaną karteczkę, a przewinięcie ma i tak dojść do skutku.
    setTimeout(() => {
      api.scrollToContent(do_pokazania, { fitToViewport: true, viewportZoomFactor: 0.5, animate: true });
    }, 200);
    po_dodaniu();
  }, [api, dodawana, po_dodaniu]);

  return (
    <Excalidraw
      langCode="pl-PL"
      initialData={poczatkowe}
      excalidrawAPI={ustawianie_api}
      onChange={(elementy) => zapisywanie(elementy)}
    />
  );
}

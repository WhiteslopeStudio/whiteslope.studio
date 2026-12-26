"use client";

import { useCallback, useEffect, useRef } from "react";
import { ZnakStrzalki } from "@/wspolne/ui/ZnakStrzalki";
import { MiesiacPlanera } from "./MiesiacPlanera";
import type { Okazja, TerminOkazji } from "./okazje";
import { useTresciPlanera } from "./tresci";

type Pozycja = { okazja: Okazja; termin: TerminOkazji };

const MIESIACE = Array.from({ length: 12 }, (_, numer) => numer);
const KWARTALY = [0, 1, 2, 3];
const KOLORY_KWARTALOW = ["#8fa8e0", "#86c4a8", "#e6b866", "#e08fa3"];
// Szerokość pasa przy krawędziach, w którym kalendarz sam przewija się za myszką.
const STREFA_KRAWEDZI = 150;
const PREDKOSC_MAX = 16;

// Kalendarz roczny w układzie jak w aplikacji: miesiące jako kolumny, nad nimi pasy kwartałów.
// Na dużym ekranie widać około 6 miesięcy, resztę pokazuje przewijanie: kółkiem, strzałkami albo myszką dosuniętą do krawędzi.
export function KalendarzRoczny({
  rok,
  pozycje_miesiaca,
  wybieranie,
  dodawanie_na_tablice,
  aktualny_miesiac,
  miesiac_startowy,
}: {
  rok: number;
  pozycje_miesiaca: (numer: number) => Pozycja[];
  wybieranie: (pozycja: Pozycja) => void;
  dodawanie_na_tablice: (pozycja: Pozycja) => void;
  aktualny_miesiac: number;
  miesiac_startowy: number;
}) {
  const t = useTresciPlanera();
  const ramka = useRef<HTMLDivElement>(null);
  const kierunek = useRef(0);
  const predkosc = useRef(0);
  const klatka = useRef<number | null>(null);
  const pierwsze = useRef(true);

  const przewijanie_do_miesiaca = useCallback(
    (numer: number, plynnie: boolean) => {
      const el = ramka.current;
      if (!el) return;
      const kolumna = el.scrollWidth / 12;
      el.scrollTo({
        left: kolumna * numer,
        behavior: plynnie ? "smooth" : "auto",
      });
    },
    [],
  );

  useEffect(() => {
    przewijanie_do_miesiaca(miesiac_startowy, !pierwsze.current);
    pierwsze.current = false;
  }, [rok, miesiac_startowy, przewijanie_do_miesiaca]);

  const krok = useCallback(() => {
    const el = ramka.current;
    if (!el || kierunek.current === 0) {
      klatka.current = null;
      return;
    }
    el.scrollLeft += kierunek.current * predkosc.current;
    klatka.current = requestAnimationFrame(krok);
  }, []);

  const ruch_myszy = (e: React.MouseEvent) => {
    const el = ramka.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const od_prawej = r.right - e.clientX;
    const od_lewej = e.clientX - r.left;
    if (od_prawej < STREFA_KRAWEDZI) {
      kierunek.current = 1;
      predkosc.current =
        ((STREFA_KRAWEDZI - od_prawej) / STREFA_KRAWEDZI) * PREDKOSC_MAX;
    } else if (od_lewej < STREFA_KRAWEDZI) {
      kierunek.current = -1;
      predkosc.current =
        ((STREFA_KRAWEDZI - od_lewej) / STREFA_KRAWEDZI) * PREDKOSC_MAX;
    } else {
      kierunek.current = 0;
    }
    if (kierunek.current !== 0 && klatka.current === null) {
      klatka.current = requestAnimationFrame(krok);
    }
  };

  const zatrzymanie = () => {
    kierunek.current = 0;
  };

  useEffect(
    () => () => {
      if (klatka.current !== null) cancelAnimationFrame(klatka.current);
    },
    [],
  );

  const przesuniecie = (strona: 1 | -1) => {
    const el = ramka.current;
    if (!el) return;
    el.scrollBy({
      left: strona * (el.scrollWidth / 12) * 3,
      behavior: "smooth",
    });
  };

  const przycisk =
    "flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white/10";

  return (
    <div className="flex flex-col gap-3">
      <div className="flex justify-end gap-2">
        <button
          type="button"
          aria-label={t.zakladki.wLewo}
          onClick={() => przesuniecie(-1)}
          className={przycisk}
        >
          <ZnakStrzalki className="h-4 w-4 rotate-180" />
        </button>
        <button
          type="button"
          aria-label={t.zakladki.wPrawo}
          onClick={() => przesuniecie(1)}
          className={przycisk}
        >
          <ZnakStrzalki className="h-4 w-4" />
        </button>
      </div>
      <div style={{ containerType: "inline-size" }}>
        <div
          ref={ramka}
          onMouseMove={ruch_myszy}
          onMouseLeave={zatrzymanie}
          className="overflow-x-auto overscroll-x-contain rounded-karta border border-white/10 [scrollbar-color:rgba(255,255,255,0.25)_transparent] [scrollbar-width:thin]"
        >
          <div className="grid grid-cols-[repeat(12,max(86cqw,0px))] md:grid-cols-[repeat(12,max(230px,16.6667cqw))]">
            {KWARTALY.map((kwartal) => (
              <div
                key={kwartal}
                className="col-span-3 flex items-center border-b border-r border-white/10 bg-[#0d1017]"
                style={{
                  boxShadow: `inset 0 -3px 0 ${KOLORY_KWARTALOW[kwartal]}`,
                }}
              >
                <span className="sticky left-0 flex items-center gap-3 px-4 py-4">
                  <span
                    aria-hidden="true"
                    className="h-3 w-3 shrink-0 rounded-full"
                    style={{ backgroundColor: KOLORY_KWARTALOW[kwartal] }}
                  />
                  <span className="flex items-baseline gap-3">
                    <span className="hero-mobile-h1 text-[24px] leading-tight md:text-[32px]">
                      {t.kwartaly[kwartal]}
                    </span>
                    <span className="hidden text-[15px] text-white/55 lg:inline">
                      {`${t.miesiaceKrotkie[kwartal * 3]} - ${t.miesiaceKrotkie[kwartal * 3 + 2]}`}
                    </span>
                  </span>
                </span>
              </div>
            ))}
            {MIESIACE.map((numer) => (
              <MiesiacPlanera
                key={numer}
                numer={numer}
                pozycje={pozycje_miesiaca(numer)}
                wybieranie={wybieranie}
                dodawanie_na_tablice={dodawanie_na_tablice}
                aktualny={numer === aktualny_miesiac}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

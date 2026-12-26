"use client";

import { useState } from "react";
import { LinkJezykowy } from "@/wspolne/i18n/LinkJezykowy";
import { ZnakStrzalki } from "@/wspolne/ui/ZnakStrzalki";
import { BannerPlanera } from "./BannerPlanera";
import { ReklamyPlanera } from "./ReklamyPlanera";
import { useTresciPlanera } from "./tresci";
import { type IdZakladki, ZnakZakladki } from "./ZnakiZakladek";

export const ZAKLADKI: readonly IdZakladki[] = [
  "kalendarz",
  "rozmowa",
  "strategia",
  "marka",
  "pomysly",
  "tydzien",
  "analiza",
  "notatki",
  "wiedza",
];
// Zakładki, które mają już zawartość. Pozostałe pokazują tylko podgląd.
export const DZIALAJACE: readonly IdZakladki[] = ["kalendarz", "rozmowa"];

type Podglad = { id: IdZakladki; gora: number; lewo: number };

type Wlasciwosci = {
  aktywna: IdZakladki;
  wybieranie: (id: IdZakladki) => void;
  zwiniety: boolean;
  przelaczanie_zwiniecia: () => void;
};

const KRZYWA = "ease-[cubic-bezier(0.22,1,0.36,1)]";

// Lewy, ciemny pasek planera od krawędzi ekranu, jak w aplikacji: zakładki, nasze usługi (jako reklama) i baner na samym dole.
// Zwijanie i rozwijanie to płynna zmiana szerokości z krzywą przyspieszenia. Na telefonie zakładki i usługi są poziomymi paskami.
export function PanelBocznyPlanera({
  aktywna,
  wybieranie,
  zwiniety,
  przelaczanie_zwiniecia,
}: Wlasciwosci) {
  const t = useTresciPlanera();
  const [podglad, ustawianie_podgladu] = useState<Podglad | null>(null);

  const klikniecie = (id: IdZakladki) => {
    if (DZIALAJACE.includes(id)) {
      ustawianie_podgladu(null);
      wybieranie(id);
      return;
    }
    ustawianie_podgladu(podglad?.id === id ? null : { id, gora: 0, lewo: 0 });
  };

  const pokazywanie_podgladu = (id: IdZakladki, element: HTMLElement) => {
    const ramka = element.getBoundingClientRect();
    ustawianie_podgladu({ id, gora: ramka.top, lewo: ramka.right + 14 });
  };

  const znikanie = `transition-[opacity,max-height,margin] duration-500 ${KRZYWA} ${zwiniety ? "lg:pointer-events-none lg:m-0 lg:max-h-0 lg:opacity-0" : "lg:max-h-[600px] lg:opacity-100"} lg:shrink-0 lg:overflow-hidden`;

  return (
    <aside className="relative z-20 min-w-0 max-md:hidden border-b border-white/10 bg-[#0a0d14] text-white lg:sticky lg:top-[calc(70px+var(--wysokosc-paska,0px))] lg:h-[calc(100svh-70px-var(--wysokosc-paska,0px))] lg:self-start lg:border-b-0 lg:border-r">
      <button
        type="button"
        onClick={przelaczanie_zwiniecia}
        aria-label={zwiniety ? t.zakladki.rozwin : t.zakladki.zwin}
        title={zwiniety ? t.zakladki.rozwin : t.zakladki.zwin}
        className="absolute -right-3.5 top-5 z-30 hidden h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#0a0d14] text-white transition-colors hover:bg-[#1b2030] lg:flex"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={`h-3.5 w-3.5 transition-transform duration-500 ${KRZYWA} ${zwiniety ? "rotate-180" : ""}`}
        >
          <path d="M14.5 6l-6 6 6 6" />
        </svg>
      </button>
      <nav
        aria-label={t.zakladki.etykieta}
        onMouseLeave={() => ustawianie_podgladu(null)}
        className="flex flex-col px-6 py-4 lg:h-full lg:overflow-y-auto lg:overflow-x-hidden lg:p-4"
      >
        <ul className="flex gap-2 overflow-x-auto lg:flex-col lg:gap-1 lg:overflow-visible">
          {ZAKLADKI.map((id) => {
            const dziala = DZIALAJACE.includes(id);
            const wybrana = id === aktywna;
            return (
              <li key={id} className="shrink-0">
                <button
                  type="button"
                  aria-current={wybrana ? "page" : undefined}
                  title={t.zakladki.lista[id].nazwa}
                  onMouseEnter={(e) =>
                    !dziala && pokazywanie_podgladu(id, e.currentTarget)
                  }
                  onFocus={(e) =>
                    !dziala && pokazywanie_podgladu(id, e.currentTarget)
                  }
                  onBlur={() => ustawianie_podgladu(null)}
                  onClick={() => klikniecie(id)}
                  className={`flex w-full cursor-pointer items-center gap-3 overflow-hidden h-11 rounded-full px-[13px] text-left text-[14px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 ${
                    wybrana
                      ? "bg-white text-black"
                      : "border border-white/15 text-zinc-300 hover:bg-white/10 lg:border-transparent"
                  }`}
                >
                  <ZnakZakladki
                    id={id}
                    className="h-[18px] w-[18px] shrink-0"
                  />
                  <span
                    className={`whitespace-nowrap transition-opacity duration-300 ${zwiniety ? "lg:opacity-0" : ""}`}
                  >
                    {t.zakladki.lista[id].nazwa}
                  </span>
                  {!dziala && (
                    <span
                      className={`ml-auto hidden rounded-full bg-white/10 px-1.5 py-0.5 text-[10px] font-medium text-zinc-400 transition-opacity duration-300 lg:inline ${zwiniety ? "lg:opacity-0" : ""}`}
                    >
                      {t.zakladki.wkrotce}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
        {podglad && (
          <div className="mt-3 rounded-karta border border-white/10 bg-[#12151d] p-5 lg:hidden">
            <PodgladZakladki id={podglad.id} />
          </div>
        )}

        <div className={`mt-6 ${znikanie}`}>
          <div className="lg:min-w-[260px]">
            <p className="mb-2 px-1 text-[12px] font-medium uppercase tracking-[0.06em] text-zinc-500">
              {t.zakladki.uslugi}
            </p>
            <ReklamyPlanera />
          </div>
        </div>

        <div className={`mt-auto hidden pt-6 lg:block ${znikanie}`}>
          <BannerPlanera className="lg:min-w-[260px]" />
        </div>
      </nav>
      {podglad && (
        <div
          role="tooltip"
          style={{ top: podglad.gora, left: podglad.lewo }}
          className="pointer-events-none fixed z-50 hidden w-[300px] rounded-karta border border-white/10 bg-[#12151d] p-5 text-white shadow-[0_18px_50px_rgba(0,0,0,0.5)] lg:block"
        >
          <PodgladZakladki id={podglad.id} />
        </div>
      )}
    </aside>
  );
}

export function PodgladZakladki({ id }: { id: IdZakladki }) {
  const t = useTresciPlanera();
  const zakladka = t.zakladki.lista[id];
  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex items-center justify-between gap-3">
        <p className="hero-mobile-h1 text-[17px] leading-tight">
          {zakladka.nazwa}
        </p>
        <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-zinc-300">
          {t.zakladki.wkrotce}
        </span>
      </div>
      <p className="text-[14px] leading-relaxed text-zinc-400">
        {zakladka.opis}
      </p>
      <p className="mt-1 text-[12px] font-medium uppercase tracking-[0.06em] text-zinc-500">
        {t.zakladki.wCzym}
      </p>
      <ul className="flex flex-col gap-1.5">
        {zakladka.punkty.map((punkt) => (
          <li
            key={punkt}
            className="flex gap-2.5 text-[14px] leading-snug text-zinc-200"
          >
            <span
              aria-hidden="true"
              className="mt-[7px] h-1.5 w-1.5 shrink-0 bg-zinc-500"
            />
            {punkt}
          </li>
        ))}
      </ul>
    </div>
  );
}

"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { PrzelacznikPigulek } from "@/wspolne/ui/PrzelacznikPigulek";
import { Przycisk } from "@/wspolne/ui/Przycisk";
import { budowanie_kalendarza, pobieranie_pliku } from "./ics";
import { liczenie_roku_planera } from "./rokPlanera";
import { KartaOkazji } from "./KartaOkazji";
import { MenuMobilnePlanera } from "./MenuMobilnePlanera";
import { ZDARZENIE_MENU_PLANERA } from "./menuPlanera";
import { ReklamyPlanera } from "./ReklamyPlanera";
import { PanelBocznyPlanera } from "./PanelBocznyPlanera";
import { TablicaPlanera } from "./TablicaPlanera";
import { budowanie_karteczki, type DodawanaKarteczka, type Karteczka } from "./karteczka";
import type { IdZakladki } from "./ZnakiZakladek";
import { StopkaPlanera } from "./StopkaPlanera";
import { KalendarzRoczny } from "./KalendarzRoczny";
import { KOLOR_ZNACZNIKA } from "./MiesiacPlanera";
import {
  BRANZE,
  lista_okazji_roku,
  WSZYSTKIE_BRANZE,
  type Branza,
  type Okazja,
  type TerminOkazji,
} from "./okazje";
import { useTresciPlanera } from "./tresci";

type Pozycja = { okazja: Okazja; termin: TerminOkazji };
type WyborBranzy = Branza | typeof WSZYSTKIE_BRANZE;

// Kolor każdego kwartału: ten sam w nagłówku, linii i numerach kroków.
const KOLORY_KWARTALOW = ["#8fa8e0", "#86c4a8", "#e6b866", "#e08fa3"];

export function StronaPlanera({ rokBazowy }: { rokBazowy: number }) {
  const t = useTresciPlanera();
  const [rokStart, ustawianie_roku_startu] = useState(rokBazowy);
  const [rok, ustawianie_roku] = useState(rokBazowy);
  const [branza, ustawianie_branzy] = useState<WyborBranzy>(WSZYSTKIE_BRANZE);
  const [zakladka, ustawianie_zakladki] = useState<IdZakladki>("kalendarz");
  const [zwiniety, ustawianie_zwiniecia] = useState(false);
  const [tablica_otwierana, ustawianie_tablicy] = useState(false);
  const [menu_mobilne, ustawianie_menu_mobilnego] = useState(false);
  const [dodawana, ustawianie_dodawanej] = useState<DodawanaKarteczka | null>(null);
  const [wybrana, ustawianie_wybranej] = useState<Pozycja | null>(null);
  // Na telefonie pokazujemy jeden miesiac naraz, na komputerze wszystkie
  const [miesiac, ustawianie_miesiaca] = useState(() => new Date().getMonth());
  const [dzis, ustawianie_dzis] = useState<{
    rok: number;
    miesiac: number;
  } | null>(null);

  // Rok bazowy pochodzi z serwera (może być z dnia budowy strony), więc w przeglądarce korygujemy go raz po załadowaniu.
  useEffect(() => {
    const teraz = new Date();
    const biezacy_rok = liczenie_roku_planera(teraz);
    ustawianie_dzis({ rok: teraz.getFullYear(), miesiac: teraz.getMonth() });
    ustawianie_roku_startu(biezacy_rok);
    ustawianie_roku(biezacy_rok);
    ustawianie_miesiaca(
      biezacy_rok > teraz.getFullYear() ? 0 : teraz.getMonth(),
    );
  }, []);

  // Hamburger w nagłówku serwisu (na telefonie) przełącza menu planera
  useEffect(() => {
    const przelaczanie = () => ustawianie_menu_mobilnego((stan) => !stan);
    window.addEventListener(ZDARZENIE_MENU_PLANERA, przelaczanie);
    return () => window.removeEventListener(ZDARZENIE_MENU_PLANERA, przelaczanie);
  }, []);

  const tryb_tablicy = zakladka === "rozmowa";
  const wybieranie_zakladki = (id: IdZakladki) => {
    if (id === "rozmowa") {
      // Przy każdym wejściu na tablicę chowamy menu, żeby tablica miała całą szerokość
      ustawianie_zwiniecia(true);
      ustawianie_tablicy(true);
    }
    ustawianie_zakladki(id);
  };

  // Przycisk z karty okazji: wysyła karteczkę na tablicę i od razu przełącza na tę zakładkę
  const dodawanie_na_tablice = (karteczka: Karteczka) => {
    ustawianie_dodawanej({ ...karteczka, numer: Date.now() });
    wybieranie_zakladki("rozmowa");
    ustawianie_wybranej(null);
  };
  const konczenie_dodawania = useCallback(() => ustawianie_dodawanej(null), []);

  const pozycje = useMemo(() => lista_okazji_roku(rok, branza), [rok, branza]);
  const pozycje_miesiaca = (numer: number) =>
    pozycje.filter(({ termin }) => termin.od.getUTCMonth() === numer);

  // Lata zależą od roku bazowego, a nie od wybranego, żeby po przejściu na następny rok dało się wrócić.
  const pozycje_roku = [
    { id: String(rokStart), nazwa: String(rokStart) },
    { id: String(rokStart + 1), nazwa: String(rokStart + 1) },
  ] as const;
  const pozycje_branz = [
    { id: WSZYSTKIE_BRANZE, nazwa: t.kontrolki.wszystkie },
    ...BRANZE.map((id) => ({ id, nazwa: t.branze[id] })),
  ] as const;

  const nazwa_branzy =
    branza === WSZYSTKIE_BRANZE
      ? t.kontrolki.wszystkieBranzeKrotko
      : t.branze[branza];

  const pobieranie_kalendarza = () => {
    const opisy = Object.fromEntries(
      pozycje.map(({ okazja }) => {
        const opis = t.okazje[okazja.id as keyof typeof t.okazje];
        return [
          okazja.id,
          { nazwa: opis.nazwa, opis: opis.praktyki[0], start: t.karta.start },
        ];
      }),
    );
    pobieranie_pliku(
      budowanie_kalendarza(pozycje, rok, opisy),
      `planer-marketingowy-${rok}.ics`,
    );
  };

  return (
    <div className="bg-white text-zinc-950">
      <style>{"footer{display:none !important}"}</style>

      <section
        className={`grid grid-cols-[minmax(0,1fr)] transition-[grid-template-columns] duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${zwiniety ? "lg:grid-cols-[76px_minmax(0,1fr)]" : "lg:grid-cols-[292px_minmax(0,1fr)]"} max-md:pt-[61px] md:pt-[calc(70px+var(--wysokosc-paska,0px))] ${tryb_tablicy ? "" : "min-h-[100svh]"}`}
      >
        <PanelBocznyPlanera
          aktywna={zakladka}
          wybieranie={wybieranie_zakladki}
          zwiniety={zwiniety}
          przelaczanie_zwiniecia={() => ustawianie_zwiniecia(!zwiniety)}
        />
        <div
          className={`relative isolate min-w-0 ${tryb_tablicy ? "bg-white" : "bg-[#05070d] text-white"}`}
        >
          {tablica_otwierana && (
            <div className={tryb_tablicy ? "" : "hidden"}>
              <TablicaPlanera dodawana={dodawana} po_dodaniu={konczenie_dodawania} />
            </div>
          )}
          <div
            className={`flex min-w-0 flex-col gap-8 px-6 py-8 md:px-10 md:py-10 ${zakladka === "kalendarz" ? "" : "hidden"}`}
          >
            <div className="relative isolate overflow-hidden rounded-panel border border-white/10 bg-black px-6 pb-10 pt-7 md:px-10 md:pb-10 md:pt-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10"
                style={{
                  background:
                    "radial-gradient(120% 80% at 50% 125%, #3d6bff 0%, rgba(53,97,255,0.65) 28%, rgba(53,97,255,0.2) 52%, rgba(53,97,255,0) 75%)",
                }}
              />
              <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(320px,380px)] lg:items-center lg:gap-12">
                <div>
                  <p className="text-[14px] font-medium text-white/60">
                    {t.hero.nadtytul}
                  </p>
                  <h1 className="hero-mobile-h1 mt-2 text-[28px] leading-[1.1] tracking-tight md:text-[38px]">
                    {`${t.wstep.kalendarz} ${rok}`}
                  </h1>
                  <p className="mt-3 max-w-[640px] text-[14px] leading-relaxed text-white/75 md:text-[17px]">
                    {t.hero.opis}
                  </p>
                </div>
                <ol className="flex flex-col gap-3">
                  {t.wstep.kroki.map((krok, numer) => (
                    <li
                      key={krok.tytul}
                      className="flex items-start gap-4 border-t border-white/15 pt-3"
                    >
                      <span
                        className="hero-mobile-h1 w-6 shrink-0 text-[26px] leading-none"
                        style={{ color: KOLORY_KWARTALOW[numer] }}
                      >
                        {numer + 1}
                      </span>
                      <span className="flex flex-col">
                        <span className="text-[15px] font-medium md:text-[16px]">
                          {krok.tytul}
                        </span>
                        <span className="text-[12.5px] leading-snug text-white/60 md:text-[13.5px]">
                          {krok.opis}
                        </span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="flex flex-col gap-5 md:flex-row md:flex-wrap md:items-end md:gap-8">
              <div className="flex flex-col gap-2">
                <p className="text-[13px] font-medium text-white/60">
                  {t.kontrolki.rok}
                </p>
                <PrzelacznikPigulek
                  pozycje={pozycje_roku}
                  wybrana={String(rok)}
                  wybieranie={(id) => ustawianie_roku(Number(id))}
                  wyglad="ciemny"
                  etykieta={t.kontrolki.rok}
                />
              </div>
              <div className="flex min-w-0 flex-col gap-2">
                <p className="text-[13px] font-medium text-white/60">
                  {t.kontrolki.branza}
                </p>
                <PrzelacznikPigulek
                  pozycje={pozycje_branz}
                  wybrana={branza}
                  wybieranie={ustawianie_branzy}
                  wyglad="ciemny"
                  etykieta={t.kontrolki.branza}
                />
              </div>
              <p className="text-[13px] leading-snug text-white/70 md:pb-2.5 md:text-[14px]">
                <span className="font-medium text-white">{nazwa_branzy}</span>
                {`: ${pozycje.length} ${t.kontrolki.liczba} w ${rok}`}
              </p>
              <div className="md:ml-auto">
                <Przycisk
                  kolor="bialy"
                  wariant="obrys"
                  rozmiar="maly"
                  onClick={pobieranie_kalendarza}
                >
                  {t.kontrolki.ics}
                </Przycisk>
              </div>
            </div>

            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[12px] text-white/70 md:text-[13px]">
              {(Object.keys(t.typy) as (keyof typeof t.typy)[]).map((typ) => (
                <li key={typ} className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className={`h-2.5 w-2.5 ${KOLOR_ZNACZNIKA[typ]}`}
                  />
                  {t.typy[typ]}
                </li>
              ))}
            </ul>

            <KalendarzRoczny
              rok={rok}
              pozycje_miesiaca={pozycje_miesiaca}
              wybieranie={ustawianie_wybranej}
              dodawanie_na_tablice={(pozycja) =>
                dodawanie_na_tablice(budowanie_karteczki(pozycja, t, rok))
              }
              aktualny_miesiac={dzis && dzis.rok === rok ? dzis.miesiac : -1}
              miesiac_startowy={miesiac}
            />

            <p className="max-w-[760px] text-[12px] leading-relaxed text-white/50 md:text-[13px]">
              {t.koniec.uwaga}
            </p>
          </div>
        </div>
      </section>

      {!tryb_tablicy && (
        <div className="bg-[#05070d] px-6 pb-8 pt-2 text-white md:hidden">
          <p className="mb-2 px-1 text-[12px] font-medium uppercase tracking-[0.06em] text-zinc-500">
            {t.zakladki.uslugi}
          </p>
          <ReklamyPlanera />
        </div>
      )}

      {!tryb_tablicy && <StopkaPlanera />}

      <MenuMobilnePlanera
        otwarte={menu_mobilne}
        zamykanie={() => ustawianie_menu_mobilnego(false)}
        aktywna={zakladka}
        wybieranie={wybieranie_zakladki}
      />

      <KartaOkazji
        pozycja={wybrana}
        zamykanie={() => ustawianie_wybranej(null)}
      />
    </div>
  );
}

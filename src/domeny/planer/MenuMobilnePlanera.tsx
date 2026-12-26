"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Przycisk } from "@/wspolne/ui/Przycisk";
import { DZIALAJACE, PodgladZakladki, ZAKLADKI } from "./PanelBocznyPlanera";
import { useTresciPlanera } from "./tresci";
import { type IdZakladki, ZnakZakladki } from "./ZnakiZakladek";

type Wlasciwosci = {
  otwarte: boolean;
  zamykanie: () => void;
  aktywna: IdZakladki;
  wybieranie: (id: IdZakladki) => void;
};

// Menu planera na telefonie: otwiera je hamburger z nagłówka serwisu (na stronie planera nie otwiera on menu serwisu).
// Zawiera tylko zakładki planera i powrót na stronę główną. Zakładki bez zawartości pokazują podgląd po dotknięciu.
export function MenuMobilnePlanera({ otwarte, zamykanie, aktywna, wybieranie }: Wlasciwosci) {
  const t = useTresciPlanera();
  const [podglad, ustawianie_podgladu] = useState<IdZakladki | null>(null);

  const klikniecie = (id: IdZakladki) => {
    if (DZIALAJACE.includes(id)) {
      ustawianie_podgladu(null);
      wybieranie(id);
      zamykanie();
      return;
    }
    ustawianie_podgladu(podglad === id ? null : id);
  };

  return (
    <AnimatePresence>
      {otwarte && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex md:hidden"
        >
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="absolute inset-0 flex h-full w-full flex-col overflow-y-auto bg-[#0a0d14] text-white"
          >
            <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-4 py-2.5">
              <p className="hero-mobile-h1 text-[18px] leading-tight">{t.menuMobilne.tytul}</p>
              <button
                type="button"
                onClick={zamykanie}
                aria-label={t.menuMobilne.zamknij}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors active:bg-white/20"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-5 w-5">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            <nav aria-label={t.zakladki.etykieta} className="flex flex-col gap-1 px-4 pt-4">
              {ZAKLADKI.map((id) => {
                const dziala = DZIALAJACE.includes(id);
                const wybrana = id === aktywna;
                return (
                  <div key={id}>
                    <button
                      type="button"
                      aria-current={wybrana ? "page" : undefined}
                      onClick={() => klikniecie(id)}
                      className={`flex h-12 w-full cursor-pointer items-center gap-3 rounded-full px-4 text-left text-[16px] font-medium transition-colors ${wybrana ? "bg-white text-black" : "text-zinc-200 active:bg-white/10"}`}
                    >
                      <ZnakZakladki id={id} className="h-5 w-5 shrink-0" />
                      <span>{t.zakladki.lista[id].nazwa}</span>
                      {!dziala && (
                        <span className="ml-auto rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-medium text-zinc-400">
                          {t.zakladki.wkrotce}
                        </span>
                      )}
                    </button>
                    {podglad === id && (
                      <div className="mx-1 mb-2 mt-1 rounded-karta border border-white/10 bg-[#12151d] p-4">
                        <PodgladZakladki id={id} />
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            <div className="mt-auto px-6 pb-8 pt-8">
              <Przycisk href="/" kolor="bialy" wariant="obrys" rozmiar="maly" onClick={zamykanie} className="h-12 w-full justify-center">
                {t.menuMobilne.stronaGlowna}
              </Przycisk>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

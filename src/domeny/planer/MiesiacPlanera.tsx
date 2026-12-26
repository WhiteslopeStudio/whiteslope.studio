"use client";

import { useState } from "react";
import { IlustracjaMiesiaca } from "./IlustracjaMiesiaca";
import { ZnakStrzalki } from "@/wspolne/ui/ZnakStrzalki";
import { ZnakTablicy } from "./ZnakiZakladek";
import { zapis_terminu } from "./formatowanie";
import { BRANZE, type Okazja, TerminOkazji, TypOkazji } from "./okazje";
import { useTresciPlanera } from "./tresci";

type Pozycja = { okazja: Okazja; termin: TerminOkazji };

export const KOLOR_ZNACZNIKA: Record<TypOkazji, string> = {
  sprzedaz: "bg-[#c9788a]",
  swieto: "bg-[#7d96c9]",
  sezon: "bg-[#8a8f98]",
};

// Kolumna jednego miesiąca w kalendarzu przewijanym w poziomie: nagłówek, rysunek, lista okazji i wskazówka.
// Tło jest ciemnoszare, jaśniejsze od tła strony, a każda okazja po najechaniu zalewa się jasnym tłem od lewej do prawej.
export function MiesiacPlanera({
  numer,
  pozycje,
  wybieranie,
  dodawanie_na_tablice,
  aktualny = false,
}: {
  numer: number;
  pozycje: Pozycja[];
  wybieranie: (pozycja: Pozycja) => void;
  dodawanie_na_tablice: (pozycja: Pozycja) => void;
  aktualny?: boolean;
}) {
  const t = useTresciPlanera();
  const [najechana, ustawianie_najechanej] = useState<string | null>(null);

  return (
    <div className="flex h-full min-w-0 flex-col border-r border-white/10 bg-[#141821]">
      <div className="flex flex-col items-start gap-0.5 px-4 pb-1 pt-5">
        <h3
          className={`hero-mobile-h1 text-[26px] leading-tight md:text-[30px] ${aktualny ? "rounded-full bg-white px-3 text-black" : ""}`}
        >
          {t.miesiace[numer]}
        </h3>
        <span className="text-[13px] text-white/55 md:text-[14px]">
          {pozycje.length} {t.kontrolki.liczba}
        </span>
      </div>
      <div className="px-4 pt-3">
        <IlustracjaMiesiaca numer={numer} className="h-28! rounded-karta" />
      </div>
      {pozycje.length === 0 ? (
        <p className="px-4 pt-4 text-[14px] leading-relaxed text-white/55 md:text-[15px]">
          {t.kontrolki.puste}
        </p>
      ) : (
        <ul className="mt-4 flex flex-col border-t border-white/10">
          {pozycje.map((pozycja) => {
            const opis = t.okazje[pozycja.okazja.id as keyof typeof t.okazje];
            const aktywna = najechana === pozycja.okazja.id;
            return (
              <li
                key={pozycja.okazja.id}
                onMouseEnter={() => ustawianie_najechanej(pozycja.okazja.id)}
                onMouseLeave={() => ustawianie_najechanej(null)}
                className="relative border-b border-white/10"
              >
                <button
                  type="button"
                  onClick={() => wybieranie(pozycja)}
                  onFocus={() => ustawianie_najechanej(pozycja.okazja.id)}
                  onBlur={() => ustawianie_najechanej(null)}
                  className="relative flex w-full cursor-pointer items-start gap-3 overflow-hidden px-4 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/40"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-0 origin-left bg-white/[0.09] transition-transform duration-[650ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${aktywna ? "scale-x-100" : "scale-x-0"}`}
                  />
                  <span
                    aria-hidden="true"
                    className={`relative mt-[4px] h-3 w-3 shrink-0 ${KOLOR_ZNACZNIKA[pozycja.okazja.typ]}`}
                  />
                  <span className="relative flex min-w-0 flex-1 flex-col gap-1">
                    <span className="text-[13.5px] font-medium leading-[20px] text-white/65 md:text-[14.5px]">
                      {pozycja.okazja.id === "sezon_slubny"
                        ? `${t.karta.sezonDo} ${pozycja.termin.do.getUTCDate()} ${t.miesiaceDopelniacz[pozycja.termin.do.getUTCMonth()]}`
                        : zapis_terminu(
                            pozycja.termin.od,
                            pozycja.termin.do,
                            t.miesiaceDopelniacz,
                          )}
                    </span>
                    <span className="text-[16.5px] font-medium leading-snug text-white md:text-[18px]">
                      {opis.nazwa}
                    </span>
                    <span className="text-[12px] leading-snug text-white/45 md:text-[13px]">
                      {pozycja.okazja.branze.length === BRANZE.length
                        ? t.kontrolki.wszystkieBranzeKrotko
                        : pozycja.okazja.branze
                            .map((id) => t.branze[id])
                            .join(", ")}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={`relative mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${aktywna ? "border-[#e08fa3] bg-[#e08fa3] text-black" : "border-white/25 text-white/50"}`}
                  >
                    <ZnakStrzalki className="h-3.5 w-3.5" />
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => dodawanie_na_tablice(pozycja)}
                  aria-label={t.karta.naTablice}
                  className={`group/dodaj absolute right-4 top-[56px] z-10 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-white/25 text-white/70 transition-all duration-300 hover:border-white hover:bg-white hover:text-black focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${aktywna ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-1 opacity-0 [@media(hover:none)]:pointer-events-auto [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100"}`}
                >
                  <ZnakTablicy className="h-4 w-4" />
                  <span
                    role="tooltip"
                    className="pointer-events-none absolute right-full top-1/2 mr-2 -translate-y-1/2 whitespace-nowrap rounded-full border border-white/15 bg-black px-3 py-1 text-[12.5px] font-medium text-white opacity-0 transition-opacity duration-200 group-hover/dodaj:opacity-100 group-focus-visible/dodaj:opacity-100"
                  >
                    {t.karta.naTablice}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
      <div className="mt-auto px-4 pb-5 pt-5">
        <p className="min-h-[120px] text-[13.5px] leading-relaxed text-white/65 md:text-[14.5px]">
          <span className="font-medium text-[#e08fa3]">
            {t.kontrolki.wskazowka}:{" "}
          </span>
          {t.wskazowki[numer]}
        </p>
      </div>
    </div>
  );
}

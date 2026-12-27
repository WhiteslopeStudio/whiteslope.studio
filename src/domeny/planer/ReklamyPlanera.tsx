"use client";

import Image from "next/image";
import { useState } from "react";
import { LinkJezykowy } from "@/wspolne/i18n/LinkJezykowy";
import { ZnakStrzalki } from "@/wspolne/ui/ZnakStrzalki";
import { useTresciPlanera } from "./tresci";

const CZAS_REKLAMY_MS = 7000;

// Slider reklam w bocznym menu: w całości, w proporcjach 9:16 (bez przycinania), na całą szerokość menu (na telefonie węższy).
// Pod reklamą, na środku, są kropki: aktywna jest wydłużona i wypełnia się, pokazując kiedy reklama się zmieni (po najechaniu stoi w miejscu).
// Kliknięcie w kropkę przełącza reklamę. Dla jednej reklamy kropek nie ma.
export function ReklamyPlanera({ className = "", poczatek = 0, jasne = false }: { className?: string; poczatek?: number; jasne?: boolean }) {
  const t = useTresciPlanera();
  const [numer, ustawianie_numeru] = useState(poczatek % Math.max(t.reklamy.length, 1));
  const [wstrzymana, ustawianie_wstrzymania] = useState(false);
  const ilosc = t.reklamy.length;

  const przechodzenie_dalej = () => ustawianie_numeru((numer + 1) % ilosc);

  return (
    <div
      className={`mx-auto w-full max-w-[280px] lg:max-w-none ${className}`}
      onMouseEnter={() => ustawianie_wstrzymania(true)}
      onMouseLeave={() => ustawianie_wstrzymania(false)}
    >
      <div className="relative overflow-hidden rounded-karta shadow-[0_8px_24px_rgba(0,0,0,0.35)]">
        <div className="relative aspect-[9/16] w-full">
          {t.reklamy.map((reklama, indeks) => (
            <LinkJezykowy
              key={reklama.id}
              href={reklama.adres}
              aria-hidden={indeks !== numer}
              tabIndex={indeks === numer ? 0 : -1}
              className={`group absolute inset-0 block cursor-pointer overflow-hidden transition-opacity duration-700 ${indeks === numer ? "opacity-100" : "pointer-events-none opacity-0"}`}
            >
              <Image
                src={reklama.zdjecie}
                alt={reklama.alt}
                fill
                sizes="(min-width: 1024px) 292px, 280px"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[12px] font-medium text-black shadow-[0_6px_18px_rgba(0,0,0,0.3)] transition-colors duration-300 group-hover:bg-marka-niebieski group-hover:text-white"
              >
                {t.karta.oferta}
                <ZnakStrzalki className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
              </span>
            </LinkJezykowy>
          ))}
        </div>
      </div>
      <div className="mt-2 flex flex-col items-center gap-0.5">
        {ilosc > 1 && (
          <>
            <style>{`@keyframes pasek-reklamy { from { transform: scaleX(0); } to { transform: scaleX(1); } }`}</style>
            <div className="flex items-center gap-2">
              {t.reklamy.map((reklama, indeks) => (
                <button
                  key={reklama.id}
                  type="button"
                  onClick={() => ustawianie_numeru(indeks)}
                  aria-label={`${t.zakladki.reklamaNumer} ${indeks + 1}`}
                  aria-current={indeks === numer}
                  className="group/kropka cursor-pointer py-2"
                >
                  <span
                    className={`relative block h-1 overflow-hidden rounded-full ${jasne ? "bg-zinc-300 group-hover/kropka:bg-zinc-400" : "bg-white/25 group-hover/kropka:bg-white/45"} transition-all duration-300 ${indeks === numer ? "w-8" : "w-1.5"}`}
                  >
                    {indeks === numer && (
                      <span
                        key={`trwa-${numer}`}
                        className={`absolute inset-0 origin-left rounded-full ${jasne ? "bg-zinc-800" : "bg-white"}`}
                        style={{
                          animation: `pasek-reklamy ${CZAS_REKLAMY_MS}ms linear forwards`,
                          animationPlayState: wstrzymana ? "paused" : "running",
                        }}
                        onAnimationEnd={przechodzenie_dalej}
                      />
                    )}
                  </span>
                </button>
              ))}
            </div>
          </>
        )}
        <span className={`text-[11px] leading-none ${jasne ? "text-zinc-400" : "text-white/50"}`}>
          {t.zakladki.oznaczenieAi}
        </span>
      </div>
    </div>
  );
}

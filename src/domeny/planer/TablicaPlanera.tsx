"use client";

import dynamic from "next/dynamic";
import type { DodawanaKarteczka } from "./karteczka";
import { useTresciPlanera } from "./tresci";

// Excalidraw działa tylko w przeglądarce, więc ładujemy go dopiero po pierwszym wejściu w zakładkę.
const TablicaExcalidraw = dynamic(() => import("./TablicaExcalidraw"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center text-[14px] text-zinc-500">
      ...
    </div>
  ),
});

// Tablica na całą dostępną wysokość pod nagłówkiem strony, z krótką uwagą o zapisie.
export function TablicaPlanera({
  dodawana,
  po_dodaniu,
}: {
  dodawana: DodawanaKarteczka | null;
  po_dodaniu: () => void;
}) {
  const t = useTresciPlanera();
  return (
    <div className="flex h-[calc(100svh-70px-var(--wysokosc-paska,0px))] min-w-0 flex-col">
      <p className="border-b border-zinc-200 bg-zinc-50 px-4 py-2 text-[12px] leading-snug text-zinc-600">
        {t.zakladki.tablicaUwaga}
      </p>
      <div className="min-h-0 flex-1">
        <TablicaExcalidraw dodawana={dodawana} po_dodaniu={po_dodaniu} />
      </div>
    </div>
  );
}

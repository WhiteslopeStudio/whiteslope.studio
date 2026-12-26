"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { KRZYWA_ODSLANIANIA } from "./OdslonaZMaski";

// Karta lekko "patrzy" w stronę kursora: im bliżej prawego dolnego rogu, tym mocniej się przechyla.
// Działa tylko dla myszy, na ekranach dotykowych nic się nie dzieje.
export function PrzechylanieKarty({
  children,
  kat = 6,
  className = "",
}: {
  children: ReactNode;
  kat?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const przechylanie = (zdarzenie: PointerEvent<HTMLDivElement>) => {
    const element = ref.current;
    if (!element || zdarzenie.pointerType !== "mouse") return;
    const prostokat = element.getBoundingClientRect();
    const x = ((zdarzenie.clientX - prostokat.left) / prostokat.width) * 2 - 1;
    const y = ((zdarzenie.clientY - prostokat.top) / prostokat.height) * 2 - 1;
    element.style.transition = "transform 140ms ease-out";
    element.style.transform = `perspective(1100px) rotateX(${-y * kat}deg) rotateY(${x * kat}deg) scale3d(1.012, 1.012, 1)`;
  };

  const wyprostowanie = () => {
    const element = ref.current;
    if (!element) return;
    element.style.transition = `transform 900ms ${KRZYWA_ODSLANIANIA}`;
    element.style.transform =
      "perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
  };

  return (
    <div
      ref={ref}
      onPointerMove={przechylanie}
      onPointerLeave={wyprostowanie}
      className={`will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}

"use client";

import {
  useEffect,
  useRef,
  useState,
  type ElementType,
  type ReactNode,
} from "react";

// Krzywa wyjazdu: bardzo szybki start i długie, miękkie wyhamowanie (expo out).
export const KRZYWA_ODSLANIANIA = "cubic-bezier(0.16, 1, 0.3, 1)";

type Wlasciwosci = {
  children: ReactNode;
  // Opóźnienie startu w milisekundach, służy do kolejności: pierwszy element 0, kolejne coraz większe.
  opoznienie?: number;
  // Czas przejazdu w milisekundach.
  czas?: number;
  jako?: ElementType;
  className?: string;
};

// Zawartość wyjeżdża do góry spod niewidzialnej maski, gdy tylko wjedzie w pole widzenia.
// Maska jest przycięta tylko od góry i dołu, żeby cienie po bokach nie były ucinane.
export function OdslonaZMaski({
  children,
  opoznienie = 0,
  czas = 1100,
  jako: Znacznik = "div",
  className = "",
}: Wlasciwosci) {
  const ref = useRef<HTMLElement>(null);
  const [widoczne, ustawianie_widocznosci] = useState(false);
  const [zakonczone, ustawianie_zakonczenia] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const obserwator = new IntersectionObserver(
      ([wpis]) => {
        if (!wpis.isIntersecting) return;
        ustawianie_widocznosci(true);
        obserwator.disconnect();
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
    );
    obserwator.observe(element);
    return () => obserwator.disconnect();
  }, []);

  // Po zakończeniu przejazdu zdejmujemy maskę, żeby nic nie było przycinane (np. przechył karty).
  useEffect(() => {
    if (!widoczne) return;
    const zegar = setTimeout(
      () => ustawianie_zakonczenia(true),
      opoznienie + czas + 60,
    );
    return () => clearTimeout(zegar);
  }, [widoczne, opoznienie, czas]);

  return (
    <Znacznik
      ref={ref}
      className={className}
      style={{ clipPath: zakonczone ? "none" : "inset(0 -48px 0 -48px)" }}
    >
      <div
        className="h-full transition-transform motion-reduce:transform-none! motion-reduce:transition-none"
        style={{
          transform: widoczne ? "translateY(0)" : "translateY(108%)",
          transitionDuration: `${czas}ms`,
          transitionDelay: `${opoznienie}ms`,
          transitionTimingFunction: KRZYWA_ODSLANIANIA,
        }}
      >
        {children}
      </div>
    </Znacznik>
  );
}

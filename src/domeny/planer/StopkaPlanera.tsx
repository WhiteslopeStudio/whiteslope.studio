"use client";

import { LinkJezykowy } from "@/wspolne/i18n/LinkJezykowy";
import { useTresciPlanera } from "./tresci";

// Mała stopka na całą szerokość ekranu, zamiast dużej stopki serwisu (ta jest na tej stronie ukryta).
export function StopkaPlanera() {
  const t = useTresciPlanera();
  const klasa = "transition-colors hover:text-white";
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-white/10 bg-black px-6 py-4 text-[13px] text-zinc-500 md:px-10">
      <span>{`© ${new Date().getFullYear()} Whiteslope Studio. ${t.stopka.prawa}`}</span>
      <nav className="flex flex-wrap gap-x-6 gap-y-1">
        <LinkJezykowy href="/" className={klasa}>
          {t.stopka.strona}
        </LinkJezykowy>
        <LinkJezykowy href="/contact" className={klasa}>
          {t.stopka.kontakt}
        </LinkJezykowy>
        <LinkJezykowy href="/privacy&cookies/privacyPolicy" className={klasa}>
          {t.stopka.polityka}
        </LinkJezykowy>
      </nav>
    </div>
  );
}

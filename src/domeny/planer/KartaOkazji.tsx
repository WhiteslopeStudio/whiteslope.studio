"use client";

import { useEffect, useRef } from "react";
import { Przycisk } from "@/wspolne/ui/Przycisk";
import { zapis_dnia, zapis_terminu } from "./formatowanie";
import { BRANZE, type Okazja, type TerminOkazji, type TypOkazji } from "./okazje";
import { useTresciPlanera } from "./tresci";

const ID_TYTULU = "karta-okazji-tytul";

// Kolor przewodni panelu zależy od rodzaju okazji, w tej samej rodzinie co znaczniki w kalendarzu.
const KOLOR_TYPU: Record<TypOkazji, string> = {
  sprzedaz: "#e59aac",
  swieto: "#9db3e6",
  sezon: "#b4b9c2",
};

function NaglowekSekcji({ children, kolor }: { children: React.ReactNode; kolor: string }) {
  return (
    <h3 className="hero-mobile-h1 mb-4 flex items-center gap-3 text-[21px] leading-tight md:text-[24px]">
      <span aria-hidden="true" className="h-6 w-1 shrink-0 rounded-full" style={{ backgroundColor: kolor }} />
      {children}
    </h3>
  );
}

function ListaPunktow({
  naglowek,
  punkty,
  kolor,
}: {
  naglowek: string;
  punkty: readonly string[];
  kolor: string;
}) {
  return (
    <section>
      <NaglowekSekcji kolor={kolor}>{naglowek}</NaglowekSekcji>
      <ul className="flex flex-col gap-3">
        {punkty.map((punkt) => (
          <li key={punkt} className="flex gap-3 text-[15px] leading-relaxed text-white/75 md:text-[16px]">
            <span
              aria-hidden="true"
              className="mt-[10px] h-2 w-2 shrink-0 rounded-full"
              style={{ backgroundColor: kolor }}
            />
            <span>{punkt}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function KartaOkazji({
  pozycja,
  zamykanie,
}: {
  pozycja: { okazja: Okazja; termin: TerminOkazji } | null;
  zamykanie: () => void;
}) {
  const t = useTresciPlanera();
  const przewijany = useRef<HTMLDivElement>(null);
  const otwarte = pozycja !== null;
  const opis = pozycja
    ? t.okazje[pozycja.okazja.id as keyof typeof t.okazje]
    : null;
  const usluga = pozycja ? t.uslugi[pozycja.okazja.usluga] : null;

  const kolor = pozycja ? KOLOR_TYPU[pozycja.okazja.typ] : KOLOR_TYPU.sprzedaz;

  useEffect(() => {
    if (!otwarte) return;
    const klawisz = (zdarzenie: KeyboardEvent) => {
      if (zdarzenie.key === "Escape") zamykanie();
    };
    window.addEventListener("keydown", klawisz);
    return () => window.removeEventListener("keydown", klawisz);
  }, [otwarte, zamykanie]);

  // Po wybraniu innej okazji panel wraca na górę
  useEffect(() => {
    przewijany.current?.scrollTo({ top: 0 });
  }, [pozycja?.okazja.id]);

  return (
    <aside
      aria-labelledby={ID_TYTULU}
      aria-hidden={!otwarte}
      inert={!otwarte}
      className={`fixed z-40 flex flex-col overflow-hidden border border-white/10 bg-[#141821] text-white shadow-[0_24px_80px_rgba(0,0,0,0.55)] transition-transform duration-[550ms] ease-[cubic-bezier(0.22,1,0.36,1)] inset-x-0 bottom-0 max-h-[82svh] rounded-t-panel lg:inset-x-auto lg:bottom-4 lg:right-4 lg:top-[calc(70px+var(--wysokosc-paska,0px)+16px)] lg:max-h-none lg:w-[460px] lg:rounded-panel ${
        otwarte
          ? "translate-y-0 lg:translate-x-0"
          : "translate-y-full lg:translate-x-[calc(100%+24px)] lg:translate-y-0"
      }`}
    >
      <button
        type="button"
        onClick={zamykanie}
        aria-label={t.karta.zamknij}
        className="absolute right-3 top-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-200 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
      >
        <svg viewBox="0 0 16 16" aria-hidden="true" className="h-4 w-4" fill="none">
          <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </button>

      <div ref={przewijany} className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        {pozycja && opis && usluga && (
          <div className="flex flex-col gap-7 p-5 pb-8 pt-7 sm:p-7 sm:pb-9">
            <div className="relative -mx-5 -mt-7 border-b border-white/10 px-5 pb-6 pt-7 sm:-mx-7 sm:px-7">
              <div className="relative flex items-start gap-4 pr-12">
                <div
                  className="flex h-[72px] w-[72px] shrink-0 flex-col items-center justify-center rounded-karta border"
                  style={{ borderColor: `${kolor}66`, backgroundColor: `${kolor}1f`, color: kolor }}
                >
                  <span className="hero-mobile-h1 text-[30px] leading-none">{pozycja.termin.od.getUTCDate()}</span>
                  <span className="mt-1 text-[12px] font-medium uppercase tracking-[0.08em]">
                    {t.miesiaceKrotkie[pozycja.termin.od.getUTCMonth()]}
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="text-[13px] font-medium uppercase tracking-[0.08em]" style={{ color: kolor }}>
                    {t.typy[pozycja.okazja.typ]}
                  </p>
                  <h2
                    id={ID_TYTULU}
                    className="hero-mobile-h1 mt-1.5 text-[clamp(26px,3vw,32px)] leading-[1.15] tracking-tight text-balance"
                  >
                    {opis.nazwa}
                  </h2>
                </div>
              </div>
            </div>

            <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-3.5 rounded-karta bg-white/[0.05] p-5 text-[14px] md:text-[15px]">
              <dt className="text-white/50">{t.karta.termin}</dt>
              <dd className="font-medium">
                {zapis_terminu(
                  pozycja.termin.od,
                  pozycja.termin.do,
                  t.miesiaceDopelniacz,
                )}
              </dd>
              <dt className="text-white/50">{t.karta.start}</dt>
              <dd className="font-medium">
                {zapis_dnia(pozycja.termin.start, t.miesiaceDopelniacz)}
              </dd>
              <dt className="text-white/50">{t.karta.branza}</dt>
              <dd className="flex flex-wrap gap-1.5">
                {pozycja.okazja.branze.length === BRANZE.length ? (
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[12px]">
                    {t.kontrolki.wszystkieBranzeKrotko}
                  </span>
                ) : (
                  pozycja.okazja.branze.map((id) => (
                    <span
                      key={id}
                      className="rounded-full bg-white/10 px-2.5 py-0.5 text-[12px]"
                    >
                      {t.branze[id]}
                    </span>
                  ))
                )}
              </dd>
            </dl>

            <section>
              <NaglowekSekcji kolor={kolor}>{t.karta.dlaczego}</NaglowekSekcji>
              <p className="text-[15px] leading-relaxed text-white/75 md:text-[16px]">
                {opis.dlaczego}
              </p>
            </section>

            <ListaPunktow naglowek={t.karta.praktyki} punkty={opis.praktyki} kolor={kolor} />
            <ListaPunktow naglowek={t.karta.pomysly} punkty={opis.pomysly} kolor={kolor} />

            <section className="flex flex-col gap-3 rounded-karta bg-white/[0.05] p-5">
              <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-white/50">
                {t.karta.pomoc}
              </p>
              <h3 className="hero-mobile-h1 text-[20px] leading-tight md:text-[22px]">
                {usluga.nazwa}
              </h3>
              <p className="text-[15px] leading-relaxed text-white/75 md:text-[16px]">
                {opis.uslugaPowod}
              </p>
              <div className="mt-1 flex flex-wrap gap-3">
                <Przycisk
                  href={usluga.adres}
                  kolor="niebieski"
                  rozmiar="maly"
                  strzalka
                >
                  {t.karta.oferta}
                </Przycisk>
                <Przycisk
                  href="/contact"
                  kolor="bialy"
                  wariant="obrys"
                  rozmiar="maly"
                >
                  {t.karta.wycena}
                </Przycisk>
              </div>
            </section>
          </div>
        )}
      </div>
    </aside>
  );
}

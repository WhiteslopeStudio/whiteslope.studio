'use client';

import type { ReactNode } from 'react';
import { useWidocznosc } from '@/wspolne/hooki/useWidocznosc';
import { Przycisk } from '@/wspolne/ui/Przycisk';
import { useTresciWspolpracy } from './tresci';

export type TresciProcesu = {
  nadtytul: string;
  tytul: string;
  opis: string;
  faktura: string;
  przycisk: string;
  etapy: { tytul: string; opis: string }[];
};

// Pojedynczy etap: wielki numer w kolorze marki i opis, wjeżdżające przy przewijaniu
function Etap({ numer, tytul, opis }: { numer: number; tytul: string; opis: string }) {
  const { ref, widoczny } = useWidocznosc<HTMLDivElement>(0.35);

  return (
    <div
      ref={ref}
      className="grid grid-cols-[64px_minmax(0,1fr)] items-start gap-4 border-t border-zinc-300 py-7 md:grid-cols-[110px_minmax(0,1fr)] md:gap-6 md:py-9"
      style={{
        opacity: widoczny ? 1 : 0,
        transform: widoczny ? 'translateY(0)' : 'translateY(28px)',
        transition: 'opacity 0.7s ease-out, transform 0.7s cubic-bezier(0.22,1,0.36,1)',
      }}
    >
      <span
        aria-hidden="true"
        className="text-[44px] font-medium leading-[0.9] tracking-tight md:text-[72px]"
        style={{
          backgroundImage: 'linear-gradient(180deg, #3561ff 0%, rgba(53,97,255,0.3) 100%)',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          color: 'transparent',
          WebkitTextFillColor: 'transparent',
        }}
      >
        {String(numer).padStart(2, '0')}
      </span>
      <div>
        <h3 className="hero-mobile-h1 mb-2 text-[20px] leading-tight tracking-tight text-zinc-950 md:text-[24px]">{tytul}</h3>
        <p className="max-w-[640px] text-[15px] leading-relaxed text-zinc-600 md:text-[16px]">{opis}</p>
      </div>
    </div>
  );
}

// Sekcja "Jak wygląda współpraca": nad listą opcjonalny blok ("przed", np. film), a pod nim po lewej
// nagłówek z przyciskiem (przyklejony tylko na komputerze), po prawej lista etapów.
// Treści domyślnie pochodzą z domeny współpracy, a podstrona usługi może podać własne.
export default function ProcesWspolpracy({
  id, tresci: wlasne, przed, className = 'py-16 md:py-24',
}: {
  id?: string;
  tresci?: TresciProcesu;
  przed?: ReactNode;
  className?: string;
}) {
  const domyslne = useTresciWspolpracy();
  const tresci = wlasne ?? domyslne;

  return (
    <section id={id} className={`relative w-full scroll-mt-[90px] bg-zinc-100 ${className}`}>
      <div className="mx-auto w-full max-w-[1640px] px-6 md:px-12">
        {przed}
        <div className="grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
          <div className="relative">
            <div className="lg:sticky lg:top-32">
              <p className="mb-3 text-[16px] font-medium text-zinc-600 md:text-[18px]">{tresci.nadtytul}</p>
              <h2 className="hero-mobile-h1 mb-6 max-w-[460px] text-[clamp(28px,2.6vw,40px)] leading-[1.25] tracking-tight text-zinc-950 text-balance">
                {tresci.tytul}
              </h2>
              <p className="mb-8 max-w-[440px] text-[16px] leading-relaxed text-zinc-600 md:text-[17px]">
                {tresci.opis}
              </p>
              <p className="mb-6 text-[15px] font-semibold text-zinc-950">{tresci.faktura}</p>
              <Przycisk href="/contact" kolor="niebieski" strzalka>
                {tresci.przycisk}
              </Przycisk>
            </div>
          </div>

          <div className="border-b border-zinc-300">
            {tresci.etapy.map((etap, indeks) => (
              <Etap key={etap.tytul} numer={indeks + 1} tytul={etap.tytul} opis={etap.opis} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

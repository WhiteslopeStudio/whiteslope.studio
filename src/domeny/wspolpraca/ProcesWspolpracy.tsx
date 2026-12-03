'use client';

import { Phone } from 'lucide-react';
import { useWidocznosc } from '@/wspolne/hooki/useWidocznosc';
import { Przycisk } from '@/wspolne/ui/Przycisk';
import { useTresciWspolpracy } from './tresci';

// Pojedynczy etap: wielki numer w kolorze marki i opis, wjeżdżające przy przewijaniu
function Etap({ numer, tytul, opis }: { numer: number; tytul: string; opis: string }) {
  const { ref, widoczny } = useWidocznosc<HTMLDivElement>(0.35);

  return (
    <div
      ref={ref}
      className="grid grid-cols-[110px_minmax(0,1fr)] items-start gap-6 border-t border-zinc-300 py-9"
      style={{
        opacity: widoczny ? 1 : 0,
        transform: widoczny ? 'translateY(0)' : 'translateY(28px)',
        transition: 'opacity 0.7s ease-out, transform 0.7s cubic-bezier(0.22,1,0.36,1)',
      }}
    >
      <span
        aria-hidden="true"
        className="text-[72px] font-black leading-[0.9] tracking-tighter"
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
        <h3 className="hero-mobile-h1 mb-2 text-[24px] leading-tight tracking-tight text-zinc-950">{tytul}</h3>
        <p className="max-w-[640px] text-[16px] leading-relaxed text-zinc-600">{opis}</p>
      </div>
    </div>
  );
}

// Sekcja "Jak wygląda współpraca": po lewej przyklejony nagłówek z przyciskiem,
// po prawej lista etapów.
export default function ProcesWspolpracy() {
  const tresci = useTresciWspolpracy();

  return (
    <section className="relative w-full bg-zinc-100 py-24">
      <div className="mx-auto grid w-full max-w-[1640px] grid-cols-[minmax(0,4fr)_minmax(0,7fr)] gap-16 px-12">
        <div className="relative">
          <div className="sticky top-32">
            <p className="mb-3 text-[18px] font-medium text-zinc-600">{tresci.nadtytul}</p>
            <h2 className="hero-mobile-h1 mb-6 max-w-[460px] text-[clamp(28px,2.6vw,40px)] leading-[1.25] tracking-tight text-zinc-950 text-balance">
              {tresci.tytul}
            </h2>
            <p className="mb-8 max-w-[440px] text-[17px] leading-relaxed text-zinc-600">
              {tresci.opis}
            </p>
            <p className="mb-6 text-[15px] font-semibold text-zinc-950">{tresci.faktura}</p>
            <Przycisk href="/contact" kolor="niebieski" ikona={<Phone className="h-4 w-4" />} strzalka>
              {tresci.przycisk}
            </Przycisk>
          </div>
        </div>

        <div>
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

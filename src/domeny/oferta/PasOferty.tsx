'use client';

import { MozaikaKwadratow } from '@/wspolne/ui/MozaikaKwadratow';
import { useTresciOferty } from './tresci';
// Niebieski pas z napisem "Nasza oferta" nad sekcjami usług na desktopie. Pas ma pionowy
// gradient: u góry głębszy błękit, a na dole dokładnie ten kolor, od którego zaczyna się
// gradient sekcji ze stronami. Dzięki temu pas odcina się od strony nad nim, a z sekcją
// poniżej łączy się bez ostrej krawędzi.
export default function NaszaOferta({
  tytul,
  opis,
}: {
  tytul?: string;
  opis?: string;
}) {
  const tresci = useTresciOferty();
  return (
    <section
      className="relative w-full overflow-hidden bg-linear-to-b from-marka-blekit to-marka-mgielka"
    >
      <MozaikaKwadratow />

      <div className="relative mx-auto w-full max-w-[1640px] px-6 pb-0 pt-14 md:px-12">
        <h2 className="hero-mobile-h1 text-[clamp(32px,3.2vw,48px)] leading-[1.15] tracking-tight text-zinc-950">
          {tytul ?? tresci.tytul}
        </h2>
        <p className="mt-3 max-w-[560px] text-[16px] font-medium leading-relaxed text-zinc-800">
          {opis ?? tresci.opis}
        </p>
      </div>

      {/* Separator pod nagłówkiem: cienka linia na całą szerokość sekcji */}
      <div aria-hidden="true" className="relative mt-10 h-px w-full bg-zinc-950/25" />
    </section>
  );
}

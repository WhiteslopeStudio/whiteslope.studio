'use client';

import { MozaikaKwadratow } from '@/wspolne/ui/MozaikaKwadratow';
import { Przycisk } from '@/wspolne/ui/Przycisk';
import { useTresciOferty } from './tresci';

const MAKSYMALNA_LICZBA_PROB = 15;
const ODSTEP_OD_GORY = 72;

// Przewija do sekcji usługi. Sekcje poniżej pierwszego ekranu montują się dopiero przy zbliżaniu do widoku,
// więc najpierw przewijamy do końca tego pasa, a potem ponawiamy szukanie, aż sekcja się pojawi.
function przechodzenie_do_sekcji(id: string, proba = 0) {
  const sekcja = document.getElementById(id);
  if (sekcja) {
    window.scrollTo({ top: sekcja.getBoundingClientRect().top + window.scrollY - ODSTEP_OD_GORY, behavior: 'smooth' });
    return;
  }
  if (proba === 0) document.getElementById('oferta')?.scrollIntoView({ block: 'end', behavior: 'smooth' });
  if (proba < MAKSYMALNA_LICZBA_PROB) window.setTimeout(() => przechodzenie_do_sekcji(id, proba + 1), 150);
}
// Niebieski pas z napisem "Nasza oferta" nad sekcjami usług na desktopie. Pas ma pionowy
// gradient: u góry głębszy błękit, a na dole dokładnie ten kolor, od którego zaczyna się
// gradient sekcji ze stronami. Dzięki temu pas odcina się od strony nad nim, a z sekcją
// poniżej łączy się bez ostrej krawędzi.
export default function NaszaOferta({
  tytul,
  opis,
  skroty = false,
}: {
  tytul?: string;
  opis?: string;
  skroty?: boolean;
}) {
  const tresci = useTresciOferty();
  return (
    <section
      id="oferta"
      className="relative w-full overflow-hidden bg-linear-to-b from-marka-blekit to-marka-mgielka"
    >
      <MozaikaKwadratow />

      <div className="relative mx-auto w-full max-w-[1640px] px-6 pb-0 pt-16 md:px-12">
        <h2 className="hero-mobile-h1 text-[clamp(36px,10vw,42px)] leading-[1.05] tracking-tight text-zinc-950 md:text-[clamp(32px,3.2vw,48px)] md:leading-[1.15]">
          {tytul ?? tresci.tytul}
        </h2>
        <p className="mt-4 max-w-[560px] text-[16px] font-medium leading-relaxed text-zinc-800 md:mt-3 md:text-[16px]">
          {opis ?? tresci.opis}
        </p>
        {skroty && (
          <div className="mt-6 flex flex-nowrap gap-1.5 md:hidden">
            {[
              { id: 'websites', nazwa: tresci.skroty.strony },
              { id: 'automation', nazwa: tresci.skroty.automatyzacja },
              { id: 'marketing', nazwa: tresci.skroty.marketing },
            ].map((skrot) => (
              <Przycisk key={skrot.id} kolor="czarny" wariant="obrys" rozmiar="maly" onClick={() => przechodzenie_do_sekcji(skrot.id)} className="!px-3">
                {skrot.nazwa}
              </Przycisk>
            ))}
          </div>
        )}
      </div>

      {/* Separator pod nagłówkiem: cienka linia na całą szerokość sekcji; na telefonie z okrągłym czarnym znakiem strzałki w dół (autorski SVG), który kieruje do kart usług */}
      <div className="relative mt-12 w-full pb-6 md:mt-10 md:pb-0">
        <div aria-hidden="true" className="h-px w-full bg-zinc-950/25" />
        <span aria-hidden="true" className="absolute right-6 top-0 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-zinc-950 text-white md:hidden">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 5v14M6 13l6 6 6-6" />
          </svg>
        </span>
      </div>
    </section>
  );
}

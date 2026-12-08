import { NaglowekRozdzielony } from '@/wspolne/ui/NaglowekRozdzielony';
import { Przycisk } from '@/wspolne/ui/Przycisk';
import { Sekcja } from '@/wspolne/ui/Sekcja';
import { useTresciUslugiStron } from './tresciUslugiStron';

// Pas "Zobacz projekt swojej strony, zanim zapłacisz": plaski i spokojny, bez rysunkow i szkla (efekty sa wyzej na stronie).
// Wysrodkowany wstep, pod nim trzy kroki obok siebie, kazdy z cienka linia u gory i numerem, na koncu przycisk.
export function PasWizualizacji() {
  const t = useTresciUslugiStron();
  const { nadtytul, tytul, opis, punkty, przycisk } = t.pasWizualizacji;

  return (
    <Sekcja tlo="szare">
      <NaglowekRozdzielony uklad="srodek" nadtytul={nadtytul} tytul={tytul} opis={opis} />

      <ol className="mt-14 grid gap-10 md:mt-20 md:grid-cols-3 md:gap-8">
        {punkty.map((punkt, numer) => (
          <li key={punkt.tytul} className="border-t border-marka-czern/25 pt-6">
            <p className="text-[14px] text-marka-niebieski">{String(numer + 1).padStart(2, '0')}</p>
            <h3 className="hero-mobile-h1 mt-3 text-[clamp(20px,1.7vw,24px)] leading-[1.2] tracking-tight">{punkt.tytul}</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-marka-czern/70">{punkt.opis}</p>
          </li>
        ))}
      </ol>

      <div className="mt-12 flex justify-center">
        <Przycisk href={`#${t.formularz.id}`} kolor="czarny" strzalka>{przycisk}</Przycisk>
      </div>
    </Sekcja>
  );
}

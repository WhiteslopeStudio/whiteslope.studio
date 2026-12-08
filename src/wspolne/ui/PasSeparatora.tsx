// Separator miedzy czesciami sekcji na czarnym tle. Pas wychodzi z lewej krawedzi ekranu i ciagnie sie az do prawej krawedzi ekranu,
// zwezajac sie schodkowo: gruby niebieski, polowa wysokosci ciemnoszary, a na koncu cienki bialy, ktory znika za krawedzia.
// Bez skosow i cieni (styl plaski, Etap 132). Rodzic musi miec "overflow-hidden" (pas wystaje poza ramke tresci po obu stronach)
// i ciemne tlo.
const ODCINKI = [
  { klasa: 'bg-marka-chaber', wysokosc: 'h-full', szerokosc: 'basis-[64%]' },
  { klasa: 'bg-zinc-800', wysokosc: 'h-1/2', szerokosc: 'basis-[18%]' },
  { klasa: 'bg-marka-biel', wysokosc: 'h-[16%]', szerokosc: 'flex-1' },
];

export function PasSeparatora({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`relative flex h-7 items-end gap-1.5 md:h-11 md:gap-2 ${className}`}>
      {ODCINKI.map((odcinek, indeks) => (
        <span key={odcinek.klasa} className={`relative ${odcinek.szerokosc} ${odcinek.wysokosc} ${odcinek.klasa}`}>
          {indeks === 0 && <span className={`absolute right-full top-0 h-full w-screen ${odcinek.klasa}`} />}
          {indeks === ODCINKI.length - 1 && <span className={`absolute left-full top-0 h-full w-screen ${odcinek.klasa}`} />}
        </span>
      ))}
    </div>
  );
}

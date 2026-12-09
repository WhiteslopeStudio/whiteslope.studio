// Rysunek tla dla sekcji procesu: kreta, przerywana droga z szescioma przystankami (po jednym na etap) i flaga na mecie, plus siatka krzyzykow.
// Rysowany w kodzie jedna cienka linia (1 px niezalezna od skalowania); kolor z koloru tekstu rodzica (currentColor).
// Rodzic musi miec "relative" i "overflow-hidden"; rysunek jest dekoracja, wiec nie ma tekstu alternatywnego. Jest tylko w tej sekcji (nie powtarza RysunekTla).
const PRZYSTANKI: Array<[number, number]> = [[70, 430], [210, 340], [350, 392], [490, 250], [630, 296], [740, 120]];

// Siatka malych krzyzykow o zadanym kroku.
function krzyzyki(x: number, y: number, kolumny: number, rzedy: number, krok: number, bok = 4) {
  const odcinki: string[] = [];
  for (let wiersz = 0; wiersz < rzedy; wiersz += 1) {
    for (let kolumna = 0; kolumna < kolumny; kolumna += 1) {
      const sx = x + kolumna * krok;
      const sy = y + wiersz * krok;
      odcinki.push(`M${sx - bok} ${sy}h${bok * 2}M${sx} ${sy - bok}v${bok * 2}`);
    }
  }
  return odcinki.join('');
}

const KRZYZYKI = krzyzyki(520, 40, 8, 3, 32);

export function RysunekDrogi({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 800 500" preserveAspectRatio="xMaxYMin meet" className={`h-full w-full ${className}`} fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke">
      <path d={KRZYZYKI} />
      <path d="M70 430C120 430 150 340 210 340S300 392 350 392 440 250 490 250 580 296 630 296 720 190 740 120" strokeDasharray="5 7" strokeWidth="1.4" />
      {PRZYSTANKI.map(([x, y], numer) => (
        <g key={numer}>
          <circle cx={x} cy={y} r="16" />
          <circle cx={x} cy={y} r="5" className="fill-current" />
        </g>
      ))}
      <path d="M740 120V58l34 12-34 12" strokeWidth="1.6" />
    </svg>
  );
}

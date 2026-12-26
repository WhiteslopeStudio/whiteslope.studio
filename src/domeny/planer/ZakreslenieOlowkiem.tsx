// Odręczne zakreślenie czerwonym długopisem, które rysuje się, gdy `aktywne` jest prawdą (najechanie albo fokus na wierszu;
// rodzic ma pozycję "relative"). Każdy wiersz dostaje inne kółko (inny początek, wybieg i nałożenie linii), więc nie wyglądają jak kopie.
// Po zjechaniu kreska cofa się, więc przy przejściu z jednej okazji na drugą jedno zakreślenie znika, a drugie się rysuje.
// Przerwa kreski jest w pikselach (non-scaling-stroke), dlatego 1400 jest większe niż każdy obwód zakreślenia.
const KSZTALTY: readonly string[][] = [
  // kółko z zakładką na górze
  ['M22 12C80 3 210 0 270 10C298 17 300 52 276 64C214 80 96 80 30 69C4 60 2 26 26 14C60 4 140 5 214 8'],
  // kółko zaczęte od lewego dołu, z większym wybiegiem
  ['M30 66C8 50 6 24 36 12C90 -2 220 -2 268 14C300 28 296 62 262 70C190 82 90 82 44 68C20 60 14 40 40 22'],
  // kółko zaczęte od prawej strony, lekko pochylone
  ['M270 14C230 2 100 0 40 12C8 22 4 56 36 68C100 82 220 80 266 66C298 54 296 24 258 10C230 2 190 4 150 6'],
  // dwa nałożone kółka
  ['M24 22C60 4 220 0 272 18C300 34 284 66 236 72C150 82 50 76 20 54C4 38 14 24 40 14', 'M60 10C140 2 240 8 280 30C292 50 250 74 170 76'],
  // ciasne kółko zaczęte od środka góry
  ['M150 6C80 4 14 18 10 42C8 66 80 78 160 76C240 74 296 62 292 38C290 14 220 4 140 8C110 10 90 12 70 18'],
];

export function ZakreslenieOlowkiem({
  aktywne,
  wariant = 0,
}: {
  aktywne: boolean;
  wariant?: number;
}) {
  const sciezki = KSZTALTY[wariant % KSZTALTY.length];
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 300 80"
      preserveAspectRatio="none"
      className="pointer-events-none absolute -inset-x-2 -inset-y-1 h-[calc(100%+8px)] w-[calc(100%+16px)] overflow-visible"
    >
      {sciezki.map((opis) => (
        <path
          key={opis}
          d={opis}
          fill="none"
          stroke="#dc143c"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          strokeDasharray="1400"
          opacity="0.9"
          className="motion-reduce:transition-none"
          style={{
            strokeDashoffset: aktywne ? 0 : 1400,
            transition: `stroke-dashoffset ${aktywne ? 800 : 500}ms cubic-bezier(0.65, 0, 0.35, 1)`,
          }}
        />
      ))}
    </svg>
  );
}

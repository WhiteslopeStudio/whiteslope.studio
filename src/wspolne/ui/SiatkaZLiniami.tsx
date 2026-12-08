// Rowna siatka, w ktorej kolumny dzieli cienka pionowa linia (zamiast kart z cieniem).
// "rama": kazda pozycja w prostokatnej ramce z cienkiej linii (lite wypelnienie perla (#ededed), zeby rysunek w tle nie prześwitywal przez tekst), z odstepem miedzy ramkami; bez niej tylko linia z lewej.
// "ciemna": linie jasne na czarnym tle. Kazda pozycja to PozycjaSiatki, wiec odstepy i linie sa w jednym miejscu.
const KOLUMNY = {
  2: 'md:grid-cols-2',
  3: 'md:grid-cols-2 lg:grid-cols-3',
  // dokladnie trzy pozycje: trzy kolumny od lg, ponizej jedna (zadna pozycja nie zostaje sama w rzedzie)
  trzy: 'lg:grid-cols-3',
  4: 'sm:grid-cols-2 xl:grid-cols-4',
} as const;

export function SiatkaZLiniami({
  children, kolumny = 3, rama = false, className = '',
}: {
  children: React.ReactNode;
  kolumny?: keyof typeof KOLUMNY;
  rama?: boolean;
  className?: string;
}) {
  return <ul className={`grid ${rama ? 'gap-4 md:gap-5' : 'gap-y-12'} ${KOLUMNY[kolumny]} ${className}`}>{children}</ul>;
}

// "tlo": wypelnienie ramki (domyslnie perla, a przy "ciemna" brak); na bialej sekcji mozna dac szare, zeby ramki sie odcinaly.
export function PozycjaSiatki({ children, ciemna = false, rama = false, tlo, className = '' }: { children: React.ReactNode; ciemna?: boolean; rama?: boolean; tlo?: string; className?: string }) {
  return (
    <li className={`flex flex-col ${rama ? `border p-6 md:p-8 ${tlo ?? (ciemna ? '' : 'bg-marka-perla')}` : 'border-l pl-6 pr-4 md:pl-8 md:pr-6'} ${ciemna ? 'border-marka-biel/20' : 'border-marka-czern/15'} ${className}`}>
      {children}
    </li>
  );
}

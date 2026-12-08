// Trzy male, plaskie, polprzezroczyste trojkaty w szarosciach sekcji powyzej, ktore zwisaja z gornej krawedzi bialej sekcji zamiast prostej linii podzialu.
// Kazdy ma pionowy lewy bok i przeciwprostokatna rosnaca w prawo. Leza obok siebie, bez zachodzenia, a rosna od lewej do prawej tylko lekko.
// Na razie tylko lewa strona; prawa dojdzie pozniej. Rysunek jest dekoracja: nie lapie myszy i lezy pod trescia.
const TROJKATY = [
  { punkty: '48,0 150,0 48,70', klasa: 'fill-zinc-300/70' },
  { punkty: '176,0 300,0 176,100', klasa: 'fill-zinc-200' },
  { punkty: '326,0 392,0 326,40', klasa: 'fill-zinc-300/60' },
] as const;

export function NachodzaceKsztalty({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 top-0 h-[56px] md:h-[100px] ${className}`}>
      <svg viewBox="0 0 1440 100" preserveAspectRatio="none" className="h-full w-full">
        {TROJKATY.map((trojkat) => (
          <polygon key={trojkat.punkty} points={trojkat.punkty} className={trojkat.klasa} />
        ))}
      </svg>
    </div>
  );
}

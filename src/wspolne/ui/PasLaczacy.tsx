// Pas u dolu sekcji, ktory dochodzi do koloru, od ktorego zaczyna sie nastepna sekcja.
const KOLORY = { mocny: 'to-marka-mgielka', jasny: 'to-marka-mgielka-jasna' } as const;

export function PasLaczacy({ kolor = 'mocny', className = 'h-40' }: { kolor?: keyof typeof KOLORY; className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-b from-transparent ${KOLORY[kolor]} ${className}`} />
  );
}

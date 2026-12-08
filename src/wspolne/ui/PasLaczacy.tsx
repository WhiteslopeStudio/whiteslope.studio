// Pas u dolu sekcji, ktory dochodzi do koloru, od ktorego zaczyna sie nastepna sekcja.
// czern: dol hero (zdjecie lub film) plynnie przechodzi w czarne sekcje pod nim.
const KOLORY = {
  czern: 'to-black',
  mocny: 'to-marka-mgielka',
  jasny: 'to-marka-mgielka-jasna',
} as const;

export type KolorPasa = keyof typeof KOLORY;

export function PasLaczacy({ kolor = 'mocny', className = 'h-40' }: { kolor?: KolorPasa; className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-b from-transparent ${KOLORY[kolor]} ${className}`} />
  );
}

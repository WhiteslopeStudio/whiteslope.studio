import type { RodzajKsztaltu } from './siatkaKafelkow';

// Rysunek jednego kafelka w polu 100x100, w kolorze tla sekcji powyzej (zinc-100). Kazdy ksztalt ma wyjsciowo "prosty kat" w lewym gornym rogu,
// a obrot (wielokrotnosc 90 stopni) ustawia go w innym rogu. Zmiana rodzaju odtwarza krotka animacje pojawiania (klasa ruch-ksztalt-wejscie).
const SCIEZKI: Record<Exclude<RodzajKsztaltu, 'kolo'>, string> = {
  trojkat: 'M0,0 L100,0 L0,100 Z',
  cwiartka: 'M0,0 L100,0 A100,100 0 0 1 0,100 Z',
  // Cwiartka pierscienia: promien zewnetrzny 100, wewnetrzny 50, luk przy gornej i prawej krawedzi pola.
  pierscien: 'M0,0 A100,100 0 0 1 100,100 L50,100 A50,50 0 0 0 0,50 Z',
  kwadrat: 'M0,0 H100 V100 H0 Z',
};

export function KsztaltKafelka({ rodzaj, obrot, wersja }: { rodzaj: RodzajKsztaltu; obrot: number; wersja: number }) {
  return (
    <svg
      key={wersja}
      viewBox="0 0 100 100"
      aria-hidden="true"
      className="ruch-ksztalt-wejscie h-full w-full fill-zinc-100"
      style={{ rotate: `${obrot}deg`, transition: 'rotate 700ms cubic-bezier(0.65, 0, 0.35, 1)' }}
    >
      {rodzaj === 'kolo' ? <circle cx="50" cy="50" r="50" /> : <path d={SCIEZKI[rodzaj]} />}
    </svg>
  );
}
